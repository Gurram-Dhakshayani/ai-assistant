import { useState } from 'react';
import { ShieldAlert, ShieldCheck, Database, HardDrive, RotateCcw, Activity, EyeOff } from 'lucide-react';
import './Privacy.css';

export function PrivacyView() {
  const [toggles, setToggles] = useState({
    screenTime: true,
    appUsage: true,
    locationData: false, // Intentionally false to show user control
  });

  const handleToggle = (key) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="privacy-view animate-fade-in">
      <header className="view-header">
        <h1 className="view-title">Privacy & Data</h1>
        <p className="view-subtitle">Your data never leaves this device</p>
      </header>

      {/* Trust Badge */}
      <div className="trust-banner">
        <ShieldCheck size={32} className="trust-icon" />
        <div className="trust-content">
          <h3>100% Local Processing</h3>
          <p>All AI models run directly on your hardware. No cloud sync, no tracking, complete privacy.</p>
        </div>
      </div>

      {/* Data Sources Controls */}
      <section className="settings-section">
        <div className="section-header">
          <h3>Data Sources</h3>
          <EyeOff size={16} className="text-muted" />
        </div>
        
        <div className="settings-card">
          <div className="setting-item">
            <div className="setting-info">
              <div className="setting-title">
                <Activity size={16} />
                <span>Screen & Unlocks</span>
              </div>
              <p className="setting-desc">Track phone pickups and total screen time.</p>
            </div>
            <label className="switch">
              <input type="checkbox" checked={toggles.screenTime} onChange={() => handleToggle('screenTime')} />
              <span className="slider round"></span>
            </label>
          </div>

          <div className="setting-divider"></div>

          <div className="setting-item">
            <div className="setting-info">
              <div className="setting-title">
                <Database size={16} />
                <span>App Usage Patterns</span>
              </div>
              <p className="setting-desc">Analyze which apps distract you the most.</p>
            </div>
            <label className="switch">
              <input type="checkbox" checked={toggles.appUsage} onChange={() => handleToggle('appUsage')} />
              <span className="slider round"></span>
            </label>
          </div>
          
          <div className="setting-divider"></div>

          <div className="setting-item">
            <div className="setting-info">
              <div className="setting-title">
                <ShieldAlert size={16} />
                <span>Contextual Location</span>
              </div>
              <p className="setting-desc">Determine home vs work focus areas.</p>
            </div>
            <label className="switch">
              <input type="checkbox" checked={toggles.locationData} onChange={() => handleToggle('locationData')} />
              <span className="slider round"></span>
            </label>
          </div>
        </div>
      </section>

      {/* Storage & Danger Zone */}
      <section className="settings-section">
        <div className="section-header">
          <h3>Local Storage</h3>
          <HardDrive size={16} className="text-muted" />
        </div>
        
        <div className="storage-card">
          <div className="storage-info">
            <div className="storage-bar">
              <div className="storage-used" style={{ width: '4%' }}></div>
            </div>
            <div className="storage-text">
              <span>On-Device Model Size</span>
              <span>12 MB</span>
            </div>
          </div>
          
          <button className="danger-btn">
            <RotateCcw size={18} />
            <span>Reset AI Learning</span>
          </button>
          <p className="danger-desc">
            This will permanently delete all local patterns and insights. The AI will start learning from scratch.
          </p>
        </div>
      </section>

    </div>
  );
}
