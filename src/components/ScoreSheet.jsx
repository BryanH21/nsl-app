import TeamLogo from './TeamLogo';
import teams from '../data/teams.json';
import scorers from '../data/scorers.json';

export default function ScoreSheet({ game, onClose }) {
  const home = teams.find(t => t.id === game.homeTeamId);
  const away = teams.find(t => t.id === game.awayTeamId);
  const goals = scorers[String(game.id)] || [];

  return (
    <div className="fixed inset-0 z-50 flex items-end" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative w-full max-w-[480px] mx-auto bg-white rounded-t-2xl p-5 pb-8" onClick={e => e.stopPropagation()}>
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-5" />
        <div className="flex items-center justify-between mb-5">
          <div className="flex flex-col items-center gap-1">
            <TeamLogo team={home} size="md" />
            <span className="text-xs font-medium text-gray-700 text-center w-24 truncate">{home.name}</span>
          </div>
          <div className="text-4xl font-bold text-gray-900">{game.homeScore} – {game.awayScore}</div>
          <div className="flex flex-col items-center gap-1">
            <TeamLogo team={away} size="md" />
            <span className="text-xs font-medium text-gray-700 text-center w-24 truncate">{away.name}</span>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Goal scorers</p>
          {goals.map((g, i) => {
            const team = teams.find(t => t.id === g.teamId);
            return (
              <div key={i} className="flex items-center gap-3">
                <TeamLogo team={team} size="sm" />
                <span className="text-sm text-gray-900 flex-1">{g.playerName}</span>
                <span className="text-xs text-gray-500">{g.minute}'</span>
              </div>
            );
          })}
          {goals.length === 0 && <p className="text-sm text-gray-400">No scorer data</p>}
        </div>
      </div>
    </div>
  );
}
