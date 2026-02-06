import { Link } from 'react-router-dom';
import { Wallet, Lock, Activity, Shield, TrendingUp, Zap } from 'lucide-react';
import { mockBalance, mockTransactions, mockBudgets, mockUser, mockAlerts } from '../data/mockData';

export default function Home() {
  const budgetPercent = (mockBudgets[0].spent / mockBudgets[0].limit) * 100;

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>Welcome back,</p>
          <h1 className="page-title">{mockUser.name}</h1>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Link to="/protect" style={{ textDecoration: 'none' }}>
            <button className="btn btn-secondary" style={{ padding: '0.5rem 0.75rem' }}>
              <Lock size={18} />
              Lock
            </button>
          </Link>
        </div>
      </header>

      {/* Balance Card */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #6366F1 0%, #818CF8 100%)', color: 'white', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p style={{ opacity: 0.9, fontSize: '0.9rem', marginBottom: '0.25rem' }}>Sandbox Balance</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700 }}>
              {mockBalance.currency}{mockBalance.sandbox.toLocaleString()}
            </h2>
            <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>Practice money — not real</span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <span className="badge badge-success" style={{ background: 'rgba(255,255,255,0.3)', color: 'white' }}>
              <Zap size={12} /> {mockUser.streak} day streak
            </span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <Link to="/protect" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ width: 44, height: 44, borderRadius: 14, background: 'var(--primary-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem' }}>
              <Wallet size={22} color="var(--primary)" />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Practice Pay</span>
          </div>
        </Link>
        <Link to="/learn" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ width: 44, height: 44, borderRadius: 14, background: 'var(--secondary-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem' }}>
              <Shield size={22} color="var(--secondary)" />
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Daily Quiz</span>
          </div>
        </Link>
      </div>

      {/* Budget Summary */}
      <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Budget Overview</h3>
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        {mockBudgets.map((b, i) => (
          <div key={i} style={{ marginBottom: i < mockBudgets.length - 1 ? '1rem' : 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.9rem' }}>{b.icon} {b.category}</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>
                ₹{b.spent} / ₹{b.limit}
              </span>
            </div>
            <div className="progress-bar" style={{ height: 6 }}>
              <div className="progress-fill" style={{ width: `${Math.min(100, (b.spent / b.limit) * 100)}%` }} />
            </div>
          </div>
        ))}
        <Link to="/profile" style={{ display: 'block', textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 600 }}>
          View full dashboard →
        </Link>
      </div>

      {/* Activity & Alerts */}
      <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Recent Activity</h3>
      <div className="card" style={{ marginBottom: '1rem' }}>
        {mockTransactions.slice(0, 3).map((t) => (
          <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderBottom: '1px solid var(--gray-100)' }}>
            <div>
              <p style={{ fontWeight: 500, fontSize: '0.9rem' }}>{t.merchant}</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>{t.date}</p>
            </div>
            <span style={{ fontWeight: 600, color: t.amount < 0 ? 'var(--danger)' : 'var(--success)' }}>
              {t.amount < 0 ? '-' : '+'}{mockBalance.currency}{Math.abs(t.amount)}
            </span>
          </div>
        ))}
      </div>

      {mockAlerts.length > 0 && (
        <div className="card" style={{ background: 'var(--accent-soft)', border: '1px solid var(--accent)' }}>
          <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>⚠️ {mockAlerts[0].text}</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--gray-600)' }}>{mockAlerts[0].time}</p>
        </div>
      )}
    </div>
  );
}
