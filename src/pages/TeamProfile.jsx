import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import TeamLogo from '../components/TeamLogo';
import teams from '../data/teams.json';
import schedule from '../data/schedule.json';
import scorers from '../data/scorers.json';

const weekDates = {
  1: 'Jul 5', 2: 'Jul 12', 3: 'Jul 19', 4: 'Jul 26', 5: 'Aug 2',
  6: 'Aug 9', 7: 'Aug 16', 8: 'Aug 23',
};

export default function TeamProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const team = teams.find(t => t.id === Number(id));
  const [expanded, setExpanded] = useState(null);

  if (!team) return <div className="p-8 text-center text-gray-500">Team not found</div>;

  const gd = team.gf - team.ga;
  const pts = team.w * 3;

  const games = schedule
    .filter(g => (g.homeTeamId === team.id || g.awayTeamId === team.id) && g.status === 'Final')
    .slice(0, 6);

  return (
    <div className="page-enter pb-24">
      <div className="bg-white border-b border-gray-100">
        <div className="flex items-center gap-3 px-4 pt-12 pb-4">
          <button onClick={() => navigate(-1)} className="text-[#1a3a5c] font-semibold text-sm">← Back</button>
        </div>
        <div className="flex flex-col items-center pb-6 px-4">
          <TeamLogo team={team} size="lg" />
          <h1 className="text-xl font-bold text-gray-900 mt-3">{team.name}</h1>
          <p className="text-gray-500 text-sm mt-0.5">{team.w}W {team.l}L</p>
        </div>
      </div>

      <div className="px-4 mt-4 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          {[['GF', team.gf], ['GA', team.ga], ['GD', gd > 0 ? `+${gd}` : gd], ['Pts', pts]].map(([label, val]) => (
            <div key={label} className="bg-white rounded-xl border border-gray-100 p-3 text-center">
              <div className="text-xs text-gray-500 mb-1">{label}</div>
              <div className="text-lg font-bold text-[#1a3a5c]">{val}</div>
            </div>
          ))}
        </div>

        {/* Results */}
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">This season</h2>
          </div>
          {games.map((game, i) => {
            const isHome = game.homeTeamId === team.id;
            const oppId = isHome ? game.awayTeamId : game.homeTeamId;
            const opp = teams.find(t => t.id === oppId);
            const myScore = isHome ? game.homeScore : game.awayScore;
            const theirScore = isHome ? game.awayScore : game.homeScore;
            const result = myScore > theirScore ? 'W' : myScore < theirScore ? 'L' : 'D';
            const resultColor = result === 'W' ? 'text-[#166534] bg-green-50' : result === 'L' ? 'text-red-600 bg-red-50' : 'text-gray-600 bg-gray-50';
            const gameScorers = scorers[String(game.id)] || [];
            const isOpen = expanded === i;

            return (
              <div key={game.id} className="border-b border-gray-50 last:border-0">
                <button
                  onClick={() => setExpanded(isOpen ? null : i)}
                  className="w-full flex items-center px-4 py-3 gap-3 active:bg-gray-50"
                >
                  <span className={`text-xs font-bold px-2 py-1 rounded ${resultColor}`}>{result}</span>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-medium text-gray-900">vs {opp.name}</div>
                    <div className="text-xs text-gray-500">{weekDates[game.week]} · Wk {game.week}</div>
                  </div>
                  <div className="text-sm font-bold text-gray-900">{myScore}–{theirScore}</div>
                  <span className="text-gray-400 text-xs">{isOpen ? '▲' : '▼'}</span>
                </button>
                {isOpen && (
                  <div className="px-4 pb-3 space-y-1 bg-gray-50">
                    {gameScorers.filter(g => g.teamId === team.id).map((g, j) => (
                      <div key={j} className="flex items-center gap-2 text-xs text-gray-700 py-0.5">
                        <span>⚽</span>
                        <span>{g.playerName}</span>
                        <span className="text-gray-400">{g.minute}'</span>
                      </div>
                    ))}
                    {gameScorers.filter(g => g.teamId === team.id).length === 0 && (
                      <p className="text-xs text-gray-400">No scorer data</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
