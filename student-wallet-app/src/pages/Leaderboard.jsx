import { Medal, Trophy, Users } from 'lucide-react';
import { mockLeaderboard, mockUser } from '../data/mockData';

export default function Leaderboard() {
  const currentUserRank = mockLeaderboard.find(u => u.name === mockUser.name)?.rank || 4;

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Leaderboard</h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--gray-500)' }}>Weekly rankings</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Trophy size={24} color="var(--accent)" />
          <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{mockUser.points}</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>pts</span>
        </div>
      </header>

      {/* Your rank */}
      <div className="card" style={{ background: 'linear-gradient(135deg, #6366F1 0%, #818CF8 100%)', color: 'white', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <p style={{ opacity: 0.9, fontSize: '0.9rem' }}>Your Rank</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700 }}>
              #{currentUserRank}
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Medal size={36} />
            <span style={{ fontSize: '0.85rem', opacity: 0.9 }}>Keep going!</span>
          </div>
        </div>
      </div>

      {/* Top 5 */}
      <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Top 5</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {mockLeaderboard.map((user) => (
          <div
            key={user.rank}
            className="card"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              borderLeft: user.name === mockUser.name ? '4px solid var(--primary)' : 'none'
            }}
          >
            <span style={{
              width: 36, height: 36, borderRadius: 10,
              background: user.rank <= 3 ? 'var(--accent-soft)' : 'var(--gray-100)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: user.rank <= 3 ? '1rem' : '0.9rem'
            }}>
              {user.rank === 1 ? '🥇' : user.rank === 2 ? '🥈' : user.rank === 3 ? '🥉' : user.rank}
            </span>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600 }}>{user.name} {user.name === mockUser.name && '(You)'}</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>{user.points} points</p>
            </div>
            <Trophy size={18} color="var(--accent)" />
          </div>
        ))}
      </div>

      {/* Friends & Badges */}
      <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Achievements</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem' }}>
        {['💳', '📊', '🛡️', '🔒'].map((icon, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', padding: '1rem 0.5rem' }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{icon}</div>
            <p style={{ fontSize: '0.7rem', fontWeight: 600 }}>Badge {i + 1}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
