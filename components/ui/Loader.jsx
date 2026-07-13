export default function Loader({ label = "Loading" }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-24 text-muted">
      <div className="h-10 w-10 rounded-full border-[3px] border-bd border-t-brand animate-[spin_0.7s_linear_infinite]" />
      <span className="text-sm">{label}...</span>
    </div>
  );
}

export function InlineLoader() {
  return (
    <div className="flex items-center justify-center py-10">
      <div className="h-7 w-7 rounded-full border-[3px] border-bd border-t-brand animate-[spin_0.7s_linear_infinite]" />
    </div>
  );
}
