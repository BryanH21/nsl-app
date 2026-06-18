import { NavLink } from 'react-router-dom';

const tabs = [
  { to: '/',          label: 'Home',      icon: '⚽' },
  { to: '/standings', label: 'Standings', icon: '📊' },
  { to: '/schedule',  label: 'Schedule',  icon: '📅' },
  { to: '/register',  label: 'Register',  icon: '📝' },
  { to: '/admin',     label: 'Admin',     icon: '🔧' },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto bg-white border-t border-gray-200 z-50">
      <div className="flex">
        {tabs.map(t => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.to === '/'}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center py-2 pt-3 text-xs gap-0.5 transition-colors ${
                isActive ? 'text-[#1a3a5c] font-semibold' : 'text-gray-500'
              }`
            }
          >
            <span className="text-lg leading-none">{t.icon}</span>
            <span>{t.label}</span>
          </NavLink>
        ))}
      </div>
      <div className="h-safe-area-inset-bottom" />
    </nav>
  );
}
