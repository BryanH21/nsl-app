import { useNavigate } from 'react-router-dom';
import season from '../data/season.json';

const features = [
  'Certified refs on every field',
  'Live PA music all night',
  'Fresh grill on site — hot dogs, brats, nachos',
  'Jersey included with registration',
  'Trophies for league and tournament winner',
  'Cash prize pool for tournament winner',
];

const stats = [
  { label: 'Format',     value: '7v7' },
  { label: 'Entry',      value: '$100/player' },
  { label: 'Roster',     value: '8–14 players' },
  { label: 'Game night', value: 'Sat 6:30 PM' },
];

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="page-enter pb-24">
      {/* Hero */}
      <div className="bg-[#1a3a5c] px-6 pt-12 pb-8">
        <div className="text-[10px] font-semibold text-blue-300 uppercase tracking-widest mb-2">{season.season}</div>
        <h1 className="text-2xl font-bold text-white leading-tight mb-2">{season.name}</h1>
        <p className="text-blue-200 text-sm mb-4">Saturday nights. Real refs. Real competition.</p>
        <div className="flex items-center gap-2 text-blue-300 text-xs">
          <span>📍</span>
          <span>{season.location}</span>
        </div>
        <div className="flex items-center gap-2 text-blue-300 text-xs mt-1">
          <span>📆</span>
          <span>Early July – Late August 2025</span>
        </div>
      </div>

      <div className="px-4 mt-5 space-y-5">
        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map(s => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4">
              <div className="text-xs text-gray-500 mb-1">{s.label}</div>
              <div className="text-lg font-bold text-[#1a3a5c]">{s.value}</div>
            </div>
          ))}
        </div>

        {/* What makes it different */}
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <h2 className="font-semibold text-gray-900 mb-3">What makes this different</h2>
          <ul className="space-y-2">
            {features.map(f => (
              <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-[#166534] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* League info */}
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <h2 className="font-semibold text-gray-900 mb-3">League info</h2>
          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex gap-2"><span className="text-gray-400 w-24 flex-shrink-0">Location</span><span>{season.location}</span></div>
            <div className="flex gap-2"><span className="text-gray-400 w-24 flex-shrink-0">Season</span><span>Early July – Late August 2025</span></div>
            <div className="flex gap-2"><span className="text-gray-400 w-24 flex-shrink-0">Format</span><span>7-game round robin, top 4 playoff</span></div>
            <div className="flex gap-2"><span className="text-gray-400 w-24 flex-shrink-0">Fields</span><span>2 fields running simultaneously</span></div>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate('/register')}
          className="w-full bg-[#1a3a5c] text-white font-semibold py-4 rounded-xl text-sm active:opacity-80 transition-opacity"
        >
          Register your team →
        </button>
      </div>
    </div>
  );
}
