import React from 'react';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="glass-card" style={{ maxWidth: '600px' }}>
      <h2 className="glass-card-title">User Profile</h2>
      <p className="glass-card-subtitle mb-4">Manage your personal information</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #818cf8, #c084fc)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '2rem', fontWeight: 'bold', color: 'white' }}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{user?.name}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Frontend Developer</p>
          </div>
          <button className="btn btn-outline" style={{ marginLeft: 'auto' }}>Edit</button>
        </div>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" value={user?.name || ''} readOnly />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-control" value={user?.email || ''} readOnly />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
