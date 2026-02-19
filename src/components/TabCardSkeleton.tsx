export function TabCardSkeleton() {
  return (
    <div className="animate-pulse rounded-lg border border-soft-gray bg-pure-white p-4">
      <div className="flex items-start gap-3">
        {/* Checkbox placeholder */}
        <div className="mt-0.5 h-4 w-4 rounded border border-soft-gray bg-ash-white" />

        {/* Favicon placeholder */}
        <div className="h-4 w-4 shrink-0 rounded bg-ash-white" />

        <div className="min-w-0 flex-1 space-y-2">
          {/* Title */}
          <div className="h-4 w-3/4 rounded bg-ash-white" />
          {/* Domain */}
          <div className="h-3 w-1/3 rounded bg-ash-white" />
        </div>

        {/* Category badge */}
        <div className="h-5 w-14 rounded-full bg-ash-white" />
      </div>
    </div>
  );
}
