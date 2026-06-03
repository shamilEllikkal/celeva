type SkeletonBlockProps = {
  lines?: number;
};

export function SkeletonBlock({ lines = 3 }: SkeletonBlockProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_24px_rgba(15,23,42,0.05)]">
      <div className="h-4 w-32 rounded-full bg-slate-100" />
      <div className="mt-4 grid gap-3">
        {Array.from({ length: lines }).map((_, index) => (
          <div key={index} className="h-3 w-full rounded-full bg-slate-100" />
        ))}
      </div>
    </div>
  );
}
