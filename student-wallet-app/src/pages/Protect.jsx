import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, AlertTriangle, FileWarning, Users, Lock } from 'lucide-react';
import { mockBalance } from '../data/mockData';

export default function Protect() {
  const [walletLocked, setWalletLocked] = useState(false);

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Protect</h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--gray-500)' }}>Fraud & order protection</p>
        </div>
        <button
          className={`btn ${walletLocked ? 'btn-danger' : 'btn-secondary'}`}
          style={{ padding: '0.5rem 0.75rem' }}
          onClick={() => setWalletLocked(!walletLocked)}
        >
          <Lock size={18} />
          {walletLocked ? 'Locked' : 'Lock'}
        </button>
      </header>

      {walletLocked && (
        <div className="card" style={{ background: 'var(--danger-soft)', marginBottom: '1.5rem', border: '1px solid var(--danger)' }}>
          <p style={{ fontWeight: 600, color: 'var(--danger)' }}>🔒 Wallet locked. Tap Lock to unlock.</p>
        </div>
      )}

      {/* Sandbox Transaction */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Shield size={20} color="var(--primary)" />
          Sandbox Payment
        </h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)', marginBottom: '1rem' }}>
          Practice payments safely. Use mock balance: <strong>🪙{mockBalance.sandbox}</strong>
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <button className="btn btn-primary" style={{ fontSize: '0.9rem' }}>New Payment</button>
          <button className="btn btn-secondary" style={{ fontSize: '0.9rem' }}>Track Order</button>
        </div>
      </div>

      {/* Fraud Protection */}
      <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Fraud Shield</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--primary-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <AlertTriangle size={22} color="var(--primary)" />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>Fake Seller Detection</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>Learn to spot red flags</p>
          </div>
          <span className="badge badge-primary">Demo</span>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileWarning size={22} color="var(--accent)" />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>One-Tap Dispute</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>Report issues instantly</p>
          </div>
          <span className="badge badge-warning">Try</span>
        </div>
        <Link to="/profile" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--secondary-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Users size={22} color="var(--secondary)" />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>Community Scam Reports</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>See what others reported</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Scam Alerts */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)', border: '1px solid var(--accent)' }}>
        <p style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.5rem' }}>⚠️ Scam Alert</p>
        <p style={{ fontSize: '0.9rem', color: 'var(--gray-700)' }}>
          Fake "university fee" links are on the rise. Never pay via unsolicited SMS links.
        </p>
      </div>
    </div>
  );
}
