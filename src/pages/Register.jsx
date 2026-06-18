import { useState } from 'react';
import teamsData from '../data/teams.json';

const inputClass =
  'border border-gray-200 rounded-lg px-3 py-3 text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#1a3a5c]/30';

function TeamOwnerFlow() {
  const [form, setForm] = useState({
    teamName: '', ownerName: '', email: '', phone: '',
    rosterSize: '', hearAbout: '', notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const required = ['teamName', 'ownerName', 'email', 'phone', 'rosterSize', 'hearAbout'];

  function validate() {
    const e = {};
    required.forEach(f => { if (!form[f]) e[f] = true; });
    return e;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-6 text-center mt-4">
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-lg font-bold text-gray-900 mb-2">Request received!</h2>
        <p className="text-sm text-gray-600 mb-6">
          We'll send your Square payment link within 24 hours. Your slot is not confirmed until deposit is paid ($200 minimum).
        </p>
        <button
          onClick={() => { setSubmitted(false); setForm({ teamName:'',ownerName:'',email:'',phone:'',rosterSize:'',hearAbout:'',notes:'' }); setErrors({}); }}
          className="text-sm text-[#1a3a5c] underline underline-offset-2"
        >
          Back to home
        </button>
      </div>
    );
  }

  function field(key, label, type = 'text', extra = {}) {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}{required.includes(key) && <span className="text-red-400 ml-0.5">*</span>}</label>
        <input
          type={type}
          value={form[key]}
          onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
          className={inputClass + (errors[key] ? ' border-red-400' : '')}
          {...extra}
        />
        {errors[key] && <p className="text-xs text-red-400 mt-0.5">Required</p>}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
      <div className="border-l-4 border-[#1a3a5c] bg-blue-50 rounded-r-lg p-4">
        <p className="text-sm font-semibold text-[#1a3a5c] mb-2">As a team owner, you are responsible for:</p>
        <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
          <li>Recruit your own players</li>
          <li>Cover the $800 minimum (8 × $100) if roster is short</li>
          <li>Manage your team's payment</li>
          <li>You receive the team trophy; players receive medals</li>
        </ul>
      </div>

      {field('teamName', 'Team name')}
      {field('ownerName', 'Owner full name')}
      {field('email', 'Email', 'email')}
      {field('phone', 'Phone', 'tel')}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Expected roster size<span className="text-red-400 ml-0.5">*</span></label>
        <select
          value={form.rosterSize}
          onChange={e => setForm(f => ({ ...f, rosterSize: e.target.value }))}
          className={inputClass + (errors.rosterSize ? ' border-red-400' : '')}
        >
          <option value="">Select…</option>
          {[8,9,10,11,12,13,14].map(n => <option key={n} value={n}>{n} players</option>)}
        </select>
        {errors.rosterSize && <p className="text-xs text-red-400 mt-0.5">Required</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">How did you hear about us?<span className="text-red-400 ml-0.5">*</span></label>
        <select
          value={form.hearAbout}
          onChange={e => setForm(f => ({ ...f, hearAbout: e.target.value }))}
          className={inputClass + (errors.hearAbout ? ' border-red-400' : '')}
        >
          <option value="">Select…</option>
          {['Friend/teammate','Social media','NUSC adult league','Off The Wall','Other'].map(o => <option key={o} value={o}>{o}</option>)}
        </select>
        {errors.hearAbout && <p className="text-xs text-red-400 mt-0.5">Required</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Notes <span className="text-gray-400 text-xs">(optional)</span></label>
        <textarea
          value={form.notes}
          onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
          className={inputClass}
          rows={3}
          placeholder="Anything we should know?"
        />
      </div>

      <button type="submit" className="w-full bg-[#1a3a5c] text-white rounded-lg py-3 text-sm font-semibold">
        Submit registration request →
      </button>
    </form>
  );
}

function PlayerFlow() {
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', teamName: '', jerseySize: '',
    cardNumber: '', expiry: '', cvv: '', zip: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const required = ['fullName', 'email', 'phone', 'teamName', 'jerseySize', 'cardNumber', 'expiry', 'cvv', 'zip'];

  function validate() {
    const e = {};
    required.forEach(f => { if (!form[f]) e[f] = true; });
    return e;
  }

  function formatCard(val) {
    return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  }
  function formatExpiry(val) {
    const d = val.replace(/\D/g,'').slice(0,4);
    return d.length > 2 ? d.slice(0,2) + '/' + d.slice(2) : d;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-6 text-center mt-4">
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-lg font-bold text-gray-900 mb-3">Payment confirmed!</h2>
        <div className="text-sm text-gray-700 space-y-1 mb-4 text-left bg-gray-50 rounded-lg p-4">
          <p><span className="font-medium">Player:</span> {form.fullName}</p>
          <p><span className="font-medium">Team:</span> {form.teamName}</p>
          <p><span className="font-medium">Jersey size:</span> {form.jerseySize}</p>
          <p><span className="font-medium">Amount:</span> $100.00</p>
        </div>
        <p className="text-xs text-gray-500 mb-5">A confirmation email will be sent to {form.email}.</p>
        <button
          onClick={() => { setSubmitted(false); setForm({ fullName:'',email:'',phone:'',teamName:'',jerseySize:'',cardNumber:'',expiry:'',cvv:'',zip:'' }); setErrors({}); }}
          className="text-sm text-[#1a3a5c] underline underline-offset-2"
        >
          Done
        </button>
      </div>
    );
  }

  function inp(key, label, type='text', extra={}) {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}<span className="text-red-400 ml-0.5">*</span></label>
        <input
          type={type}
          value={form[key]}
          onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
          className={inputClass + (errors[key] ? ' border-red-400' : '')}
          {...extra}
        />
        {errors[key] && <p className="text-xs text-red-400 mt-0.5">Required</p>}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
      <p className="text-sm text-gray-500">Already on a team? Pay your $100 here.</p>

      {inp('fullName', 'Full name')}
      {inp('email', 'Email', 'email')}
      {inp('phone', 'Phone', 'tel')}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Team name<span className="text-red-400 ml-0.5">*</span></label>
        <select
          value={form.teamName}
          onChange={e => setForm(f => ({ ...f, teamName: e.target.value }))}
          className={inputClass + (errors.teamName ? ' border-red-400' : '')}
        >
          <option value="">Select your team…</option>
          {teamsData.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
        </select>
        {errors.teamName && <p className="text-xs text-red-400 mt-0.5">Required</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Jersey size<span className="text-red-400 ml-0.5">*</span></label>
        <select
          value={form.jerseySize}
          onChange={e => setForm(f => ({ ...f, jerseySize: e.target.value }))}
          className={inputClass + (errors.jerseySize ? ' border-red-400' : '')}
        >
          <option value="">Select…</option>
          {['XS','S','M','L','XL','2XL'].map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        {errors.jerseySize && <p className="text-xs text-red-400 mt-0.5">Required</p>}
      </div>

      {/* Square-style payment section */}
      <div className="border border-gray-200 rounded-xl overflow-hidden">
        <div className="bg-gray-50 px-4 py-3 flex items-center justify-between border-b border-gray-200">
          <span className="text-sm font-semibold text-gray-800">Payment</span>
          <span className="flex items-center gap-1 text-xs text-green-700 bg-green-50 border border-green-200 rounded-full px-2 py-0.5">
            🔒 SSL secured
          </span>
        </div>
        <div className="px-4 py-3 space-y-3">
          <p className="text-xs text-gray-400">Payments processed securely by Square. Card data never touches our servers.</p>

          <div>
            <input
              type="text"
              value={form.cardNumber}
              onChange={e => setForm(f => ({ ...f, cardNumber: formatCard(e.target.value) }))}
              placeholder="Card number"
              maxLength={19}
              className={inputClass + (errors.cardNumber ? ' border-red-400' : '')}
            />
            {errors.cardNumber && <p className="text-xs text-red-400 mt-0.5">Required</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <input
                type="text"
                value={form.expiry}
                onChange={e => setForm(f => ({ ...f, expiry: formatExpiry(e.target.value) }))}
                placeholder="MM/YY"
                maxLength={5}
                className={inputClass + (errors.expiry ? ' border-red-400' : '')}
              />
              {errors.expiry && <p className="text-xs text-red-400 mt-0.5">Required</p>}
            </div>
            <div>
              <input
                type="text"
                value={form.cvv}
                onChange={e => setForm(f => ({ ...f, cvv: e.target.value.replace(/\D/g,'').slice(0,4) }))}
                placeholder="CVV"
                maxLength={4}
                className={inputClass + (errors.cvv ? ' border-red-400' : '')}
              />
              {errors.cvv && <p className="text-xs text-red-400 mt-0.5">Required</p>}
            </div>
          </div>

          <div>
            <input
              type="text"
              value={form.zip}
              onChange={e => setForm(f => ({ ...f, zip: e.target.value.replace(/\D/g,'').slice(0,5) }))}
              placeholder="ZIP code"
              maxLength={5}
              className={inputClass + (errors.zip ? ' border-red-400' : '')}
            />
            {errors.zip && <p className="text-xs text-red-400 mt-0.5">Required</p>}
          </div>
        </div>
      </div>

      <button type="submit" className="w-full bg-[#1a3a5c] text-white rounded-lg py-3 text-sm font-semibold">
        Pay $100 and register →
      </button>
    </form>
  );
}

export default function Register() {
  const [tab, setTab] = useState('owner');

  return (
    <div className="page-enter pb-24 px-4 pt-12">
      <h1 className="text-xl font-bold text-gray-900 mb-4">
        {tab === 'owner' ? 'Register your team' : 'Player registration'}
      </h1>

      {/* Tab switcher */}
      <div className="flex bg-gray-100 rounded-xl p-1 mb-2">
        {[['owner','Team Owner'],['player','Player']].map(([key,label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${tab === key ? 'bg-white text-[#1a3a5c] shadow-sm' : 'text-gray-500'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'owner' ? <TeamOwnerFlow /> : <PlayerFlow />}
    </div>
  );
}
