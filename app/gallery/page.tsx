const months = ["April", "May", "June", "July", "August", "September", "October", "November", "December", "January", "February", "March"];

export default function Gallery() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Gallery</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Session: 2025-2026 — Filter by month</p>

      <div className="flex flex-wrap gap-2">
        {months.map((m) => (
          <button
            key={m}
            type="button"
            className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {m}
          </button>
        ))}
      </div>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Photo Area</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Event photos and albums</p>
        <div className="mt-4 flex h-64 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 text-sm">
          No data available
        </div>
      </section>
    </div>
  );
}
