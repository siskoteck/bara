export default function LoadingFicheArtisan() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-4 min-h-[75vh] animate-pulse">
      <div className="h-4 w-24 bg-gray-200 rounded" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 space-y-4">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gray-200 shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-6 w-48 bg-gray-200 rounded-lg" />
            <div className="h-4 w-36 bg-gray-100 rounded-lg" />
            <div className="h-3 w-28 bg-gray-100 rounded-lg" />
          </div>
        </div>

        <div className="h-12 w-full bg-gray-100 rounded-xl" />
        <div className="h-12 w-full bg-orange-100 rounded-2xl" />
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 space-y-3">
        <div className="h-5 w-40 bg-gray-200 rounded" />
        <div className="h-24 w-full bg-gray-100 rounded-xl" />
      </div>
    </div>
  );
}