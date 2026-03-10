import { Activity, Clock, Target, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { mockData } from '../data/mockData';
import './Dashboard.css';

export function DashboardView() {
  const { wellbeingScore, screenTime, weeklyActivity } = mockData;

  const formatHours = (mins) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}h ${m}m`;
  };

  return (
    <div className="dashboard-view animate-fade-in">
      <header className="view-header">
        <h1 className="view-title">Today's Insights</h1>
        <p className="view-subtitle">Your on-device AI analysis</p>
      </header>

      {/* Hero Score Card */}
      <section className="score-card">
        <div className="score-circle">
          <svg viewBox="0 0 100 100" className="circular-chart">
            <path className="circle-bg"
              d="M18 2.0845 a 49.15 49.15 0 0 1 0 95.831 a 49.15 49.15 0 0 1 0 -95.831"
            />
            <path className="circle"
              strokeDasharray={`${wellbeingScore}, 100`}
              d="M18 2.0845 a 49.15 49.15 0 0 1 0 95.831 a 49.15 49.15 0 0 1 0 -95.831"
            />
          </svg>
          <div className="score-content">
            <span className="score-value">{wellbeingScore}</span>
            <span className="score-label">Wellbeing</span>
          </div>
        </div>
        <div className="score-details">
          <h3>Excellent Focus</h3>
          <p>You've maintained better focus compared to yesterday.</p>
        </div>
      </section>

      {/* Screen Time Breakdown */}
      <section className="metrics-grid">
        <div className="metric-card primary">
          <div className="metric-header">
            <Clock size={18} />
            <span>Total Time</span>
          </div>
          <div className="metric-value">{formatHours(screenTime.total)}</div>
        </div>
        
        <div className="metric-card success">
          <div className="metric-header">
            <Target size={18} />
            <span>Productive</span>
          </div>
          <div className="metric-value">{formatHours(screenTime.productive)}</div>
        </div>

        <div className="metric-card warning">
          <div className="metric-header">
            <Zap size={18} />
            <span>Distracting</span>
          </div>
          <div className="metric-value">{formatHours(screenTime.distracting)}</div>
        </div>
      </section>

      {/* Weekly Chart */}
      <section className="chart-section">
        <div className="section-header">
          <h3>Weekly Activity</h3>
          <span className="badge">Learned on-device</span>
        </div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={weeklyActivity} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorH" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary-color)" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="var(--primary-color)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: 'var(--text-secondary)', fontSize: 12}} dy={10} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--surface-color-light)', border: 'none', borderRadius: '8px', color: '#fff' }}
                itemStyle={{ color: 'var(--primary-color)' }}
              />
              <Area type="monotone" dataKey="h" stroke="var(--primary-color)" strokeWidth={3} fillOpacity={1} fill="url(#colorH)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
