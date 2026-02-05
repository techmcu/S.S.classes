export default function Fees() {
  const feeDetails = [
    { head: "Tuition Fee", amount: 48000 },
    { head: "Lab / Practical", amount: 12000 },
    { head: "Library", amount: 2000 },
    { head: "Development", amount: 5000 },
    { head: "Exam Fee", amount: 2500 },
    { head: "Other", amount: 26810 },
  ];
  const statement = [
    { date: "01 Apr 2024", particular: "Tuition Q1", amount: 12000 },
    { date: "01 Jul 2024", particular: "Tuition Q2", amount: 12000 },
    { date: "01 Oct 2024", particular: "Tuition Q3", amount: 12000 },
    { date: "05 Jan 2025", particular: "Exam Fee", amount: 2500 },
  ];
  const paidFees = [
    { receiptNo: "SR/RCT/30973", paidDate: "15 Feb 2024", amount: "₹ 2,050" },
    { receiptNo: "SRB/RCT/60232", paidDate: "15 Feb 2024", amount: "₹ 11,960" },
    { receiptNo: "SR/RCT/30651", paidDate: "09 Feb 2024", amount: "₹ 8,590" },
  ];
  const onlineTx = [
    { status: "Success", txnNo: "00f22151707936525556", date: "15-02-2024 00:18:45", amount: "₹ 2,050.00" },
    { status: "Success", txnNo: "00f22151707481992486", date: "09-02-2024 18:03:12", amount: "₹ 8,590.00" },
    { status: "Failed", txnNo: "00f22151707481629769", date: "09-02-2024 17:57:09", amount: "₹ 24,310.00" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Fees</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Session: 2023-2024</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Total Fee</p>
          <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100">₹ 94,310</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Due Fee</p>
          <p className="text-xl font-bold text-green-600 dark:text-green-400">₹ 0</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Late Fee</p>
          <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100">₹ 0</p>
        </div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Advance Fee</p>
          <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100">94,310</p>
        </div>
      </div>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Fee Details</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Breakdown of fee components</p>
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-700">
              <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Particular</th>
              <th className="p-3 text-right font-medium text-zinc-700 dark:text-zinc-300">Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            {feeDetails.map((row) => (
              <tr key={row.head} className="border-b border-zinc-100 dark:border-zinc-800">
                <td className="p-3 text-zinc-800 dark:text-zinc-200">{row.head}</td>
                <td className="p-3 text-right font-medium text-zinc-900 dark:text-zinc-100">{row.amount.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Fee Statement</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">Fee entries by date</p>
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-700">
              <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Date</th>
              <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Particular</th>
              <th className="p-3 text-right font-medium text-zinc-700 dark:text-zinc-300">Amount (₹)</th>
            </tr>
          </thead>
          <tbody>
            {statement.map((row, i) => (
              <tr key={i} className="border-b border-zinc-100 dark:border-zinc-800">
                <td className="p-3 text-zinc-800 dark:text-zinc-200">{row.date}</td>
                <td className="p-3 text-zinc-800 dark:text-zinc-200">{row.particular}</td>
                <td className="p-3 text-right font-medium text-zinc-900 dark:text-zinc-100">{row.amount.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Paid Fees</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-700">
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Receipt No.</th>
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Paid Date</th>
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Amount</th>
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Receipt</th>
              </tr>
            </thead>
            <tbody>
              {paidFees.map((row, i) => (
                <tr key={i} className="border-b border-zinc-100 dark:border-zinc-800">
                  <td className="p-3">{row.receiptNo}</td>
                  <td className="p-3">{row.paidDate}</td>
                  <td className="p-3">{row.amount}</td>
                  <td className="p-3 text-indigo-600 dark:text-indigo-400">Download</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Online Recent Transactions</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-700">
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Status</th>
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Transaction No.</th>
                <th className="p-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Date</th>
                <th className="p-3 text-right font-medium text-zinc-700 dark:text-zinc-300">Amount</th>
              </tr>
            </thead>
            <tbody>
              {onlineTx.map((row, i) => (
                <tr key={i} className="border-b border-zinc-100 dark:border-zinc-800">
                  <td className="p-3">
                    <span className={row.status === "Success" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}>{row.status}</span>
                  </td>
                  <td className="p-3 font-mono text-xs">{row.txnNo}</td>
                  <td className="p-3 text-zinc-600 dark:text-zinc-400">{row.date}</td>
                  <td className="p-3 text-right font-medium">{row.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid gap-6 sm:grid-cols-2">
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Fee Challan</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Download challan for offline payment at bank.</p>
          <button type="button" className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">Download Challan</button>
        </section>
        <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Wallet / Imprest</h2>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Balance: ₹ 0. Use for small expenses (if enabled).</p>
        </section>
      </div>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">E-Nach Information</h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Set up automatic fee deduction from your bank account. Visit the office to register E-Nach mandate with your bank details.</p>
      </section>
    </div>
  );
}
