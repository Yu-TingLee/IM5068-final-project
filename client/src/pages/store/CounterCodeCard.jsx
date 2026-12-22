import { KeyRound } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ErrorNotice } from '../../components/feedback';
import { useApi } from '../../hooks';

export function CounterCodeCard() {
  const counterCode = useApi('/api/admin/counter-code', { auth: 'store' });
  const [now, setNow] = useState(() => Date.now());
  const expiresAt = counterCode.data ? Date.parse(counterCode.data.expiresAt) : null;

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!expiresAt) return;
    const timer = setTimeout(counterCode.reload, Math.max(0, expiresAt - Date.now()) + 500);
    return () => clearTimeout(timer);
  }, [expiresAt, counterCode.reload]);

  const secondsLeft = expiresAt ? Math.max(0, Math.round((expiresAt - now) / 1000)) : 0;
  const countdown = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, '0')}`;

  return (
    <div className="rounded-2xl border border-amber-200 bg-white p-4 text-center shadow-sm">
      <div className="mb-2 flex items-center justify-center gap-2">
        <KeyRound className="h-5 w-5 text-amber-600" />
        <h3 className="text-sm font-bold text-slate-900">櫃台驗證碼</h3>
      </div>
      <ErrorNotice error={counterCode.error} />
      {counterCode.data && (
        <>
          <div className="font-mono text-5xl font-black tracking-[0.2em] text-slate-900">
            {counterCode.data.code}
          </div>
          <p className="mt-2 text-xs text-slate-500">{countdown} 後更新</p>
        </>
      )}
      <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
        顧客領取見面禮或使用優惠券時，請告知此驗證碼。
      </p>
    </div>
  );
}
