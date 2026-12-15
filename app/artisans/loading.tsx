export default function LoadingAnnuaireBara() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
      <div className="h-3 w-40 bg-gray-200 dark:bg-slate-800 rounded mb-2" />
      <div className="h-8 w-64 bg-gray-200 dark:bg-slate-800 rounded-lg mb-2" />
      <div className="h-4 w-52 bg-gray-200 dark:bg-slate-800 rounded mb-6" />

      <div className="flex gap-2 overflow-hidden mb-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-8 w-24 bg-gray-200 dark:bg-slate-800 rounded-lg shrink-0"
          />
        ))}
      </div>

      <div className="h-14 bg-white dark:bg-[#111827] border border-gray-200 dark:border-slate-800 rounded-xl mb-6" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-slate-800 rounded-xl p-4 space-y-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gray-200 dark:bg-slate-800 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-3/4 bg-gray-200 dark:bg-slate-800 rounded" />
                <div className="h-3 w-1/2 bg-gray-200 dark:bg-slate-800 rounded" />
              </div>
            </div>
            <div className="h-32 w-full bg-gray-200 dark:bg-slate-800 rounded-lg" />
            <div className="h-9 w-full bg-gray-200 dark:bg-slate-800 rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  );
}