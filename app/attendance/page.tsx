"use client";

const monthLabels = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
const monthlyData = [92, 88, 95, 90, 94, 91, 93, 89, 96, 92, 94, 90];
const presentPct = 92;
const absentPct = 8;

export default function Attendance() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Attendance</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Session: 2023-2024</p>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Attendance in Graph</h2>
          <div className="mt-4 flex h-48 items-end justify-between gap-1">
            {monthlyData.map((pct, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div
                  className="w-full rounded-t bg-indigo-500 dark:bg-indigo-600 transition-all"
                  style={{ height: `${pct}%`, minHeight: "4px" }}
                />
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400">{monthLabels[i]}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-xs text-zinc-500 dark:text-zinc-400">Monthly % (Apr–Mar)</p>
        </section>
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Attendance in Pie Chart</h2>
          <div className="mt-4 flex flex-col items-center gap-4">
            <div className="relative h-40 w-40 rounded-full border-8 border-indigo-500 dark:border-indigo-600" style={{
              background: `conic-gradient(#6366f1 ${presentPct * 3.6}deg, #e4e4e7 ${presentPct * 3.6}deg)`,
            }} />
            <div className="flex gap-6 text-sm">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-indigo-500" /> Present {presentPct}%
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-zinc-300 dark:bg-zinc-600" /> Absent {absentPct}%
              </span>
            </div>
          </div>
        </section>
      </div>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Monthly Attendance</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[400px] text-sm">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-700">
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Month</th>
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Present</th>
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Absent</th>
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">%</th>
              </tr>
            </thead>
            <tbody>
              {monthLabels.map((m, i) => (
                <tr key={m} className="border-b border-zinc-100 dark:border-zinc-800">
                  <td className="p-3 font-medium text-zinc-800 dark:text-zinc-200">{m} 2024</td>
                  <td className="p-3 text-zinc-600 dark:text-zinc-400">{Math.round((monthlyData[i] ?? 0) * 2.2)}</td>
                  <td className="p-3 text-zinc-600 dark:text-zinc-400">{Math.round((100 - (monthlyData[i] ?? 0)) * 2.2)}</td>
                  <td className="p-3 font-medium text-zinc-900 dark:text-zinc-100">{monthlyData[i]}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
