import { Store } from 'lucide-react';
import { useState } from 'react';
import { request, setToken } from '../../api';
import { ErrorNotice } from '../../components/feedback';
import { Tabs } from '../../components/Tabs';

const MODES = [
  ['signin', '登入'],
  ['setup', '首次設定'],
];

const INPUT_CLASS =
  'w-full rounded-xl bg-slate-800 px-4 py-3 text-sm focus:ring-2 focus:ring-amber-400 focus:outline-none';

export function StoreSignIn({ onSignedIn }) {
  const [mode, setMode] = useState('signin');
  const [form, setForm] = useState({ storeCode: '', setupCode: '', password: '' });
  const [error, setError] = useState(null);

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  const changeMode = (value) => {
    setMode(value);
    setError(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    const { storeCode, setupCode, password } = form;
    try {
      const { token } = await request(mode === 'signin' ? '/api/admin/login' : '/api/admin/setup', {
        method: 'POST',
        body: mode === 'signin' ? { storeCode, password } : { storeCode, setupCode, password },
        auth: null,
      });
      setToken('store', token);
      onSignedIn();
    } catch (err) {
      setError(err);
    }
  };

  return (
    <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-lg">
      <div className="mb-4 flex items-center gap-2">
        <Store className="h-5 w-5 text-amber-400" />
        <h1 className="text-lg font-black">店家後台</h1>
      </div>

      <Tabs options={MODES} value={mode} onChange={changeMode} theme="dark" />

      {mode === 'setup' && (
        <p className="mb-3 text-[11px] leading-relaxed text-slate-300">
          請輸入平台提供的一次性設定碼，並設定您自己的店家密碼。設定完成後，設定碼即失效。
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          value={form.storeCode}
          onChange={update('storeCode')}
          placeholder="店家代碼，例如 DAAN"
          autoCapitalize="characters"
          className={INPUT_CLASS}
          required
        />
        {mode === 'setup' && (
          <input
            value={form.setupCode}
            onChange={update('setupCode')}
            placeholder="一次性設定碼，例如 7KQ2-M9XA"
            autoCapitalize="characters"
            autoComplete="off"
            className={`${INPUT_CLASS} font-mono`}
            required
          />
        )}
        <input
          type="password"
          value={form.password}
          onChange={update('password')}
          placeholder={mode === 'signin' ? '店家密碼' : '設定店家密碼（至少 8 個字元）'}
          autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
          className={INPUT_CLASS}
          required
        />
        <ErrorNotice error={error} />
        <button
          type="submit"
          className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-slate-900"
        >
          {mode === 'signin' ? '登入' : '完成設定並登入'}
        </button>
      </form>
    </div>
  );
}
