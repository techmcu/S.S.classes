const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

// Real-looking period × day grid (Period 1-6, Mon–Fri)
const schedule: Record<number, string[]> = {
  1: ["Mathematics", "Physics", "Chemistry", "English", "Mathematics"],
  2: ["Physics", "Chemistry", "Mathematics", "Computer Science", "Physics"],
  3: ["Chemistry", "English", "Physics", "Mathematics", "Chemistry"],
  4: ["English", "Mathematics", "English", "Physics", "English"],
  5: ["Computer Science", "Chemistry", "Computer Science", "Chemistry", "Computer Science"],
  6: ["Break / Revision", "Break / Revision", "Break / Revision", "Break / Revision", "Break / Revision"],
};

export default function TimeTable() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Time Table</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Weekly teaching schedule — S.S. Classes</p>

      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <table className="w-full min-w-[500px] text-sm">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-700">
              <th className="p-4 text-left font-semibold text-zinc-900 dark:text-zinc-100">Period</th>
              {days.map((d) => (
                <th key={d} className="p-4 text-left font-semibold text-zinc-900 dark:text-zinc-100">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5, 6].map((p) => (
              <tr key={p} className="border-b border-zinc-100 dark:border-zinc-800">
                <td className="p-4 font-medium text-zinc-700 dark:text-zinc-300">Period {p}</td>
                {days.map((d, i) => (
                  <td key={d} className="p-4 text-zinc-800 dark:text-zinc-200">{schedule[p]?.[i] ?? "—"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
