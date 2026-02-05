const quizResults = [
  { subject: "Mathematics", topic: "Algebra Test", score: "18/20", date: "25 Jan 2026" },
  { subject: "Physics", topic: "Unit 3 Quiz", score: "16/20", date: "22 Jan 2026" },
  { subject: "Chemistry", topic: "Organic Quiz", score: "17/20", date: "20 Jan 2026" },
];

const subjectMarks = [
  { subject: "Mathematics", max: 100, obt: 82, grade: "A" },
  { subject: "Physics", max: 100, obt: 78, grade: "B+" },
  { subject: "Chemistry", max: 100, obt: 85, grade: "A" },
  { subject: "English", max: 100, obt: 88, grade: "A" },
  { subject: "Computer Science", max: 100, obt: 90, grade: "A" },
];

export default function Results() {
  const totalMax = subjectMarks.reduce((s, m) => s + m.max, 0);
  const totalObt = subjectMarks.reduce((s, m) => s + m.obt, 0);
  const overallPct = totalMax ? Math.round((totalObt / totalMax) * 100) : 0;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Results</h1>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Quiz Result</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Recent quiz scores</p>
        <ul className="mt-4 space-y-3">
          {quizResults.map((q, i) => (
            <li key={i} className="flex items-center justify-between rounded-lg border border-zinc-200 p-3 dark:border-zinc-700">
              <div>
                <p className="font-medium text-zinc-900 dark:text-zinc-100">{q.subject} — {q.topic}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{q.date}</p>
              </div>
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">{q.score}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Progress Report</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Half-yearly 2025-26</p>
        <div className="mt-4 rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Overall percentage: <span className="font-bold text-zinc-900 dark:text-zinc-100">{overallPct}%</span></p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Grade: <span className="font-bold text-zinc-900 dark:text-zinc-100">A</span></p>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Report card can be downloaded from the office.</p>
        </div>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Subject Marks</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Half-yearly examination — subject-wise</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-700">
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Subject</th>
                <th className="p-3 text-right font-medium text-zinc-700 dark:text-zinc-300">Max</th>
                <th className="p-3 text-right font-medium text-zinc-700 dark:text-zinc-300">Obtained</th>
                <th className="p-3 text-right font-medium text-zinc-700 dark:text-zinc-300">Grade</th>
              </tr>
            </thead>
            <tbody>
              {subjectMarks.map((m) => (
                <tr key={m.subject} className="border-b border-zinc-100 dark:border-zinc-800">
                  <td className="p-3 font-medium text-zinc-900 dark:text-zinc-100">{m.subject}</td>
                  <td className="p-3 text-right text-zinc-600 dark:text-zinc-400">{m.max}</td>
                  <td className="p-3 text-right font-medium text-zinc-900 dark:text-zinc-100">{m.obt}</td>
                  <td className="p-3 text-right font-medium text-indigo-600 dark:text-indigo-400">{m.grade}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Result Analysis</h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Strong: Mathematics, Chemistry, Computer Science. Improvement suggested: Physics (practice numericals).</p>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Self Awareness</h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Self-evaluation and reflection section. Your teacher may share a form or link here for you to fill.</p>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">No data available</p>
      </section>
    </div>
  );
}
