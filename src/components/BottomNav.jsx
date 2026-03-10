import { Activity, Shield, Sparkles } from 'lucide-react';
import './BottomNav.css';

export function BottomNav({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'dashboard', label: 'Insights', icon: Activity },
    { id: 'suggestions', label: 'Suggestions', icon: Sparkles },
    { id: 'privacy', label: 'Privacy', icon: Shield },
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          className={`nav-item ${activeTab === id ? 'active' : ''}`}
          onClick={() => setActiveTab(id)}
        >
          <div className="icon-container">
            <Icon size={24} strokeWidth={activeTab === id ? 2.5 : 2} />
          </div>
          <span className="nav-label">{label}</span>
        </button>
      ))}
    </nav>
  );
}
