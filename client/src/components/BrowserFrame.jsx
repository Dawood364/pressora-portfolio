/** Minimal browser chrome around a screenshot. */
export default function BrowserFrame({ url, children, className = '' }) {
  const host = url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';
  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-ink-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] ${className}`}>
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        {host && (
          <div className="mx-auto max-w-[70%] truncate rounded-full bg-white/5 px-4 py-1 text-[11px] text-muted">{host}</div>
        )}
        <span className="w-10" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}
