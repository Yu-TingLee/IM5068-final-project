import { ChevronLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { SESSION_EXPIRED_EVENT, clearToken, getToken, request } from '../../api';
import { usePageTitle } from '../../hooks';
import { StoreDashboard } from './StoreDashboard';
import { StoreSignIn } from './StoreSignIn';

export function StoreAdminPage() {
  usePageTitle('店家經營後台');
  const [signedIn, setSignedIn] = useState(() => Boolean(getToken('store')));

  useEffect(() => {
    const onExpired = (event) => event.detail === 'store' && setSignedIn(false);
    window.addEventListener(SESSION_EXPIRED_EVENT, onExpired);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired);
  }, []);

  const signOut = async () => {
    await request('/api/admin/logout', { method: 'POST', auth: 'store' }).catch(() => {});
    clearToken('store');
    setSignedIn(false);
  };

  return (
    <div className="p-4 pb-16">
      <Link to="/" className="mb-3 inline-flex items-center gap-0.5 text-xs text-slate-500">
        <ChevronLeft className="h-4 w-4" />
        返回首頁
      </Link>
      {signedIn ? (
        <StoreDashboard onSignOut={signOut} />
      ) : (
        <StoreSignIn onSignedIn={() => setSignedIn(true)} />
      )}
    </div>
  );
}
