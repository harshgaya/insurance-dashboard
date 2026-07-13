export function Card({ children, className = "" }) {
  return (
    <div className={`rounded-xl border border-bd bg-white ${className}`}>
      {children}
    </div>
  );
}

export function StatCard({ icon: Icon, label, value, accent = "blue", breakdown }) {
  const accents = {
    blue: "bg-brandl text-brand",
    green: "bg-[var(--green-light)] text-[var(--green)]",
    red: "bg-[var(--red-light)] text-[var(--red)]",
    amber: "bg-amber-100 text-amber-600",
  };
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          {Icon && (
            <span className={`grid h-11 w-11 place-items-center rounded-full ${accents[accent]}`}>
              <Icon size={20} />
            </span>
          )}
          <div>
            <p className="text-sm text-muted">{label}</p>
            <p className="mt-1 text-2xl font-semibold text-ink">{value}</p>
          </div>
        </div>
        {breakdown && (
          <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-right text-xs">
            {breakdown.map((b) => (
              <div key={b.label}>
                <p className="text-muted">{b.label}</p>
                <p className="font-semibold text-ink">{b.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}

export function Badge({ children, tone = "neutral" }) {
  const tones = {
    neutral: "bg-gray-100 text-gray-600",
    green: "bg-[var(--green-light)] text-[var(--green)]",
    red: "bg-[var(--red-light)] text-[var(--red)]",
    blue: "bg-brandl text-brand",
    amber: "bg-amber-100 text-amber-700",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function EmptyState({ title = "No data available", hint }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-20 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-bg text-muted">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 7h18M3 12h18M3 17h10" strokeLinecap="round" />
        </svg>
      </div>
      <p className="font-medium text-ink">{title}</p>
      {hint && <p className="text-sm text-muted">{hint}</p>}
    </div>
  );
}
