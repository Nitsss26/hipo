import React, { useState } from 'react';
import { Building2, Plus, Shield, UserCheck, UserPlus, Users } from 'lucide-react';
import type { RolePermissions, TpoProfile, UserAccount } from '../types/portal';
import { CollegeLogoBadge } from './Badges';

interface AdminGovernanceViewProps {
  colleges: TpoProfile[];
  managers: UserAccount[];
  allUsers: UserAccount[];
  onCreateCollegeAndTpo: (college: TpoProfile, password: string) => void;
  onAddCollegeStaff: (user: UserAccount) => void;
  onToggleManagerCollege: (managerId: string, collegeCode: string) => void;
  onToggleUserPermission: (userId: string, key: keyof RolePermissions) => void;
  onToggleUserStatus: (userId: string) => void;
}

export const AdminGovernanceView: React.FC<AdminGovernanceViewProps> = ({
  colleges,
  managers,
  allUsers,
  onCreateCollegeAndTpo,
  onAddCollegeStaff,
  onToggleManagerCollege,
  onToggleUserPermission,
  onToggleUserStatus,
}) => {
  const [showCreate, setShowCreate] = useState(false);
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [staffName, setStaffName] = useState('');
  const [staffEmail, setStaffEmail] = useState('');
  const [staffRole, setStaffRole] = useState<'tpo' | 'om'>('tpo');
  const [staffSubRole, setStaffSubRole] = useState('Assistant TPO');
  const [staffCollege, setStaffCollege] = useState(colleges[0]?.collegeCode || 'ACROPOLIS');
  const [staffPassword, setStaffPassword] = useState('password123');
  const [collegeName, setCollegeName] = useState('');
  const [collegeCode, setCollegeCode] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [tpoName, setTpoName] = useState('');
  const [designation, setDesignation] = useState('Training & Placement Officer');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('password123');
  const [color, setColor] = useState('#059669');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collegeName.trim() || !collegeCode.trim() || !tpoName.trim() || !email.trim()) return;
    onCreateCollegeAndTpo(
      {
        collegeName: collegeName.trim(),
        collegeCode: collegeCode.trim().toUpperCase(),
        city: city.trim(),
        tpoName: tpoName.trim(),
        designation: designation.trim(),
        email: email.trim(),
        phone: phone.trim() || '+91 98000 00000',
        collegeLogoColor: color,
      },
      password
    );
    setCollegeName('');
    setCollegeCode('');
    setTpoName('');
    setEmail('');
    setPhone('');
    setShowCreate(false);
  };

  const inputCls =
    'w-full bg-white dark:bg-[#090B10] text-slate-900 dark:text-white border border-slate-300 dark:border-[#262D3D] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600';

  return (
    <div className="space-y-6">
      {/* Create College & TPO Header */}
      <div className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#232938] rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-600 dark:text-[#34D562]" />
            Colleges, TPO Accounts &amp; Manager Allotment
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
            Create partner college TPO credentials and assign 2–3 colleges under each GoG Manager.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setShowAddStaff((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111622] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-semibold cursor-pointer shadow-2xs"
          >
            <UserPlus className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Add TPO / Operation Manager to College
          </button>
          <button
            onClick={() => setShowCreate((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:hover:bg-[#28B852] text-white dark:text-[#050505] text-xs font-semibold cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4" /> Create College &amp; TPO Role
          </button>
        </div>
      </div>

      {/* Add Additional TPO / OM to Any Existing College */}
      {showAddStaff && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!staffName.trim() || !staffEmail.trim()) return;
            onAddCollegeStaff({
              id: `usr-${staffRole}-${Date.now()}`,
              name: staffName.trim(),
              email: staffEmail.trim(),
              password: staffPassword || 'password123',
              role: staffRole === 'tpo' ? 'tpo' : 'manager',
              subRole: staffRole === 'om' ? 'Operation Manager' : staffSubRole || 'TPO',
              status: 'Active',
              collegeCode: staffCollege,
              assignedColleges: [staffCollege],
              permissions: {
                canAddStudents: true,
                canRemoveStudents: staffRole === 'tpo',
                canVerifyBacklogs: true,
                canRequestUnmask: staffRole === 'tpo',
                canViewUnmaskedCompanies: false,
                canExportReports: true,
              },
            });
            setStaffName('');
            setStaffEmail('');
            setShowAddStaff(false);
          }}
          className="bg-white dark:bg-[#111622] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-xs"
        >
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            Add Multiple TPOs or OMs to an Existing College
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                College *
              </label>
              <select
                value={staffCollege}
                onChange={(e) => setStaffCollege(e.target.value)}
                className={inputCls}
              >
                {colleges.map((c) => (
                  <option key={c.collegeCode} value={c.collegeCode}>
                    {c.collegeCode} — {c.collegeName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Role Type *
              </label>
              <select
                value={staffRole}
                onChange={(e) => {
                  const val = e.target.value as 'tpo' | 'om';
                  setStaffRole(val);
                  setStaffSubRole(val === 'om' ? 'OM' : 'Assistant TPO');
                }}
                className={inputCls}
              >
                <option value="tpo">College TPO</option>
                <option value="om">Operation Manager</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Designation / Sub-role
              </label>
              <input
                value={staffSubRole}
                onChange={(e) => setStaffSubRole(e.target.value)}
                placeholder="e.g., Assistant TPO / OM"
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Full Name *
              </label>
              <input
                required
                value={staffName}
                onChange={(e) => setStaffName(e.target.value)}
                placeholder="e.g., Prof. Abhishek Verma"
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Login Email *
              </label>
              <input
                required
                type="email"
                value={staffEmail}
                onChange={(e) => setStaffEmail(e.target.value)}
                placeholder="name@college.edu.in"
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Initial Password
              </label>
              <input
                value={staffPassword}
                onChange={(e) => setStaffPassword(e.target.value)}
                className={`${inputCls} font-mono`}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddStaff(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
            >
              Create Staff Account
            </button>
          </div>
        </form>
      )}

      {/* Create College + TPO Form */}
      {showCreate && (
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-[#11141C] border border-emerald-200 dark:border-[#34D562]/40 rounded-xl p-6 space-y-4"
        >
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            New Partner College &amp; Mandatory TPO Account
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                College Name *
              </label>
              <input
                required
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                placeholder="e.g., Dayananda Sagar College of Engineering"
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                College Code *
              </label>
              <input
                required
                value={collegeCode}
                onChange={(e) => setCollegeCode(e.target.value.toUpperCase())}
                placeholder="e.g., DSCE-BLR"
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                TPO Full Name (Mandatory) *
              </label>
              <input
                required
                value={tpoName}
                onChange={(e) => setTpoName(e.target.value)}
                placeholder="e.g., Dr. Mahesh Rao"
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                TPO Login Email *
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tpo@dsce.edu.in"
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Initial Password *
              </label>
              <input
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                City
              </label>
              <input value={city} onChange={(e) => setCity(e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Phone
              </label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98..."
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Crest Color
              </label>
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-300 dark:border-[#262D3D] bg-white dark:bg-[#090B10] p-1 cursor-pointer"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-[#262D3D] text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:text-[#050505] text-white text-xs font-semibold cursor-pointer"
            >
              Create TPO Account &amp; College
            </button>
          </div>
        </form>
      )}

      {/* Manager -> College Allotment (2-3 Colleges per Manager) */}
      <div className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#232938] rounded-xl p-6 space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            Head of Institute &amp; Operation Manager Allotment
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Toggle which colleges each Head of Institute or Operation Manager oversees. They see dashboards &amp; students
            scoped to their allotted colleges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {managers.map((mgr) => {
            const allotted = mgr.assignedColleges || [];
            return (
              <div
                key={mgr.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-[#232938] bg-slate-50 dark:bg-[#0B0D13] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white text-sm">
                      {mgr.name}
                    </div>
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {mgr.subRole || 'Manager'} · {mgr.email}
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/30">
                    {allotted.length} Allotted
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {colleges.map((col) => {
                    const active = allotted.includes(col.collegeCode);
                    return (
                      <button
                        key={col.collegeCode}
                        type="button"
                        onClick={() => onToggleManagerCollege(mgr.id, col.collegeCode)}
                        className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium border cursor-pointer transition-colors ${
                          active
                            ? 'bg-emerald-600 text-white border-emerald-600 dark:bg-[#34D562] dark:text-[#050505] dark:border-[#34D562]'
                            : 'bg-white dark:bg-[#141821] text-slate-600 dark:text-slate-300 border-slate-300 dark:border-[#262D3D]'
                        }`}
                      >
                        {col.collegeCode}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Partnered Colleges & TPO Registry */}
      <div className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#232938] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-[#232938]">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-emerald-600 dark:text-[#34D562]" />
            Active TPO Directory ({colleges.length})
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#34D562]/30 bg-[#34D562]/15 dark:bg-[#34D562]/10 text-xs font-semibold text-emerald-950 dark:text-emerald-200 uppercase tracking-wider">
                <th className="py-3 px-4">College</th>
                <th className="py-3 px-4">Mandatory TPO Name</th>
                <th className="py-3 px-4">Contact</th>
                <th className="py-3 px-4">Assigned Manager</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-[#1E2433]">
              {colleges.map((col) => {
                const mgr = managers.find((m) =>
                  (m.assignedColleges || []).includes(col.collegeCode)
                );
                return (
                  <tr key={col.collegeCode} className="hover:bg-slate-50 dark:hover:bg-[#161B26]">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <CollegeLogoBadge
                          collegeCode={col.collegeCode}
                          color={col.collegeLogoColor}
                          logoUrl={col.logoUrl}
                          className="w-10 h-10"
                        />
                        <div>
                          <div className="font-bold text-slate-950 dark:text-white">
                            {col.collegeName}
                          </div>
                          <div className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400">
                            {col.collegeCode} · {col.city}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-slate-900 dark:text-white">
                        {col.tpoName}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {col.designation}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-600 dark:text-slate-300">
                      <div>{col.email}</div>
                      <div className="text-slate-400">{col.phone}</div>
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      {mgr ? (
                        <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-[#1A2030] border border-slate-200 dark:border-[#2D364C] font-medium text-slate-800 dark:text-slate-200">
                          {mgr.name} ({mgr.subRole})
                        </span>
                      ) : (
                        <span className="text-amber-600 dark:text-amber-400">Unassigned</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Admin Role & Permission Control Matrix (Multiple TPOs, OMs & Managers) */}
      <div className="bg-white dark:bg-[#111622] border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
        <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            TPO, Operation Manager &amp; Head of Institute Permissions (Grant / Revoke)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Admin controls granular capabilities and can revoke or restore access per user at any time.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#34D562]/30 bg-[#34D562]/15 dark:bg-[#34D562]/10 font-semibold text-emerald-950 dark:text-emerald-200">
                <th className="py-3 px-4">Staff Member</th>
                <th className="py-3 px-4">College / Scope</th>
                <th className="py-3 px-4">Add Students</th>
                <th className="py-3 px-4">Verify Backlogs</th>
                <th className="py-3 px-4">Remove Student</th>
                <th className="py-3 px-4">View Unmasked</th>
                <th className="py-3 px-4 text-right">Account Access</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {allUsers
                .filter((u) => u.role === 'tpo' || u.role === 'manager')
                .map((u) => {
                  const p = u.permissions || {
                    canAddStudents: true,
                    canRemoveStudents: u.role === 'tpo',
                    canVerifyBacklogs: true,
                    canViewUnmaskedCompanies: u.role === 'manager',
                    canExportReports: true,
                  };
                  const permBtn = (key: keyof RolePermissions, active: boolean) => (
                    <button
                      type="button"
                      onClick={() => onToggleUserPermission(u.id, key)}
                      className={`px-2.5 py-1 rounded-full font-semibold border cursor-pointer ${
                        active
                          ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {active ? 'Allowed' : 'Revoked'}
                    </button>
                  );
                  return (
                    <tr key={u.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-900 dark:text-white">{u.name}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {u.role.toUpperCase()} {u.subRole ? `· ${u.subRole}` : ''} · {u.email}
                        </div>
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-700 dark:text-slate-300">
                        {(u.assignedColleges && u.assignedColleges.join(', ')) || u.collegeCode || 'All'}
                      </td>
                      <td className="py-3 px-4">{permBtn('canAddStudents', p.canAddStudents)}</td>
                      <td className="py-3 px-4">{permBtn('canVerifyBacklogs', p.canVerifyBacklogs)}</td>
                      <td className="py-3 px-4">{permBtn('canRemoveStudents', p.canRemoveStudents)}</td>
                      <td className="py-3 px-4">
                        {permBtn('canViewUnmaskedCompanies', p.canViewUnmaskedCompanies)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onToggleUserStatus(u.id)}
                          className={`px-3 py-1 rounded-lg font-semibold border cursor-pointer ${
                            u.status === 'Active'
                              ? 'border-rose-200 dark:border-rose-500/35 text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-500/10'
                              : 'border-emerald-200 dark:border-emerald-500/35 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-500/10'
                          }`}
                        >
                          {u.status === 'Active' ? 'Revoke Access' : 'Restore Access'}
                        </button>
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
