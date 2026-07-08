export function CardSkeleton() {
  return (
    <div className="bg-dark-800/50 border border-dark-700 rounded-xl overflow-hidden skeleton-pulse">
      <div className="h-48 bg-dark-700" />
      <div className="p-4 space-y-3">
        <div className="flex gap-2">
          <div className="h-4 w-16 bg-dark-700 rounded" />
          <div className="h-4 w-20 bg-dark-700 rounded" />
        </div>
        <div className="h-5 w-3/4 bg-dark-700 rounded" />
        <div className="h-4 w-full bg-dark-700 rounded" />
        <div className="h-4 w-2/3 bg-dark-700 rounded" />
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 skeleton-pulse space-y-6">
      <div className="h-8 w-48 bg-dark-700 rounded" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

export function ArticleSkeleton() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 skeleton-pulse space-y-4">
      <div className="h-6 w-24 bg-dark-700 rounded" />
      <div className="h-64 bg-dark-700 rounded" />
      <div className="h-8 w-3/4 bg-dark-700 rounded" />
      <div className="flex gap-3">
        <div className="h-4 w-20 bg-dark-700 rounded" />
        <div className="h-4 w-24 bg-dark-700 rounded" />
      </div>
      <div className="space-y-2">
        <div className="h-4 w-full bg-dark-700 rounded" />
        <div className="h-4 w-full bg-dark-700 rounded" />
        <div className="h-4 w-3/4 bg-dark-700 rounded" />
      </div>
    </div>
  );
}
