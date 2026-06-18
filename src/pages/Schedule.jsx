import { useState } from 'react';
import GameCard from '../components/GameCard';
import ScoreSheet from '../components/ScoreSheet';
import schedule from '../data/schedule.json';

const weeks = [
  { key: 1, label: 'Week 1' },
  { key: 2, label: 'Week 2' },
  { key: 3, label: 'Week 3' },
  { key: 4, label: 'Week 4' },
  { key: 5, label: 'Week 5' },
  { key: 6, label: 'Week 6' },
  { key: 7, label: 'Week 7' },
  { key: 8, label: 'Playoffs' },
];

const weekDates = {
  1: 'Sat, Jul 5', 2: 'Sat, Jul 12', 3: 'Sat, Jul 19', 4: 'Sat, Jul 26',
  5: 'Sat, Aug 2', 6: 'Sat, Aug 9', 7: 'Sat, Aug 16', 8: 'Sat, Aug 23',
};

export default function Schedule() {
  const [activeWeek, setActiveWeek] = useState(6);
  const [activeGame, setActiveGame] = useState(null);

  const games = schedule.filter(g => g.week === activeWeek);

  return (
    <div className="page-enter pb-24">
      <div className="bg-white border-b border-gray-100 px-4 pt-12 pb-4">
        <h1 className="text-xl font-bold text-gray-900 mb-4">Schedule</h1>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {weeks.map(w => (
            <button
              key={w.key}
              onClick={() => setActiveWeek(w.key)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeWeek === w.key
                  ? 'bg-[#1a3a5c] text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {w.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 space-y-3">
        <p className="text-xs text-gray-500">{weekDates[activeWeek]}</p>
        {games.map(game => (
          <GameCard
            key={game.id}
            game={game}
            onClick={() => game.status === 'Final' && setActiveGame(game)}
          />
        ))}
        {games.length === 0 && <p className="text-gray-400 text-sm text-center py-8">No games this week</p>}
      </div>

      {activeGame && <ScoreSheet game={activeGame} onClose={() => setActiveGame(null)} />}
    </div>
  );
}
