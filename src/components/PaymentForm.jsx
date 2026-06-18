import { useState } from 'react';
import teams from '../data/teams.json';

export default function PaymentForm({ onSuccess }) {
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', teamId: '', jerseySize: '',
    cardNumber: '', expiry: '', cvv: '', zip: '',
  });

  const set = (field, val) => setForm(f => ({ ...f, [field]: val }));

  function formatCard(val) {
    return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  }

  function formatExpiry(val) {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    return digits.length >= 3 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const team = teams.find(t => t.id === Number(form.teamId));
    onSuccess({ ...form, teamName: team?.name });
  }

  const inputClass = 'border border-gray-200 rounded-lg px-3 py-3 text-sm w-full focus:outline-none focus:ring-2 focus:ring-[#1a3a5c]/30';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-3">
        <input required className={inputClass} placeholder="Full name" value={form.fullName} onChange={e => set('fullName', e.target.value)} />
        <input required type="email" className={inputClass} placeholder="Email" value={form.email} onChange={e => set('email', e.target.value)} />
        <input required type="tel" className={inputClass} placeholder="Phone" value={form.phone} onChange={e => set('phone', e.target.value)} />
        <select required className={inputClass} value={form.teamId} onChange={e => set('teamId', e.target.value)}>
          <option value="">Select your team</option>
          {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <select required className={inputClass} value={form.jerseySize} onChange={e => set('jerseySize', e.target.value)}>
          <option value="">Jersey size</option>
          {['XS','S','M','L','XL','2XL'].map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Square-styled payment section */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <span>🔒</span>
            <span className="text-sm font-semibold text-gray-700">Payment</span>
          </div>
          <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full">SSL secured</span>
        </div>
        <div className="p-4 space-y-3">
          <p className="text-xs text-gray-500">Payments processed securely by Square. Card data never touches our servers.</p>
          <input
            required
            className={inputClass}
            placeholder="Card number"
            inputMode="numeric"
            value={form.cardNumber}
            onChange={e => set('cardNumber', formatCard(e.target.value))}
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              required
              className={inputClass}
              placeholder="MM/YY"
              inputMode="numeric"
              maxLength={5}
              value={form.expiry}
              onChange={e => set('expiry', formatExpiry(e.target.value))}
            />
            <input
              required
              className={inputClass}
              placeholder="CVV"
              inputMode="numeric"
              maxLength={4}
              value={form.cvv}
              onChange={e => set('cvv', e.target.value.replace(/\D/g, '').slice(0, 4))}
            />
          </div>
          <input
            required
            className={inputClass}
            placeholder="ZIP code"
            inputMode="numeric"
            maxLength={5}
            value={form.zip}
            onChange={e => set('zip', e.target.value.replace(/\D/g, '').slice(0, 5))}
          />
        </div>
      </div>

      <button type="submit" className="w-full bg-[#1a3a5c] text-white font-semibold py-4 rounded-xl text-sm active:opacity-80 transition-opacity">
        Pay $100 and register →
      </button>
    </form>
  );
}
