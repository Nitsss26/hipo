import React, { useState } from 'react';
import { Ban, CheckCircle2, Clock, FileSpreadsheet, Plus, Send, Upload } from 'lucide-react';
import type {
  CollegeStudentRecord,
  CompanyDrive,
  StudentApplication,
  TpoProfile,
} from '../types/portal';
import { getDisplayCompanyName } from '../utils/visibility';

interface TpoStudentRosterViewProps {
  tpoProfile: TpoProfile;
  roster: CollegeStudentRecord[];
  drives: CompanyDrive[];
  applications: StudentApplication[];
  onAddStudentToRoster: (student: CollegeStudentRecord) => void;
  onBulkAddToRoster: (students: CollegeStudentRecord[]) => void;
  onNominateStudentToDrive: (student: CollegeStudentRecord, driveId: string) => void;
  onVerifyStudentBacklogs?: (studentId: string) => void;
  onBlacklistStudent?: (studentId: string, reason: string) => void;
}

export const TpoStudentRosterView: React.FC<TpoStudentRosterViewProps> = ({
  tpoProfile,
  roster,
  drives,
  applications,
  onAddStudentToRoster,
  onBulkAddToRoster,
  onNominateStudentToDrive,
  onVerifyStudentBacklogs,
  onBlacklistStudent,
}) => {
  const [selectedDriveId, setSelectedDriveId] = useState(drives[0]?.id || '');
  const [showAddForm, setShowAddForm] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');

  const [name, setName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [branch, setBranch] = useState('CSE');
  const [cgpa, setCgpa] = useState(8.2);
  const [backlogs, setBacklogs] = useState(0);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const collegeRoster = roster.filter((s) => s.collegeCode === tpoProfile.collegeCode);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      const lines = text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      const imported: CollegeStudentRecord[] = [];
      for (let i = 1; i < lines.length; i += 1) {
        const [sName, sRoll, sBranch, sCgpa, sBacklogs, sEmail, sPhone] = lines[i]
          .split(',')
          .map((c) => c.trim());
        if (!sName || !sRoll) continue;
        const dup =
          collegeRoster.some((r) => r.rollNo.toLowerCase() === sRoll.toLowerCase()) ||
          imported.some((r) => r.rollNo.toLowerCase() === sRoll.toLowerCase());
        if (dup) continue;
        imported.push({
          id: `ros-${Date.now()}-${i}`,
          collegeCode: tpoProfile.collegeCode,
          collegeName: tpoProfile.collegeName,
          rollNo: sRoll.toUpperCase(),
          name: sName,
          branch: sBranch || 'CSE',
          semester: 7,
          cgpa: Number(sCgpa) || 7.5,
          backlogs: Number(sBacklogs) || 0,
          graduationYear: 2026,
          email: sEmail || `${sRoll.toLowerCase()}@college.edu.in`,
          phone: sPhone || '+91 90000 00000',
          skills: ['Core CS', 'DSA'],
        });
      }
      if (imported.length > 0) {
        onBulkAddToRoster(imported);
        setUploadStatus(`Imported ${imported.length} new students from ${file.name}.`);
      } else {
        setUploadStatus('No new non-duplicate student rows found in CSV.');
      }
    };
    reader.readAsText(file);
  };

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !rollNo.trim()) return;
    onAddStudentToRoster({
      id: `ros-${Date.now()}`,
      collegeCode: tpoProfile.collegeCode,
      collegeName: tpoProfile.collegeName,
      rollNo: rollNo.trim().toUpperCase(),
      name: name.trim(),
      branch,
      semester: 7,
      cgpa,
      backlogs,
      graduationYear: 2026,
      email: email.trim() || `${rollNo.toLowerCase()}@college.edu.in`,
      phone: phone.trim() || '+91 98000 00000',
      skills: ['DSA', 'SQL'],
    });
    setName('');
    setRollNo('');
    setEmail('');
    setPhone('');
    setShowAddForm(false);
  };

  const inputCls =
    'w-full bg-white dark:bg-[#090B10] text-slate-900 dark:text-white border border-slate-300 dark:border-[#262D3D] rounded-lg px-3 py-2 text-sm';

  return (
    <div className="space-y-5">
      <div className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#232938] rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-emerald-600 dark:text-[#34D562]" />
            {tpoProfile.collegeName} — Student Database &amp; Bulk Upload
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Maintain your college&apos;s verified student roster, bulk upload via `.csv`, and
            nominate eligible students to drives.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-[#262D3D] bg-white dark:bg-[#141821] hover:bg-slate-50 dark:hover:bg-[#1C2230] text-xs font-semibold text-slate-800 dark:text-white cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            Upload .CSV File
            <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
          </label>
          <button
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:text-[#050505] text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Student
          </button>
        </div>
      </div>

      {uploadStatus && (
        <div className="p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-xs font-medium text-emerald-800 dark:text-emerald-300">
          {uploadStatus}
        </div>
      )}

      {showAddForm && (
        <form
          onSubmit={handleManualAdd}
          className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#232938] rounded-xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 text-sm"
        >
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Student Full Name *"
            className={inputCls}
          />
          <input
            required
            value={rollNo}
            onChange={(e) => setRollNo(e.target.value)}
            placeholder="Roll No *"
            className={`${inputCls} font-mono`}
          />
          <select value={branch} onChange={(e) => setBranch(e.target.value)} className={inputCls}>
            <option>CSE</option>
            <option>ISE</option>
            <option>ECE</option>
            <option>EEE</option>
            <option>MECH</option>
          </select>
          <input
            type="number"
            step="0.01"
            value={cgpa}
            onChange={(e) => setCgpa(Number(e.target.value))}
            placeholder="CGPA"
            className={`${inputCls} font-mono`}
          />
          <input
            type="number"
            min={0}
            value={backlogs}
            onChange={(e) => setBacklogs(Number(e.target.value))}
            placeholder="Backlogs"
            className={`${inputCls} font-mono`}
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className={`${inputCls} font-mono`}
          />
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone"
            className={`${inputCls} font-mono`}
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:text-[#050505] text-white text-xs font-semibold cursor-pointer"
          >
            Save to Roster
          </button>
        </form>
      )}

      {/* Target Drive Selector for Nominating */}
      <div className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#232938] rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-[#232938] flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-[#0B0D13]">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            College Roster ({collegeRoster.length} Students)
          </span>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 dark:text-slate-400">Nominate to Drive:</span>
            <select
              value={selectedDriveId}
              onChange={(e) => setSelectedDriveId(e.target.value)}
              className="bg-white dark:bg-[#11141C] text-slate-900 dark:text-white border border-slate-300 dark:border-[#262D3D] rounded-md px-2.5 py-1 text-xs"
            >
              {drives.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.opening.driveCode} — {getDisplayCompanyName(d, 'tpo', applications, '')}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#34D562]/30 bg-[#34D562]/15 dark:bg-[#34D562]/10 text-xs font-semibold text-emerald-950 dark:text-emerald-200 uppercase tracking-wider">
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">Branch &amp; CGPA</th>
                <th className="py-3 px-4">TPO Backlog Check</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4 text-right">Drive Nomination</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#1E2433]">
              {collegeRoster.map((st) => {
                const alreadyApplied = applications.some(
                  (a) => a.driveId === selectedDriveId && a.rollNo === st.rollNo
                );
                return (
                  <tr key={st.id} className="hover:bg-slate-50 dark:hover:bg-[#161B26]">
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-900 dark:text-white">{st.name}</div>
                      <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {st.rollNo} · Sem {st.semester}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-700 dark:text-slate-200">
                      {st.branch} · {st.cgpa} CGPA · {st.backlogs} Backlogs
                    </td>
                    <td className="py-3.5 px-4">
                      {onVerifyStudentBacklogs ? (
                        <button
                          type="button"
                          onClick={() => onVerifyStudentBacklogs(st.id)}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                            st.backlogVerifiedByTpo
                              ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30'
                              : 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30'
                          }`}
                        >
                          {st.backlogVerifiedByTpo ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                            </>
                          ) : (
                            <>
                              <Clock className="w-3.5 h-3.5" /> Verify Now
                            </>
                          )}
                        </button>
                      ) : (
                        <span className="text-xs text-slate-500">
                          {st.backlogVerifiedByTpo ? 'Verified' : 'Pending'}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-600 dark:text-slate-300">
                      {st.email}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-2">
                      {onBlacklistStudent && (
                        <button
                          type="button"
                          onClick={() =>
                            onBlacklistStudent(
                              st.id,
                              st.blacklisted ? '' : 'Blacklisted by TPO during verification'
                            )
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                            st.blacklisted
                              ? 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-500/20 dark:text-rose-200 dark:border-rose-500/40'
                              : 'border-rose-200 dark:border-rose-500/30 text-rose-600 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-500/10'
                          }`}
                        >
                          <Ban className="w-3 h-3" />
                          {st.blacklisted ? 'Blacklisted' : 'Blacklist'}
                        </button>
                      )}
                      {st.blacklisted ? null : alreadyApplied ? (
                        <span className="text-xs font-medium text-emerald-700 dark:text-[#34D562]">
                          Applied
                        </span>
                      ) : (
                        <button
                          onClick={() => onNominateStudentToDrive(st, selectedDriveId)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#262D3D] bg-white dark:bg-[#1A2030] hover:bg-slate-100 dark:hover:bg-[#232938] text-xs font-semibold text-slate-800 dark:text-white cursor-pointer"
                        >
                          <Send className="w-3 h-3 text-emerald-600 dark:text-[#34D562]" />
                          Apply Student
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
