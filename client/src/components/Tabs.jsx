const THEMES = {
  light: {
    track: 'bg-slate-200/70',
    active: 'bg-white text-rose-600 shadow-sm',
    inactive: 'text-slate-600',
  },
  dark: {
    track: 'bg-slate-800',
    active: 'bg-amber-500 text-slate-900',
    inactive: 'text-slate-300',
  },
};

export function Tabs({ options, value, onChange, theme = 'light' }) {
  const { track, active, inactive } = THEMES[theme];

  return (
    <div className={`mb-4 flex rounded-2xl p-1 text-xs font-semibold ${track}`}>
      {options.map(([option, label]) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`flex-1 rounded-xl py-2 transition ${option === value ? active : inactive}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
