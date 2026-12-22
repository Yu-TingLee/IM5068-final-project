// Shown in page text; keep in sync with the *_FACE_VALUE rules in server/app/rules.py.
export const COUPON_VALUE = 25;

export const COUPON_KINDS = {
  welcome: {
    label: '見面禮券',
    stripe: 'bg-emerald-500',
    badge: 'bg-emerald-100 text-emerald-700',
  },
  referral: {
    label: '推薦折價券',
    stripe: 'bg-rose-500',
    badge: 'bg-rose-100 text-rose-700',
  },
  reward: {
    label: '推薦回饋券',
    stripe: 'bg-indigo-500',
    badge: 'bg-indigo-100 text-indigo-700',
  },
};
