import { useState } from 'react';
import teamsData from '../data/teams.json';
import scheduleData from '../data/schedule.json';
import scorersData from '../data/scorers.json';
import TeamLogo from '../components/TeamLogo';

/* ─── helpers ─── */
function Toast({ msg }) {
  return msg ? (
    <div className="fixed bottom-28 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm px-4 py-2 rounded-full z-50 shadow-lg">
      {msg}
    </div>
  ) : null;
}

function useToast() {
  const [msg, setMsg] = useState('');
  function fire(m = 'Saved!') {
    setMsg(m);
    setTimeout(() => setMsg(''), 2000);
  }
  return [msg, fire];
}

/* ─── Teams tab ─── */
function TeamsTab() {
  const [teams, setTeams] = useState(teamsData.map(t => ({ ...t, active: true })));
  const [editing, setEditing] = useState(null); // id
  const [editName, setEditName] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState('#1a3a5c');
  const [fileNames, setFileNames] = useState({});

  function startEdit(t) { setEditing(t.id); setEditName(t.name); }
  function saveEdit(id) {
    setTeams(ts => ts.map(t => t.id === id ? { ...t, name: editName, initials: editName.split(' ').map(w=>w[0]).join('').slice(0,3).toUpperCase() } : t));
    setEditing(null);
  }
  function toggleActive(id) {
    setTeams(ts => ts.map(t => t.id === id ? { ...t, active: !t.active } : t));
  }
  function addTeam() {
    if (!newName.trim()) return;
    const initials = newName.trim().split(' ').map(w=>w[0]).join('').slice(0,3).toUpperCase();
    setTeams(ts => [...ts, { id: Date.now(), name: newName.trim(), initials, color: newColor, w:0, l:0, gf:0, ga:0, active:true }]);
    setNewName(''); setNewColor('#1a3a5c'); setShowAdd(false);
  }

  return (
    <div className="space-y-3">
      {teams.map(t => (
        <div key={t.id} className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: t.color }}>
            {t.initials}
          </div>
          <div className="flex-1 min-w-0">
            {editing === t.id ? (
              <div className="flex gap-2">
                <input
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  className="border border-gray-200 rounded-lg px-2 py-1 text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-[#1a3a5c]/30"
                />
                <button onClick={() => saveEdit(t.id)} className="text-xs bg-[#1a3a5c] text-white px-3 rounded-lg">Save</button>
                <button onClick={() => setEditing(null)} className="text-xs text-gray-400">Cancel</button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-900 truncate">{t.name}</span>
                <button onClick={() => startEdit(t)} className="text-xs text-[#1a3a5c] border border-[#1a3a5c]/30 rounded px-2 py-0.5">Edit</button>
              </div>
            )}
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              <label className="text-xs text-gray-500 cursor-pointer border border-gray-200 rounded px-2 py-0.5 hover:bg-gray-50">
                Upload logo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={e => setFileNames(f => ({ ...f, [t.id]: e.target.files[0]?.name || '' }))}
                />
              </label>
              {fileNames[t.id] && <span className="text-xs text-gray-400 truncate max-w-[100px]">{fileNames[t.id]}</span>}
            </div>
          </div>
          {/* Active toggle */}
          <button
            onClick={() => toggleActive(t.id)}
            className={`relative flex-shrink-0 w-11 h-6 rounded-full transition-colors ${t.active ? 'bg-[#1a3a5c]' : 'bg-gray-200'}`}
          >
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${t.active ? 'translate-x-5' : ''}`} />
          </button>
        </div>
      ))}

      {showAdd ? (
        <div className="bg-white rounded-xl border border-gray-100 p-4 space-y-3">
          <p className="text-sm font-medium text-gray-700">New team</p>
          <input
            value={newName}
            onChange={e => setNewName(e.target.value)}
            placeholder="Team name"
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#1a3a5c]/30"
          />
          <div className="flex items-center gap-3">
            <label className="text-sm text-gray-600">Color</label>
            <input type="color" value={newColor} onChange={e => setNewColor(e.target.value)} className="w-10 h-8 rounded border border-gray-200 cursor-pointer" />
          </div>
          <div className="flex gap-2">
            <button onClick={addTeam} className="bg-[#1a3a5c] text-white text-sm px-4 py-2 rounded-lg">Add</button>
            <button onClick={() => setShowAdd(false)} className="text-sm text-gray-500 px-4 py-2 rounded-lg border border-gray-200">Cancel</button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowAdd(true)}
          className="w-full border-2 border-dashed border-gray-200 rounded-xl py-3 text-sm text-gray-500 hover:border-[#1a3a5c]/40"
        >
          + Add team
        </button>
      )}
    </div>
  );
}

/* ─── Standings tab ─── */
function StandingsTab() {
  const [teams, setTeams] = useState(teamsData.map(t => ({ ...t })));
  const [toast, fireToast] = useToast();

  function upd(id, key, val) {
    setTeams(ts => ts.map(t => t.id === id ? { ...t, [key]: Number(val) || 0 } : t));
  }

  const sorted = [...teams].sort((a,b) => (b.w*3) - (a.w*3) || (b.gf-b.ga) - (a.gf-a.ga));

  return (
    <div>
      <Toast msg={toast} />
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-500 border-b border-gray-100">
              <th className="text-left py-2 font-medium">Team</th>
              <th className="px-1 font-medium">W</th>
              <th className="px-1 font-medium">L</th>
              <th className="px-1 font-medium">GF</th>
              <th className="px-1 font-medium">GA</th>
              <th className="px-1 font-medium">GD</th>
              <th className="px-1 font-medium">Pts</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(t => {
              const gd = t.gf - t.ga;
              const pts = t.w * 3;
              return (
                <tr key={t.id} className="border-b border-gray-50">
                  <td className="py-2 pr-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[9px] font-bold" style={{ backgroundColor: t.color }}>
                        {t.initials}
                      </div>
                      <span className="text-xs font-medium text-gray-800 truncate max-w-[80px]">{t.name}</span>
                    </div>
                  </td>
                  {['w','l','gf','ga'].map(key => (
                    <td key={key} className="px-1 py-1">
                      <input
                        type="number" min={0} value={t[key]}
                        onChange={e => upd(t.id, key, e.target.value)}
                        className="w-12 border border-gray-200 rounded px-1 py-1 text-center text-xs focus:outline-none focus:ring-1 focus:ring-[#1a3a5c]/30"
                      />
                    </td>
                  ))}
                  <td className={`px-2 text-center text-sm font-semibold ${gd > 0 ? 'text-green-600' : gd < 0 ? 'text-red-500' : 'text-gray-500'}`}>
                    {gd > 0 ? '+' : ''}{gd}
                  </td>
                  <td className="px-2 text-center text-sm font-bold text-gray-800">{pts}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <button
        onClick={() => fireToast()}
        className="mt-4 w-full bg-[#1a3a5c] text-white rounded-lg py-2.5 text-sm font-semibold"
      >
        Save standings
      </button>
    </div>
  );
}

/* ─── Schedule tab ─── */
function ScheduleTab() {
  const [games, setGames] = useState(scheduleData.map(g => ({ ...g })));
  const [openWeeks, setOpenWeeks] = useState(new Set([6,7,8]));
  const [toast, fireToast] = useToast();

  const weeks = [...new Set(games.map(g => g.week))].sort((a,b)=>a-b);
  const teamById = Object.fromEntries(teamsData.map(t => [t.id, t]));

  function updGame(id, key, val) {
    setGames(gs => gs.map(g => g.id === id ? { ...g, [key]: val } : g));
  }
  function toggleWeek(w) {
    setOpenWeeks(s => { const n = new Set(s); n.has(w) ? n.delete(w) : n.add(w); return n; });
  }
  function addGame() {
    setGames(gs => [...gs, {
      id: Date.now(), week: Math.max(...gs.map(g=>g.week)), homeTeamId: 1, awayTeamId: 2,
      time: '6:30 PM', field: 'Field A', status: 'Upcoming', homeScore: null, awayScore: null
    }]);
  }

  const selectClass = 'border border-gray-200 rounded px-1 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-[#1a3a5c]/30';

  return (
    <div className="space-y-2">
      <Toast msg={toast} />
      {weeks.map(w => (
        <div key={w} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <button
            onClick={() => toggleWeek(w)}
            className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-gray-800"
          >
            <span>Week {w}</span>
            <span className={`text-gray-400 transition-transform ${openWeeks.has(w) ? 'rotate-180' : ''}`}>▾</span>
          </button>
          {openWeeks.has(w) && (
            <div className="border-t border-gray-50 divide-y divide-gray-50">
              {games.filter(g => g.week === w).map(g => (
                <div key={g.id} className="px-3 py-3 space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <select value={g.time} onChange={e => updGame(g.id,'time',e.target.value)} className={selectClass}>
                      <option>6:30 PM</option><option>7:30 PM</option>
                    </select>
                    <select value={g.field} onChange={e => updGame(g.id,'field',e.target.value)} className={selectClass}>
                      <option>Field A</option><option>Field B</option>
                    </select>
                    <select value={g.status} onChange={e => updGame(g.id,'status',e.target.value)} className={selectClass}>
                      <option>Upcoming</option><option>Live</option><option>Final</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <select value={g.homeTeamId} onChange={e => updGame(g.id,'homeTeamId',Number(e.target.value))} className={selectClass + ' flex-1'}>
                      {teamsData.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                    <div className="flex items-center gap-1">
                      <input
                        type="number" min={0} value={g.homeScore ?? ''}
                        onChange={e => updGame(g.id,'homeScore', e.target.value === '' ? null : Number(e.target.value))}
                        className="w-10 border border-gray-200 rounded px-1 py-1 text-center text-xs focus:outline-none"
                      />
                      <span className="text-gray-400 text-xs">–</span>
                      <input
                        type="number" min={0} value={g.awayScore ?? ''}
                        onChange={e => updGame(g.id,'awayScore', e.target.value === '' ? null : Number(e.target.value))}
                        className="w-10 border border-gray-200 rounded px-1 py-1 text-center text-xs focus:outline-none"
                      />
                    </div>
                    <select value={g.awayTeamId} onChange={e => updGame(g.id,'awayTeamId',Number(e.target.value))} className={selectClass + ' flex-1'}>
                      {teamsData.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      <button onClick={addGame} className="w-full border-2 border-dashed border-gray-200 rounded-xl py-3 text-sm text-gray-500">
        + Add game
      </button>
      <button onClick={() => fireToast()} className="w-full bg-[#1a3a5c] text-white rounded-lg py-2.5 text-sm font-semibold">
        Save schedule
      </button>
    </div>
  );
}

/* ─── Scorers tab ─── */
function ScorersTab() {
  const [scorers, setScorers] = useState(() => {
    const s = {};
    Object.entries(scorersData).forEach(([k,v]) => { s[k] = v.map(e => ({ ...e })); });
    return s;
  });
  const [selectedGameId, setSelectedGameId] = useState('');
  const [newPlayer, setNewPlayer] = useState('');
  const [newTeamId, setNewTeamId] = useState(teamsData[0].id);
  const [newMinute, setNewMinute] = useState('');
  const [toast, fireToast] = useToast();

  const teamById = Object.fromEntries(teamsData.map(t => [t.id, t]));

  // Games eligible for scorer display: Final or has existing scorers
  const eligibleGames = scheduleData.filter(g =>
    g.status === 'Final' || scorers[String(g.id)]?.length > 0
  );

  const currentScorers = selectedGameId ? (scorers[selectedGameId] || []) : [];

  function deleteScorer(idx) {
    setScorers(s => ({ ...s, [selectedGameId]: s[selectedGameId].filter((_,i) => i !== idx) }));
  }

  function addGoal() {
    if (!newPlayer.trim() || !newMinute || !selectedGameId) return;
    const entry = { playerName: newPlayer.trim(), teamId: Number(newTeamId), minute: Number(newMinute) };
    setScorers(s => ({ ...s, [selectedGameId]: [...(s[selectedGameId] || []), entry] }));
    setNewPlayer(''); setNewMinute('');
  }

  function gameLabel(g) {
    const ht = teamById[g.homeTeamId];
    const at = teamById[g.awayTeamId];
    return `Wk ${g.week}: ${ht?.name || '?'} vs ${at?.name || '?'}`;
  }

  return (
    <div className="space-y-4">
      <Toast msg={toast} />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Select game</label>
        <select
          value={selectedGameId}
          onChange={e => setSelectedGameId(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#1a3a5c]/30"
        >
          <option value="">Choose a game…</option>
          {eligibleGames.map(g => (
            <option key={g.id} value={String(g.id)}>{gameLabel(g)}</option>
          ))}
        </select>
      </div>

      {selectedGameId && (
        <>
          <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
            {currentScorers.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-4">No goals recorded</p>
            )}
            {currentScorers.map((sc, i) => {
              const team = teamById[sc.teamId];
              return (
                <div key={i} className="flex items-center gap-3 px-4 py-3">
                  {team && <TeamLogo team={team} size="sm" />}
                  <span className="flex-1 text-sm text-gray-800">{sc.playerName}</span>
                  <span className="text-xs text-gray-400">{sc.minute}'</span>
                  <button onClick={() => deleteScorer(i)} className="text-gray-300 hover:text-red-400 ml-2 text-base leading-none">✕</button>
                </div>
              );
            })}
          </div>

          <div className="bg-white rounded-xl border border-gray-100 p-4 space-y-3">
            <p className="text-sm font-medium text-gray-700">Add goal</p>
            <input
              value={newPlayer}
              onChange={e => setNewPlayer(e.target.value)}
              placeholder="Player name"
              className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#1a3a5c]/30"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={newTeamId}
                onChange={e => setNewTeamId(Number(e.target.value))}
                className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#1a3a5c]/30"
              >
                {teamsData.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
              <input
                type="number" min={1} max={90}
                value={newMinute}
                onChange={e => setNewMinute(e.target.value)}
                placeholder="Minute (1–90)"
                className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#1a3a5c]/30"
              />
            </div>
            <button
              onClick={addGoal}
              className="w-full bg-[#1a3a5c] text-white rounded-lg py-2.5 text-sm font-semibold"
            >
              Add goal
            </button>
          </div>

          <button onClick={() => fireToast()} className="w-full border border-[#1a3a5c] text-[#1a3a5c] rounded-lg py-2.5 text-sm font-semibold">
            Save
          </button>
        </>
      )}
    </div>
  );
}

/* ─── Dashboard ─── */
const DASH_TABS = ['Teams','Standings','Schedule','Scorers'];

function Dashboard() {
  const [tab, setTab] = useState('Teams');

  return (
    <div className="pb-24 pt-12 px-4">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-bold text-gray-900">Admin</h1>
        <span className="text-xs text-gray-400 bg-gray-100 rounded-full px-3 py-1">Dashboard</span>
      </div>

      {/* Tab bar */}
      <div className="flex overflow-x-auto gap-1 bg-gray-100 rounded-xl p-1 mb-4 scrollbar-hide">
        {DASH_TABS.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-shrink-0 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${tab === t ? 'bg-white text-[#1a3a5c] shadow-sm' : 'text-gray-500'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'Teams' && <TeamsTab />}
      {tab === 'Standings' && <StandingsTab />}
      {tab === 'Schedule' && <ScheduleTab />}
      {tab === 'Scorers' && <ScorersTab />}
    </div>
  );
}

/* ─── Login ─── */
export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (loggedIn) return <Dashboard />;

  return (
    <div className="page-enter min-h-screen flex flex-col items-center justify-center px-6 pb-24 pt-12">
      {/* Logo/icon */}
      <div className="w-16 h-16 rounded-2xl bg-[#1a3a5c] flex items-center justify-center mb-6 shadow-lg">
        <span className="text-white text-2xl font-black">N</span>
      </div>

      <h1 className="text-xl font-bold text-gray-900 mb-6">Admin login</h1>

      <div className="w-full max-w-sm space-y-3">
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Email"
          className="border border-gray-200 rounded-lg px-3 py-3 text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#1a3a5c]/30"
        />
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Password"
          className="border border-gray-200 rounded-lg px-3 py-3 text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#1a3a5c]/30"
        />
        <button
          onClick={() => setLoggedIn(true)}
          className="w-full bg-[#1a3a5c] text-white rounded-lg py-3 text-sm font-semibold"
        >
          Admin login
        </button>
      </div>
    </div>
  );
}
