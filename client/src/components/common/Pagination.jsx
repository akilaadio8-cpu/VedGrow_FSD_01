export default function Pagination({ page, pages, onPageChange }) {
  if (pages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="px-3 py-1.5 rounded border border-dark-700 text-sm text-dark-400 disabled:opacity-40 hover:bg-dark-800 hover:text-dark-100 transition-colors"
      >
        Prev
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`px-3 py-1.5 rounded text-sm border transition-colors ${
            p === page
              ? 'bg-blue-600 text-white border-blue-600'
              : 'border-dark-700 text-dark-400 hover:bg-dark-800 hover:text-dark-100'
          }`}
        >
          {p}
        </button>
      ))}
      <button
        disabled={page >= pages}
        onClick={() => onPageChange(page + 1)}
        className="px-3 py-1.5 rounded border border-dark-700 text-sm text-dark-400 disabled:opacity-40 hover:bg-dark-800 hover:text-dark-100 transition-colors"
      >
        Next
      </button>
    </div>
  );
}
