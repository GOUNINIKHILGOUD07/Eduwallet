import { NavLink, Outlet } from 'react-router-dom';
import { Home, GraduationCap, Shield, Trophy, User } from 'lucide-react';

export default function Layout() {
  const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/learn', icon: GraduationCap, label: 'Learn' },
    { to: '/protect', icon: Shield, label: 'Protect' },
    { to: '/leaderboard', icon: Trophy, label: 'Board' },
    { to: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="app-container">
      <main>
        <Outlet />
      </main>
      <nav className="bottom-nav">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Icon size={22} strokeWidth={2} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
