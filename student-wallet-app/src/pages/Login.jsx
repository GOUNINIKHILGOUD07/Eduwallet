import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wallet, Lock } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [pin, setPin] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && pin.length >= 4) {
      navigate('/onboarding');
    }
  };

  return (
    <div className="page" style={{ justifyContent: 'center', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{
          width: 80, height: 80, borderRadius: 24,
          background: 'linear-gradient(135deg, #6366F1 0%, #14B8A6 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 1rem'
        }}>
          <Wallet size={40} color="white" strokeWidth={2} />
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', marginBottom: '0.5rem' }}>
          Student Privacy Smart Wallet
        </h1>
        <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem' }}>
          Learn • Protect • Save
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div>
          <label style={{ fontSize: '0.8rem', color: 'var(--gray-600)', marginBottom: '0.5rem', display: 'block' }}>
            Username
          </label>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              width: '100%', padding: '1rem', borderRadius: 'var(--radius-md)',
              border: '2px solid var(--gray-200)', fontSize: '1rem'
            }}
            required
          />
        </div>
        <div>
          <label style={{ fontSize: '0.8rem', color: 'var(--gray-600)', marginBottom: '0.5rem', display: 'block' }}>
            PIN (4-6 digits)
          </label>
          <input
            type="password"
            placeholder="••••"
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
            maxLength={6}
            style={{
              width: '100%', padding: '1rem', borderRadius: 'var(--radius-md)',
              border: '2px solid var(--gray-200)', fontSize: '1rem'
            }}
            required
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', color: 'var(--gray-500)', fontSize: '0.8rem' }}>
            <Lock size={14} />
            <span>Your PIN is encrypted and never shared</span>
          </div>
        </div>
        <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
          Secure Login
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--gray-500)', fontSize: '0.85rem' }}>
        Demo: Enter any username + 4+ digit PIN to continue
      </p>
    </div>
  );
}
