import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="glass-card" style={{ maxWidth: '800px', margin: '4rem auto', textAlign: 'center' }}>
      <h1 className="glass-card-title" style={{ fontSize: '3rem', marginBottom: '1rem', background: 'linear-gradient(135deg, #60a5fa, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Welcome to ModernApp
      </h1>
      <p className="glass-card-subtitle" style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
        Experience the power of React Router v6 with Nested Protected Routes.
      </p>
      
      <div className="flex" style={{ gap: '1rem', justifyContent: 'center' }}>
        <Link to="/login" className="btn btn-primary">
          Login to Access Dashboard
        </Link>
        <Link to="/dashboard" className="btn btn-outline">
          Try accessing Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Home;
