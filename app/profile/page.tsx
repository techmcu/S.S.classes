"use client";

import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";

export default function Profile() {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user) return null;

  const basic = [
    { label: "Roll Number", value: user.rollNo },
    { label: "Gender", value: user.gender },
    { label: "Date of Birth", value: user.dob },
    { label: "Date of Admission", value: user.dateOfAdmission },
    { label: "Student Type", value: user.studentType },
    { label: "Aadhar No.", value: user.aadhar },
    { label: "User ID", value: user.admissionNo },
    { label: "Category", value: user.category },
    { label: "Nationality", value: user.nationality },
    { label: "Email", value: user.email },
    { label: "House", value: user.house },
    { label: "Address", value: user.address },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">My Profile</h1>

      <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-4 border-b border-zinc-200 pb-4 dark:border-zinc-700">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-2xl font-semibold text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-200">
            {user.name.charAt(0)}
          </div>
          <div>
            <p className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">{user.name}</p>
            <p className="text-zinc-600 dark:text-zinc-400">{user.classSection}</p>
          </div>
        </div>
        <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          <p><span className="text-zinc-500 dark:text-zinc-400">Class Teacher</span> — {user.classTeacher ?? "—"}</p>
          <p><span className="text-zinc-500 dark:text-zinc-400">Admission No.</span> {user.admissionNo}</p>
          <p><span className="text-zinc-500 dark:text-zinc-400">Date of Birth</span> {user.dob}</p>
          <p><span className="text-zinc-500 dark:text-zinc-400">Mobile</span> {user.mobile}</p>
          <p><span className="text-zinc-500 dark:text-zinc-400">Email</span> {user.email}</p>
          <p className="sm:col-span-2"><span className="text-zinc-500 dark:text-zinc-400">Address</span> {user.address}</p>
        </div>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => { logout(); router.push("/login"); }}
            className="rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300 dark:hover:bg-red-900/50"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Parent Details</h2>
        <dl className="mt-4 grid gap-2 sm:grid-cols-2">
          <div><dt className="text-zinc-500 dark:text-zinc-400">Father&apos;s Name</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">{user.fatherName}</dd></div>
          <div><dt className="text-zinc-500 dark:text-zinc-400">Father&apos;s Mobile</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">{user.fatherMobile}</dd></div>
          <div><dt className="text-zinc-500 dark:text-zinc-400">Mother&apos;s Name</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">{user.motherName}</dd></div>
          <div><dt className="text-zinc-500 dark:text-zinc-400">Mother&apos;s Mobile</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">{user.motherMobile}</dd></div>
        </dl>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Guardian Details</h2>
        <dl className="mt-4 grid gap-2 sm:grid-cols-2">
          <div><dt className="text-zinc-500 dark:text-zinc-400">Guardian Name</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">{user.guardianName}</dd></div>
          <div><dt className="text-zinc-500 dark:text-zinc-400">Relation</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">{user.guardianRelation}</dd></div>
          <div><dt className="text-zinc-500 dark:text-zinc-400">Guardian Mobile</dt><dd className="font-medium text-zinc-900 dark:text-zinc-100">{user.guardianMobile}</dd></div>
        </dl>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Subjects</h2>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Current class subjects</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {(user.subjects ?? []).map((s) => (
            <li key={s} className="rounded-lg bg-indigo-100 px-3 py-1.5 text-sm font-medium text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200">{s}</li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">My Basic Details</h2>
        <dl className="mt-4 grid gap-2 sm:grid-cols-2">
          {basic.map(({ label, value }) => (
            <div key={label} className="flex justify-between border-b border-zinc-100 py-2 dark:border-zinc-800">
              <dt className="text-zinc-500 dark:text-zinc-400">{label}</dt>
              <dd className="font-medium text-zinc-900 dark:text-zinc-100">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
