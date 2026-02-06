import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Trophy, Zap, ChevronRight } from 'lucide-react';
import { mockUser, mockDailyChallenges } from '../data/mockData';

export default function Learn() {
  const [challenges] = useState(mockDailyChallenges);

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Learn</h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--gray-500)' }}>Master financial safety</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)' }}>{mockUser.points}</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>pts</span>
        </div>
      </header>

      {/* Streak & Progress */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #14B8A6 0%, #0D9488 100%)', color: 'white', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ opacity: 0.9, fontSize: '0.9rem' }}>Your Streak</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700 }}>
              {mockUser.streak} days 🔥
            </h2>
          </div>
          <div style={{ width: 64, height: 64, borderRadius: '50%', border: '3px solid rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
            <Zap size={28} fill="white" color="white" />
          </div>
        </div>
        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
          {[1,2,3,4,5,6,7].map((d) => (
            <div key={d} style={{ flex: 1, height: 6, borderRadius: 3, background: d <= mockUser.streak ? 'white' : 'rgba(255,255,255,0.3)' }} />
          ))}
        </div>
      </div>

      {/* Daily Challenges */}
      <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Today's Challenges</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
        {challenges.map((c) => (
          <div key={c.id} className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: c.done ? 'var(--secondary-soft)' : 'var(--gray-100)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.25rem'
              }}>
                {c.done ? '✓' : '○'}
              </div>
              <div>
                <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{c.title}</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>+{c.points} pts</p>
              </div>
            </div>
            {!c.done && (
              <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                Start
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Learning Modules */}
      <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Learning Paths</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <Link to="/protect" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--primary-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BookOpen size={24} color="var(--primary)" />
              </div>
              <div>
                <p style={{ fontWeight: 600 }}>Sandbox Payments</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>Practice safe transactions</p>
              </div>
            </div>
            <ChevronRight size={20} color="var(--gray-400)" />
          </div>
        </Link>
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Trophy size={24} color="var(--accent)" />
            </div>
            <div>
              <p style={{ fontWeight: 600 }}>Scam & Fraud Quizzes</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>Test your knowledge</p>
            </div>
          </div>
          <ChevronRight size={20} color="var(--gray-400)" />
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--secondary-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={24} color="var(--secondary)" />
            </div>
            <div>
              <p style={{ fontWeight: 600 }}>Budget Exercises</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)' }}>Build financial habits</p>
            </div>
          </div>
          <ChevronRight size={20} color="var(--gray-400)" />
        </div>
      </div>
    </div>
  );
}
