import { useState, useEffect } from 'react';
import { Brain, Coffee, Smartphone, TrendingDown, CheckCircle2 } from 'lucide-react';
import './Suggestions.css';

export function SuggestionsView() {
  const [modelStatus, setModelStatus] = useState('Checking AI connection...');
  const [isConnected, setIsConnected] = useState(false);
  const [liveSuggestions, setLiveSuggestions] = useState([]);

  // This is what would come from native APIs like UsageStatsManager in a real app
  const deviceLiveUsage = [
    { id: 101, app: 'Instagram', notifications: 75, opens: 50 },
    { id: 102, app: 'Notion', notifications: 5, opens: 12 },
    { id: 103, app: 'TikTok', notifications: 120, opens: 80 }
  ];

  useEffect(() => {
    const fetchAIPredictions = async () => {
      try {
        const generatedCards = [];
        
        for (const data of deviceLiveUsage) {
          console.log(`Sending to API: ${data.app}`);
          const response = await fetch('http://localhost:5000/api/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              app_name: data.app,
              notifications: data.notifications,
              times_opened: data.opens
            })
          });
          
          if (!response.ok) throw new Error('API Error');
          
          const result = await response.json();
          
          if (result.is_distracting) {
            generatedCards.push({
              id: data.id,
              type: 'distraction',
              title: `High Distraction Alert`,
              description: `The AI flagged ${data.app} as highly distracting based on your ${data.opens} pickups.`,
              icon: TrendingDown,
              color: '#ef4444',
              action: `Limit ${data.app}`
            });
          } else {
            generatedCards.push({
              id: data.id,
              type: 'productive',
              title: `Sustained Focus`,
              description: `${data.app} usage looks steady and productive with only ${data.notifications} interruptions.`,
              icon: CheckCircle2,
              color: 'var(--success-color)',
              action: `View Insights`
            });
          }
        }
        
        setLiveSuggestions(generatedCards);
        setModelStatus('Live ML Model Connected');
        setIsConnected(true);
        
      } catch (err) {
        console.error("Failed to reach ML API:", err);
        setModelStatus('Local ML API disconnected. Ensure Flask is running.');
        setIsConnected(false);
      }
    };

    fetchAIPredictions();
  }, []);

  return (
    <div className="suggestions-view animate-fade-in">
      <header className="view-header">
        <h1 className="view-title">Smart Suggestions</h1>
        <p className="view-subtitle">Powered by the live Python ML model</p>
      </header>

      <div className={`ai-status-card ${isConnected ? 'connected' : 'error'}`}>
        <Smartphone className={`ai-icon ${isConnected ? 'pulse-anim-success' : ''}`} size={20} />
        <span>{modelStatus}</span>
      </div>

      <div className="suggestions-list">
        {liveSuggestions.length > 0 ? liveSuggestions.map((suggestion, index) => {
          const Icon = suggestion.icon;
          return (
            <div 
              key={suggestion.id} 
              className="suggestion-card" 
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="suggestion-icon-wrap" style={{ backgroundColor: `${suggestion.color}20`, color: suggestion.color }}>
                <Icon size={22} />
              </div>
              <div className="suggestion-content">
                <h3 className="suggestion-title">{suggestion.title}</h3>
                <p className="suggestion-desc">{suggestion.description}</p>
                <button className="suggestion-btn" style={{ '--btn-color': suggestion.color }}>
                  {suggestion.action}
                </button>
              </div>
            </div>
          );
        }) : isConnected ? (
          <div className="suggestion-card"><p>Analyzing behavior...</p></div>
        ) : null}
        
        {/* Static suggestion to always show */}
        <div className="suggestion-card">
          <div className="suggestion-icon-wrap" style={{ backgroundColor: `rgba(99, 102, 241, 0.2)`, color: 'var(--primary-color)' }}>
            <Brain size={22} />
          </div>
          <div className="suggestion-content">
            <h3 className="suggestion-title">Deep Work Scheduler</h3>
            <p className="suggestion-desc">Schedule Focus Mode automatically during your predicted peak periods.</p>
            <button className="suggestion-btn" style={{ '--btn-color': 'var(--primary-color)' }}>Enable</button>
          </div>
        </div>
      </div>
    </div>
  );
}
