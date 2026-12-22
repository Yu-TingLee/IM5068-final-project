import { FileText, LogOut, Store } from 'lucide-react';
import { ErrorNotice, Loading } from '../../components/feedback';
import { COUPON_KINDS } from '../../coupons';
import { formatCents, formatDateTime } from '../../format';
import { useApi } from '../../hooks';
import { CounterCodeCard } from './CounterCodeCard';

export function StoreDashboard({ onSignOut }) {
  const dashboard = useApi('/api/admin/dashboard', { auth: 'store' });

  if (dashboard.loading) return <Loading />;
  if (dashboard.error) return <ErrorNotice error={dashboard.error} />;

  const { store, redemptions, ...totals } = dashboard.data;

  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-slate-900 p-5 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Store className="h-5 w-5 text-amber-400" />
            <h1 className="text-lg font-black">{store.name}</h1>
          </div>
          <button
            onClick={onSignOut}
            className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px]"
          >
            <LogOut className="h-3.5 w-3.5" />
            登出
          </button>
        </div>
        <div className="mt-4 rounded-2xl border border-white/15 bg-white/10 p-3 text-xs">
          <div className="font-bold text-amber-300">「成交才收費」承諾</div>
          <div className="mt-0.5 text-[11px] text-white/80">
            零月費、零上架費、零廣告費。顧客真實到店核銷才收取 19% + 1%。
          </div>
          <div className="mt-2 text-[11px] text-white/60">受贈公益團體：{store.charityName}</div>
        </div>
      </div>

      <CounterCodeCard />

      <div className="grid grid-cols-2 gap-3">
        <Kpi
          label="總核銷折價券"
          value={`${totals.redemptionCount} 筆`}
          note={`折抵總金額 $${totals.totalAmount} 元`}
        />
        <Kpi
          label="帶來新客"
          value={`${totals.refereeCount} 位`}
          note="透過親友推薦到店"
          tone="text-emerald-600"
        />
        <Kpi
          label="應付平台費 (19%)"
          value={`$${formatCents(totals.platformFeeCents)}`}
          note="成交後向店家請款"
          tone="text-indigo-600"
        />
        <Kpi
          label="公益提撥金 (1%)"
          value={`$${formatCents(totals.charityContributionCents)}`}
          note="由平台轉贈公益團體"
          tone="text-rose-600"
        />
      </div>

      <div className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3 flex items-center gap-1.5 text-sm font-bold text-slate-900">
          <FileText className="h-4 w-4 text-slate-500" />
          核銷紀錄
        </h3>
        {redemptions.length === 0 ? (
          <p className="py-4 text-center text-xs text-gray-400">尚無核銷紀錄</p>
        ) : (
          <div className="space-y-2.5">
            {redemptions.map((r) => (
              <div
                key={r.couponCode}
                className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="font-bold text-slate-800">
                    {r.customerDisplayName}{' '}
                    <span className="text-[10px] font-normal text-gray-500">
                      ({COUPON_KINDS[r.couponKind].label})
                    </span>
                  </div>
                  <div className="text-sm font-black text-rose-600">-${r.amount} 元</div>
                </div>
                <div className="mt-1 font-mono text-[11px] text-slate-500">{r.couponCode}</div>
                <div className="mt-2 flex items-center justify-between border-t border-slate-200/60 pt-2 font-mono text-[10px] text-gray-400">
                  <span>{formatDateTime(r.redeemedAt)}</span>
                  <span>
                    服務費 ${formatCents(r.platformFeeCents)} / 公益 $
                    {formatCents(r.charityContributionCents)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Kpi({ label, value, note, tone = 'text-slate-800' }) {
  return (
    <div className="rounded-2xl border border-amber-100 bg-white p-4 shadow-sm">
      <div className="text-[11px] font-medium text-gray-500">{label}</div>
      <div className={`mt-1 text-2xl font-black ${tone}`}>{value}</div>
      <div className="mt-1 text-[10px] text-gray-400">{note}</div>
    </div>
  );
}
