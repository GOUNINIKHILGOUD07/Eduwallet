import { Link } from 'react-router-dom';
import { User, Shield, PieChart, Target, Bell, Settings } from 'lucide-react';
import { mockUser, mockPrivacyScore, mockSavingsGoals, mockBudgets } from '../data/mockData';

export default function Profile() {
  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Profile</h1>
      </header>

      {/* User card */}
        <div className="card" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div>
          <img src={mockUser.avatar || (() => {
            const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><rect rx='20' width='120' height='120' fill='%23E6F0FF'/><circle cx='60' cy='40' r='26' fill='%23FFD79D'/><circle cx='46' cy='36' r='5' fill='%23334155'/><circle cx='74' cy='36' r='5' fill='%23334155'/><path d='M44 52 q16 14 32 0' stroke='%23334155' stroke-width='4' fill='none' stroke-linecap='round'/></svg>";
            return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
          })()} alt={mockUser.name} style={{ width: 56, height: 56, borderRadius: 16, objectFit: 'cover' }} />
        </div>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{mockUser.name}</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}@{mockUser.username}</p>
          <span className="badge badge-primary">Level {mockUser.level}</span>
        </div>
      </div>

      {/* Privacy Score */}
      <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Privacy Dashboard</h3>
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Shield size={20} color="var(--primary)" />
            Privacy Score
          </span>
          <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>{mockPrivacyScore}/100</span>
        </div>
        <div className="progress-bar" style={{ height: 10 }}>
          <div className="progress-fill" style={{ width: `${mockPrivacyScore}%` }} />
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)', marginTop: '0.75rem' }}>
          Tips: Enable 2FA, review app permissions
        </p>
      </div>

      {/* Budget & Savings */}
      <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Savings Goals</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
        {mockSavingsGoals.map((goal, i) => (
          <div key={i} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>{goal.icon} {goal.name}</span>
              <span style={{ fontWeight: 600 }}>₹{goal.current.toLocaleString()} / ₹{goal.target.toLocaleString()}</span>
            </div>
            <div className="progress-bar" style={{ height: 6 }}>
              <div className="progress-fill" style={{ width: `${(goal.current / goal.target) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Spending Insights */}
      <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>This Month</h3>
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
          <span>Food</span>
          <span>₹{mockBudgets[0].spent}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
          <span>Entertainment</span>
          <span>₹{mockBudgets[1].spent}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Shopping</span>
          <span>₹{mockBudgets[2].spent}</span>
        </div>
      </div>

      {/* Settings */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <button className="btn btn-ghost" style={{ justifyContent: 'flex-start' }}>
          <Bell size={20} />
          Smart Alerts
        </button>
        <button className="btn btn-ghost" style={{ justifyContent: 'flex-start' }}>
          <Settings size={20} />
          Privacy Permissions
        </button>
        <button className="btn btn-ghost" style={{ justifyContent: 'flex-start', color: 'var(--danger)' }}>
          Activity Logs
        </button>
      </div>
    </div>
  );
}
