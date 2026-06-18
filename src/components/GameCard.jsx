import TeamLogo from './TeamLogo';
import teams from '../data/teams.json';

const statusColors = {
  Final:    'bg-gray-100 text-gray-600',
  Upcoming: 'bg-amber-50 text-amber-700',
  Live:     'bg-green-50 text-green-700',
};

export default function GameCard({ game, onClick }) {
  const home = teams.find(t => t.id === game.homeTeamId);
  const away = teams.find(t => t.id === game.awayTeamId);

  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-xl border border-gray-100 p-4 text-left active:bg-gray-50 transition-colors"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-gray-500">{game.time} · {game.field}</span>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[game.status]}`}>
          {game.status}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 flex-1">
          <TeamLogo team={home} size="sm" />
          <span className="font-medium text-sm text-gray-900 truncate">{home.name}</span>
        </div>
        {game.status === 'Final' ? (
          <div className="flex items-center gap-2 font-bold text-navy text-lg px-2">
            <span>{game.homeScore}</span>
            <span className="text-gray-400 text-sm">-</span>
            <span>{game.awayScore}</span>
          </div>
        ) : (
          <span className="text-gray-400 text-sm font-medium px-2">vs</span>
        )}
        <div className="flex items-center gap-2 flex-1 justify-end">
          <span className="font-medium text-sm text-gray-900 truncate text-right">{away.name}</span>
          <TeamLogo team={away} size="sm" />
        </div>
      </div>
    </button>
  );
}
