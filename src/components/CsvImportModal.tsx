import React, { useState } from 'react';
import { Upload, X } from 'lucide-react';
import type { CompanyDrive, StudentApplication } from '../types/portal';

interface CsvImportModalProps {
  drives: CompanyDrive[];
  defaultCollegeName: string;
  existingApplications: StudentApplication[];
  onClose: () => void;
  onImport: (apps: StudentApplication[]) => void;
}

const SAMPLE_CSV = `Name,RollNo,Branch,CGPA,Backlogs,Email,Phone
Meera Krishnan,1RV22CS091,CSE,8.85,0,meera.k@rvitm.edu.in,+91 98450 11223
Varun Deshpande,1RV22IS044,ISE,8.12,0,varun.d@rvitm.edu.in,+91 98450 44556`;

export const CsvImportModal: React.FC<CsvImportModalProps> = ({
  drives,
  defaultCollegeName,
  existingApplications,
  onClose,
  onImport,
}) => {
  const [driveId, setDriveId] = useState(drives[0]?.id || '');
  const [csvText, setCsvText] = useState(SAMPLE_CSV);
  const [error, setError] = useState('');

  const handleImport = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = csvText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length < 2) {
      setError('Include a header row and at least one student row.');
      return;
    }

    const newApps: StudentApplication[] = [];
    for (let i = 1; i < lines.length; i += 1) {
      const cols = lines[i].split(',').map((c) => c.trim());
      if (cols.length < 6) continue;
      const [studentName, rollNo, branch, cgpaStr, backlogsStr, email, phone] = cols;
      const duplicate =
        existingApplications.some(
          (a) => a.driveId === driveId && a.rollNo.toLowerCase() === rollNo.toLowerCase()
        ) || newApps.some((a) => a.rollNo.toLowerCase() === rollNo.toLowerCase());
      if (duplicate) continue;

      newApps.push({
        id: `app-csv-${Date.now()}-${i}`,
        driveId,
        studentId: `STU-${rollNo}`,
        studentName,
        rollNo: rollNo.toUpperCase(),
        collegeName: defaultCollegeName,
        branch: branch || 'CSE',
        cgpa: Number(cgpaStr) || 7.5,
        backlogs: Number(backlogsStr) || 0,
        graduationYear: 2026,
        email,
        phone: phone || '+91 90000 00000',
        skills: ['Core CS', 'DSA'],
        status: 'Registered',
        appliedBy: 'TPO',
        registeredAt: new Date().toISOString(),
      });
    }

    if (newApps.length === 0) {
      setError('No new valid/non-duplicate student rows found.');
      return;
    }

    onImport(newApps);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/80 backdrop-blur-xs p-4">
      <div className="bg-white dark:bg-[#0B0D10] w-full max-w-xl rounded-xl border border-slate-200 dark:border-[#1E222A] shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-[#1E222A] flex items-center justify-between bg-slate-50 dark:bg-[#08090C]">
          <div className="flex items-center gap-2.5">
            <Upload className="w-5 h-5 text-emerald-600 dark:text-[#34D562]" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              College-Wise CSV Student Bulk Upload
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-[#141820] hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleImport} className="p-6 space-y-4 text-sm">
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/35 text-rose-700 dark:text-rose-300 text-xs">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Target Placement Drive
            </label>
            <select
              value={driveId}
              onChange={(e) => setDriveId(e.target.value)}
              className="w-full bg-white dark:bg-[#050505] text-slate-900 dark:text-white border border-slate-300 dark:border-[#1E222A] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-[#34D562]"
            >
              {drives.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.opening.driveCode} — {d.opening.roleTitle}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              CSV Data (Name, RollNo, Branch, CGPA, Backlogs, Email, Phone)
            </label>
            <textarea
              rows={6}
              value={csvText}
              onChange={(e) => {
                setError('');
                setCsvText(e.target.value);
              }}
              className="w-full bg-slate-50 dark:bg-[#050505] text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-[#1E222A] rounded-lg p-3 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-[#34D562]"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-[#1E222A] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#141820] text-xs font-medium cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:hover:bg-[#28B852] text-white dark:text-[#050505] text-xs font-semibold cursor-pointer"
            >
              Validate &amp; Import Students
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
