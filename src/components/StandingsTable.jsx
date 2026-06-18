import { useNavigate } from 'react-router-dom';
import TeamLogo from './TeamLogo';

export default function StandingsTable({ teams }) {
  const navigate = useNavigate();
  const sorted = [...teams].sort((a, b) => {
    const pa = a.w * 3, pb = b.w * 3;
    if (pb !== pa) return pb - pa;
    return (b.gf - b.ga) - (a.gf - a.ga);
  });

  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
      <div className="grid grid-cols-[2rem_1fr_2rem_2rem_3rem_2.5rem] gap-1 px-4 py-2 text-xs font-semibold text-gray-500 bg-gray-50 border-b border-gray-100">
        <span>#</span>
        <span>Team</span>
        <span className="text-center">W</span>
        <span className="text-center">L</span>
        <span className="text-center">GD</span>
        <span className="text-center">Pts</span>
      </div>
      {sorted.map((team, i) => {
        const pts = team.w * 3;
        const gd = team.gf - team.ga;
        const isPlayoff = i < 4;
        return (
          <button
            key={team.id}
            onClick={() => navigate(`/team/${team.id}`)}
            className={`w-full grid grid-cols-[2rem_1fr_2rem_2rem_3rem_2.5rem] gap-1 px-4 py-3 items-center text-left border-b border-gray-50 last:border-0 active:bg-gray-50 ${isPlayoff ? 'bg-blue-50/60' : ''}`}
          >
            <span className="text-sm text-gray-500">{i + 1}</span>
            <div className="flex items-center gap-2">
              <TeamLogo team={team} size="sm" />
              <div>
                <span className="text-sm font-medium text-gray-900 block leading-tight">{team.name}</span>
                {isPlayoff && <span className="text-xs text-[#1a3a5c] font-semibold">PO</span>}
              </div>
            </div>
            <span className="text-sm text-center text-[#166534] font-semibold">{team.w}</span>
            <span className="text-sm text-center text-gray-600">{team.l}</span>
            <span className={`text-sm text-center font-medium ${gd > 0 ? 'text-[#166534]' : gd < 0 ? 'text-red-600' : 'text-gray-600'}`}>
              {gd > 0 ? `+${gd}` : gd}
            </span>
            <span className="text-sm text-center font-bold text-gray-900">{pts}</span>
          </button>
        );
      })}
    </div>
  );
}
