import React, { useState } from 'react';
import { GraduationCap, Mail, Phone, UserPlus, X } from 'lucide-react';
import type { CompanyDrive, StudentApplication } from '../types/portal';
import { ApplicationStatusPill } from './Badges';
import { StudentRoadmapStepper } from './StudentRoadmap';

interface EnrollStudentModalProps {
  drives: CompanyDrive[];
  defaultCollegeName: string;
  onClose: () => void;
  onEnroll: (app: StudentApplication) => void;
}

export const EnrollStudentModal: React.FC<EnrollStudentModalProps> = ({
  drives,
  defaultCollegeName,
  onClose,
  onEnroll,
}) => {
  const [driveId, setDriveId] = useState(drives[0]?.id || '');
  const [studentName, setStudentName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [collegeName, setCollegeName] = useState(defaultCollegeName);
  const [branch, setBranch] = useState('CSE');
  const [cgpa, setCgpa] = useState(8.2);
  const [backlogs, setBacklogs] = useState(0);
  const [graduationYear, setGraduationYear] = useState(2026);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [skillsText, setSkillsText] = useState('DSA, Java, SQL, React');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !rollNo.trim() || !driveId) return;
    const newApp: StudentApplication = {
      id: `app-${Date.now()}`,
      driveId,
      studentId: `STU-${Date.now().toString().slice(-6)}`,
      studentName: studentName.trim(),
      rollNo: rollNo.trim().toUpperCase(),
      collegeName: collegeName.trim(),
      branch,
      cgpa,
      backlogs,
      graduationYear,
      email: email.trim(),
      phone: phone.trim(),
      skills: skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      status: 'Registered',
      registeredAt: new Date().toISOString(),
    };
    onEnroll(newApp);
    onClose();
  };

  const inputCls =
    'w-full bg-white dark:bg-[#050505] text-slate-900 dark:text-white border border-slate-300 dark:border-[#2A2A2A] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-[#34D562]';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/75 backdrop-blur-xs p-4">
      <div className="bg-white dark:bg-[#0A0A0A] w-full max-w-xl rounded-xl border border-slate-200 dark:border-[#222222] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-[#222222] flex items-center justify-between bg-slate-50 dark:bg-[#050505]">
          <div className="flex items-center gap-2.5">
            <UserPlus className="w-5 h-5 text-emerald-600 dark:text-[#34D562]" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Enroll Student into Placement Drive
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-[#1A1A1A] hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4 text-sm">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Target Placement Drive *
            </label>
            <select
              value={driveId}
              onChange={(e) => setDriveId(e.target.value)}
              className={inputCls}
            >
              {drives.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.opening.driveCode} — {d.opening.roleTitle} (Min CGPA {d.opening.minCgpa})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Student Full Name *
              </label>
              <input
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g., Rohan Sharma"
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Roll / Enrollment No. *
              </label>
              <input
                required
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
                placeholder="e.g., 1RV22CS108"
                className={`${inputCls} font-mono`}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                College Name *
              </label>
              <input
                required
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Branch</label>
              <select value={branch} onChange={(e) => setBranch(e.target.value)} className={inputCls}>
                <option>CSE</option>
                <option>ISE</option>
                <option>ECE</option>
                <option>EEE</option>
                <option>AI/ML</option>
                <option>MECH</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">CGPA</label>
              <input
                type="number"
                step="0.01"
                max={10}
                value={cgpa}
                onChange={(e) => setCgpa(Number(e.target.value))}
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Active Backlogs
              </label>
              <input
                type="number"
                min={0}
                value={backlogs}
                onChange={(e) => setBacklogs(Number(e.target.value))}
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Graduation Year
              </label>
              <input
                type="number"
                value={graduationYear}
                onChange={(e) => setGraduationYear(Number(e.target.value))}
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Email *</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@college.edu.in"
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Phone *</label>
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98..."
                className={`${inputCls} font-mono`}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Skills (comma-separated)
              </label>
              <input
                value={skillsText}
                onChange={(e) => setSkillsText(e.target.value)}
                className={inputCls}
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-[#222222] flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-[#333333] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#1A1A1A] font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:hover:bg-[#28a74b] text-white dark:text-[#030303] font-bold cursor-pointer"
            >
              Enroll Student
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const StudentDetailModal: React.FC<{
  application: StudentApplication;
  companyName: string;
  driveCode: string;
  onClose: () => void;
}> = ({ application, companyName, driveCode, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/75 backdrop-blur-xs p-4">
    <div className="bg-white dark:bg-[#0A0A0A] w-full max-w-lg rounded-xl border border-slate-200 dark:border-[#222222] shadow-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 dark:border-[#1E2430] flex items-center justify-between bg-slate-50 dark:bg-[#0B0E14]">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">{application.studentName}</h2>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400">{application.rollNo}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-[#1A1A1A] hover:text-slate-900 dark:hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-6 space-y-5 text-sm">
        <div className="flex items-center justify-between p-3.5 rounded-lg bg-slate-50 dark:bg-[#0F1115] border border-slate-200 dark:border-[#222222]">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Applied Drive</div>
            <div className="font-semibold text-slate-900 dark:text-white mt-0.5">
              {companyName} ({driveCode})
            </div>
          </div>
          <ApplicationStatusPill status={application.status} />
        </div>

        <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#08090C] border border-slate-200 dark:border-[#1E222A]">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">Candidate Process Roadmap</div>
          <StudentRoadmapStepper status={application.status} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">College</div>
            <div className="font-medium text-slate-900 dark:text-white mt-0.5">{application.collegeName}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Branch &amp; Batch</div>
            <div className="font-mono text-slate-900 dark:text-white mt-0.5">
              {application.branch} · {application.graduationYear}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">CGPA &amp; Backlogs</div>
            <div className="font-mono text-emerald-700 dark:text-[#34D562] font-semibold mt-0.5">
              {application.cgpa} CGPA · {application.backlogs} Backlogs
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Screening Score</div>
            <div className="font-mono text-slate-900 dark:text-white font-semibold mt-0.5">
              {application.screeningScore !== undefined ? `${application.screeningScore}%` : 'Not attempted'}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Mail className="w-3.5 h-3.5" /> Email
            </div>
            <div className="font-mono text-xs text-slate-700 dark:text-slate-200 mt-0.5 break-all">
              {application.email}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Phone className="w-3.5 h-3.5" /> Phone
            </div>
            <div className="font-mono text-xs text-slate-700 dark:text-slate-200 mt-0.5">{application.phone}</div>
          </div>
        </div>

        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-2">Verified Skills</div>
          <div className="flex flex-wrap gap-1.5">
            {application.skills.map((s) => (
              <span
                key={s}
                className="px-2.5 py-1 rounded bg-slate-100 dark:bg-[#141414] border border-slate-200 dark:border-[#2A2A2A] text-xs font-mono text-slate-700 dark:text-slate-200"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {application.removedByTpo && (
          <div className="p-3.5 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/35 text-xs text-rose-700 dark:text-rose-200">
            <div className="font-bold">
              Removed by TPO: {application.removedByTpo.tpoName}
            </div>
            <div className="mt-1">Reason: {application.removedByTpo.reason}</div>
          </div>
        )}
      </div>
    </div>
  </div>
);
