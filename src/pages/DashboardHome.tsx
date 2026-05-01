import React from 'react';
import { Activity, Users, CreditCard, ArrowUpRight } from 'lucide-react';

const DashboardHome = () => {
  return (
    <div>
      <h2 className="glass-card-title" style={{ marginBottom: '2rem' }}>Dashboard Overview</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="flex justify-between items-center mb-4">
            <span className="stat-label">Total Revenue</span>
            <div style={{ background: 'rgba(34, 197, 94, 0.2)', padding: '0.5rem', borderRadius: '0.5rem' }}>
              <CreditCard size={20} color="#4ade80" />
            </div>
          </div>
          <div className="stat-value">$45,231.89</div>
          <div style={{ color: 'var(--success)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.5rem' }}>
            <ArrowUpRight size={16} />
            <span>+20.1% from last month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex justify-between items-center mb-4">
            <span className="stat-label">Active Users</span>
            <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '0.5rem', borderRadius: '0.5rem' }}>
              <Users size={20} color="#818cf8" />
            </div>
          </div>
          <div className="stat-value">+2350</div>
          <div style={{ color: 'var(--success)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.5rem' }}>
            <ArrowUpRight size={16} />
            <span>+180.1% from last month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex justify-between items-center mb-4">
            <span className="stat-label">Active Now</span>
            <div style={{ background: 'rgba(236, 72, 153, 0.2)', padding: '0.5rem', borderRadius: '0.5rem' }}>
              <Activity size={20} color="#f472b6" />
            </div>
          </div>
          <div className="stat-value">+573</div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            <span>Since last hour</span>
          </div>
        </div>
      </div>

      <div className="glass-card">
        <h3 className="glass-card-title" style={{ fontSize: '1.25rem' }}>Recent Activity</h3>
        <p className="glass-card-subtitle mb-4">You have 3 unread messages.</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[1, 2, 3].map((i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '0.5rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #818cf8, #c084fc)' }}></div>
              <div>
                <p style={{ fontWeight: 500 }}>System Update {i}</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>The system has been updated successfully.</p>
              </div>
              <div style={{ marginLeft: 'auto', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                {i}h ago
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
