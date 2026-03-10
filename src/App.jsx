import { useState } from 'react';
import { BottomNav } from './components/BottomNav';
import './App.css';

// TBD: Import actual views
import { DashboardView } from './views/Dashboard';
import { SuggestionsView } from './views/Suggestions';
import { PrivacyView } from './views/Privacy';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderView = () => {
    switch(activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'suggestions': return <SuggestionsView />;
      case 'privacy': return <PrivacyView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-status">
          <div className="status-dot"></div>
          <span className="status-text">On-Device AI Active</span>
        </div>
      </header>
      
      <main className="main-content">
        {renderView()}
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
