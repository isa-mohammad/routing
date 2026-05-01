import React from 'react';

const Settings = () => {
  return (
    <div className="glass-card" style={{ maxWidth: '800px' }}>
      <h2 className="glass-card-title">Settings</h2>
      <p className="glass-card-subtitle mb-4">Manage your account settings and preferences.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '2rem' }}>
        <div>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
            Appearance
          </h3>
          <div className="form-group">
            <label className="form-label">Theme</label>
            <select className="form-control" style={{ appearance: 'none' }} defaultValue="dark">
              <option value="dark">Dark Mode (Default)</option>
              <option value="light">Light Mode</option>
              <option value="system">System Preference</option>
            </select>
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
            Notifications
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked style={{ width: '1.25rem', height: '1.25rem', accentColor: 'var(--primary)' }} />
              <span>Email notifications for system updates</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked style={{ width: '1.25rem', height: '1.25rem', accentColor: 'var(--primary)' }} />
              <span>Push notifications for new messages</span>
            </label>
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 500, marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)', color: 'var(--danger)' }}>
            Danger Zone
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Once you delete your account, there is no going back. Please be certain.
          </p>
          <button className="btn btn-danger">Delete Account</button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
