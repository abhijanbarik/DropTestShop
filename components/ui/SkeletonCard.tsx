export function SkeletonCard() {
  return (
    <div className="flex flex-col bg-card rounded-xl border border-border overflow-hidden animate-pulse">
      <div className="aspect-square shimmer" />
      <div className="p-3 space-y-2">
        <div className="h-2.5 w-16 rounded shimmer" />
        <div className="h-3.5 w-full rounded shimmer" />
        <div className="h-2.5 w-20 rounded shimmer" />
        <div className="flex items-center gap-2 mt-1">
          <div className="h-4 w-14 rounded shimmer" />
          <div className="h-3 w-10 rounded shimmer" />
        </div>
        <div className="h-10 w-full rounded-lg shimmer mt-2" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
