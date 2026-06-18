import { useState } from 'react';
import StandingsTable from '../components/StandingsTable';
import Bracket from '../components/Bracket';
import teams from '../data/teams.json';

export default function Standings() {
  const [view, setView] = useState('regular');

  return (
    <div className="page-enter pb-24">
      <div className="bg-white border-b border-gray-100 px-4 pt-12 pb-4">
        <h1 className="text-xl font-bold text-gray-900 mb-4">Standings</h1>
        <div className="flex bg-gray-100 rounded-lg p-1 gap-1">
          {[['regular', 'Regular season'], ['playoffs', 'Playoffs']].map(([v, l]) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${view === v ? 'bg-white text-[#1a3a5c] shadow-sm' : 'text-gray-600'}`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {view === 'regular' ? (
          <>
            <StandingsTable teams={teams} />
            <p className="text-xs text-gray-500 text-center">Tap a team to view profile · Top 4 advance to playoffs</p>
          </>
        ) : (
          <Bracket />
        )}

        {/* Prize cards */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="bg-white border border-gray-100 rounded-xl p-4">
            <div className="text-2xl mb-2">🏆</div>
            <div className="font-semibold text-sm text-gray-900 mb-1">League winner</div>
            <div className="text-xs text-gray-600">Trophy + medals. Owner receives the trophy, players receive medals.</div>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl p-4">
            <div className="text-2xl mb-2">💰</div>
            <div className="font-semibold text-sm text-gray-900 mb-1">Tournament winner</div>
            <div className="text-xs text-gray-600">Trophy + $320 cash split across roster.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
