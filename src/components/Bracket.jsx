import TeamLogo from './TeamLogo';
import teams from '../data/teams.json';

function MatchCard({ homeId, awayId, homeScore, awayScore, status, label }) {
  const home = teams.find(t => t.id === homeId);
  const away = teams.find(t => t.id === awayId);
  const isDone = status === 'Final';
  const homeWon = isDone && homeScore > awayScore;
  const awayWon = isDone && awayScore > homeScore;

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden w-full">
      <div className="bg-gray-50 px-3 py-1 border-b border-gray-100">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</span>
      </div>
      {[{ team: home, score: homeScore, won: homeWon }, { team: away, score: awayScore, won: awayWon }].map(({ team, score, won }, i) => (
        <div key={i} className={`flex items-center justify-between px-3 py-2.5 ${i === 0 ? 'border-b border-gray-100' : ''} ${won ? 'bg-green-50' : ''}`}>
          <div className="flex items-center gap-2">
            <TeamLogo team={team} size="sm" />
            <span className={`text-sm font-medium ${won ? 'text-[#166534]' : 'text-gray-700'}`}>{team.name}</span>
          </div>
          <span className={`text-base font-bold ${won ? 'text-[#166534]' : 'text-gray-500'}`}>
            {isDone ? score : '-'}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Bracket() {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Semifinals</h3>
      <div className="grid grid-cols-1 gap-3">
        <MatchCard homeId={1} awayId={4} homeScore={2} awayScore={1} status="Final" label="SF 1" />
        <MatchCard homeId={2} awayId={3} homeScore={null} awayScore={null} status="Upcoming" label="SF 2" />
      </div>
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mt-6">Final</h3>
      <MatchCard homeId={1} awayId={2} homeScore={null} awayScore={null} status="Upcoming" label="Championship" />
    </div>
  );
}
