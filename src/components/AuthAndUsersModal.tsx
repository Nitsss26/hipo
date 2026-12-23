import React, { useState } from 'react';
import { Check, KeyRound, Lock, LogIn, Plus, Shield, SlidersHorizontal, UserPlus, X } from 'lucide-react';
import type { Role, RolePermissions, TpoProfile, UserAccount } from '../types/portal';
import { GogLogo, RoleBadgePill } from './Badges';

interface LoginModalProps {
  users: UserAccount[];
  currentUser: UserAccount | null;
  onLogin: (user: UserAccount) => void;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  users,
  currentUser,
  onLogin,
  onClose,
}) => {
  const [email, setEmail] = useState(currentUser?.email || 'admin@gog.edu');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!found) {
      setError('Invalid email or password. Use one of the seeded demo accounts below.');
      return;
    }
    if (found.status !== 'Active') {
      setError(`Account is ${found.status}. Contact Geeks of Gurukul Admin.`);
      return;
    }
    onLogin(found);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 dark:bg-black/75 backdrop-blur-xs p-4">
      <div className="animate-modal-in bg-white dark:bg-[#111622] w-full max-w-lg rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-[#0D111A]">
          <div className="flex items-center gap-3">
            <GogLogo className="h-7 w-auto" />
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                HIPO Portal · Switch Account
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Role-Based Access Control Authentication
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/35 text-rose-700 dark:text-rose-300 text-xs">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setError('');
                setEmail(e.target.value);
              }}
              className="w-full bg-slate-50/70 dark:bg-[#0B0F17] text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => {
                setError('');
                setPassword(e.target.value);
              }}
              className="w-full bg-slate-50/70 dark:bg-[#0B0F17] text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-semibold shadow-sm shadow-emerald-600/20 cursor-pointer"
          >
            <LogIn className="w-4 h-4" /> Sign In to Role Workspace
          </button>

          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2.5 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              Quick Demo Credentials (password:{' '}
              <span className="font-mono text-slate-800 dark:text-slate-200">password123</span>)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
              {users.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => {
                    onLogin(u);
                    onClose();
                  }}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D111A] hover:bg-emerald-50/60 dark:hover:bg-slate-800/70 hover:border-emerald-300 dark:hover:border-slate-700 text-left cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                      {u.name}
                    </span>
                    <RoleBadgePill role={u.role} subRole={u.subRole} compact />
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {u.email}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

type HierarchyPreset =
  | 'head_of_institute'
  | 'operation_manager'
  | 'tpo'
  | 'admin'
  | 'company'
  | 'student';

const HIERARCHY_PRESETS: Record<
  HierarchyPreset,
  {
    label: string;
    tier: string;
    role: Role;
    subRole: string;
    defaultPermissions: RolePermissions;
  }
> = {
  head_of_institute: {
    label: 'Head of Institute',
    tier: 'Tier 2 · Multi-College Lead',
    role: 'manager',
    subRole: 'Head of Institute',
    defaultPermissions: {
      canAddStudents: true,
      canRemoveStudents: true,
      canVerifyBacklogs: true,
      canRequestUnmask: true,
      canViewUnmaskedCompanies: true,
      canExportReports: true,
    },
  },
  operation_manager: {
    label: 'Operation Manager (OM)',
    tier: 'Tier 3 · Reports to Head of Institute',
    role: 'manager',
    subRole: 'Operation Manager',
    defaultPermissions: {
      canAddStudents: true,
      canRemoveStudents: false,
      canVerifyBacklogs: true,
      canRequestUnmask: false,
      canViewUnmaskedCompanies: false,
      canExportReports: true,
    },
  },
  tpo: {
    label: 'TPO (College Placement Officer)',
    tier: 'Tier 4 · College Cell',
    role: 'tpo',
    subRole: 'Lead TPO',
    defaultPermissions: {
      canAddStudents: true,
      canRemoveStudents: true,
      canVerifyBacklogs: true,
      canRequestUnmask: true,
      canViewUnmaskedCompanies: false,
      canExportReports: true,
    },
  },
  admin: {
    label: 'Admin (Placement Head / Founder)',
    tier: 'Tier 1 · Full Authority',
    role: 'admin',
    subRole: 'Placement Head',
    defaultPermissions: {
      canAddStudents: true,
      canRemoveStudents: true,
      canVerifyBacklogs: true,
      canRequestUnmask: true,
      canViewUnmaskedCompanies: true,
      canExportReports: true,
    },
  },
  company: {
    label: 'Company HR / Recruiter',
    tier: 'Employer Partner',
    role: 'company',
    subRole: 'Company HR',
    defaultPermissions: {
      canAddStudents: false,
      canRemoveStudents: false,
      canVerifyBacklogs: false,
      canRequestUnmask: false,
      canViewUnmaskedCompanies: true,
      canExportReports: false,
    },
  },
  student: {
    label: 'Student',
    tier: 'Candidate',
    role: 'student',
    subRole: 'Candidate',
    defaultPermissions: {
      canAddStudents: false,
      canRemoveStudents: false,
      canVerifyBacklogs: false,
      canRequestUnmask: false,
      canViewUnmaskedCompanies: false,
      canExportReports: false,
    },
  },
};

const PERMISSION_LABELS: { key: keyof RolePermissions; label: string; note?: string }[] = [
  { key: 'canAddStudents', label: 'Add / Bulk Upload Students' },
  { key: 'canRemoveStudents', label: 'Remove / Blacklist Students' },
  { key: 'canVerifyBacklogs', label: 'Verify Academic Backlogs' },
  {
    key: 'canRequestUnmask',
    label: 'Raise Company Unmask Request',
    note: 'Allowed only for Head of Institute & TPOs',
  },
  { key: 'canViewUnmaskedCompanies', label: 'View Unmasked Companies' },
  { key: 'canExportReports', label: 'Export College & Drive Reports' },
];

function getHierarchyTierBadge(u: UserAccount): { label: string; cls: string } {
  if (u.role === 'admin') {
    return {
      label: 'Tier 1 · Admin',
      cls: 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30',
    };
  }
  if (u.role === 'manager' && u.subRole !== 'Operation Manager' && u.subRole !== 'OM') {
    return {
      label: 'Tier 2 · Head of Institute',
      cls: 'bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-500/30',
    };
  }
  if (u.role === 'manager') {
    return {
      label: 'Tier 3 · Operation Manager',
      cls: 'bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30',
    };
  }
  if (u.role === 'tpo') {
    return {
      label: 'Tier 4 · College TPO',
      cls: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30',
    };
  }
  return {
    label: u.role === 'company' ? 'Employer' : 'Student',
    cls: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700',
  };
}

export const UserManagementView: React.FC<{
  users: UserAccount[];
  colleges?: TpoProfile[];
  onToggleStatus: (userId: string) => void;
  onCreateUser?: (newUser: Omit<UserAccount, 'id'>) => Promise<{ ok: boolean; error?: string }>;
  onUpdateUserPermissions?: (
    userId: string,
    updates: { permissions: RolePermissions; assignedColleges?: string[]; collegeCode?: string }
  ) => Promise<void>;
}> = ({ users, colleges = [], onToggleStatus, onCreateUser, onUpdateUserPermissions }) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingUser, setEditingUser] = useState<UserAccount | null>(null);

  const [preset, setPreset] = useState<HierarchyPreset>('head_of_institute');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password123');
  const [subRole, setSubRole] = useState(HIERARCHY_PRESETS.head_of_institute.subRole);
  const [assignedColleges, setAssignedColleges] = useState<string[]>(
    colleges[0]?.collegeCode ? [colleges[0].collegeCode] : ['ACROPOLIS']
  );
  const [permissions, setPermissions] = useState<RolePermissions>(
    HIERARCHY_PRESETS.head_of_institute.defaultPermissions
  );
  const [createError, setCreateError] = useState('');
  const [saving, setSaving] = useState(false);

  const [editPermissions, setEditPermissions] = useState<RolePermissions>(
    HIERARCHY_PRESETS.tpo.defaultPermissions
  );
  const [editColleges, setEditColleges] = useState<string[]>([]);

  const handlePresetChange = (next: HierarchyPreset) => {
    setPreset(next);
    const cfg = HIERARCHY_PRESETS[next];
    setSubRole(cfg.subRole);
    setPermissions({ ...cfg.defaultPermissions });
  };

  const toggleCollege = (code: string, list: string[], setter: (v: string[]) => void) => {
    if (list.includes(code)) {
      setter(list.filter((c) => c !== code));
    } else {
      setter([...list, code]);
    }
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onCreateUser) return;
    if (!name.trim() || !email.trim()) {
      setCreateError('Full name and email are required.');
      return;
    }
    setSaving(true);
    setCreateError('');
    const cfg = HIERARCHY_PRESETS[preset];
    const isOM = preset === 'operation_manager';
    const res = await onCreateUser({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password.trim() || 'password123',
      role: cfg.role,
      subRole: subRole.trim() || cfg.subRole,
      status: 'Active',
      collegeCode: assignedColleges[0],
      assignedColleges:
        cfg.role === 'admin' || cfg.role === 'company' ? undefined : assignedColleges,
      permissions: {
        ...permissions,
        canRequestUnmask: isOM ? false : permissions.canRequestUnmask,
      },
    });
    setSaving(false);
    if (!res.ok) {
      setCreateError(res.error || 'Failed to create user.');
      return;
    }
    setName('');
    setEmail('');
    setPassword('password123');
    setShowCreateModal(false);
  };

  const openEditModal = (u: UserAccount) => {
    setEditingUser(u);
    setEditPermissions({
      canAddStudents: u.permissions?.canAddStudents ?? false,
      canRemoveStudents: u.permissions?.canRemoveStudents ?? false,
      canVerifyBacklogs: u.permissions?.canVerifyBacklogs ?? false,
      canRequestUnmask:
        u.role === 'manager' && (u.subRole === 'Operation Manager' || u.subRole === 'OM')
          ? false
          : u.permissions?.canRequestUnmask ?? (u.role === 'tpo' || u.role === 'manager' || u.role === 'admin'),
      canViewUnmaskedCompanies: u.permissions?.canViewUnmaskedCompanies ?? false,
      canExportReports: u.permissions?.canExportReports ?? false,
    });
    setEditColleges(u.assignedColleges || (u.collegeCode ? [u.collegeCode] : []));
  };

  const handleSavePermissions = async () => {
    if (!editingUser || !onUpdateUserPermissions) return;
    setSaving(true);
    const isOM =
      editingUser.role === 'manager' &&
      (editingUser.subRole === 'Operation Manager' || editingUser.subRole === 'OM');
    await onUpdateUserPermissions(editingUser.id, {
      permissions: {
        ...editPermissions,
        canRequestUnmask: isOM ? false : editPermissions.canRequestUnmask,
      },
      assignedColleges: editColleges,
      collegeCode: editColleges[0] || editingUser.collegeCode,
    });
    setSaving(false);
    setEditingUser(null);
  };

  return (
    <div className="space-y-4">
      {/* Hierarchy Banner */}
      <div className="bg-white dark:bg-[#111622] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-slate-700 dark:text-slate-200 mr-1">
            Institutional Hierarchy:
          </span>
          <span className="px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30 font-semibold">
            1. Admin
          </span>
          <span className="text-slate-400">→</span>
          <span className="px-2.5 py-1 rounded-full bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-500/30 font-semibold">
            2. Head of Institute
          </span>
          <span className="text-slate-400">→</span>
          <span className="px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30 font-semibold">
            3. Operation Manager (No Unmask Req)
          </span>
          <span className="text-slate-400">→</span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 font-semibold">
            4. College TPO
          </span>
        </div>
        {onCreateUser && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:text-[#050505] text-white text-xs font-semibold shadow-xs cursor-pointer"
          >
            <UserPlus className="w-4 h-4" /> Create User &amp; Assign Role
          </button>
        )}
      </div>

      <section className="bg-white dark:bg-[#111622] border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-600 dark:text-amber-400" /> User, Hierarchy &amp; Permission Control
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Admin-only control to create Head of Institute, Operation Manager, and TPO accounts, assign colleges, and configure permissions.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {users.length} total accounts
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#34D562]/30 bg-[#34D562]/15 dark:bg-[#34D562]/10 text-xs font-semibold text-emerald-950 dark:text-emerald-200 uppercase tracking-wider">
                <th className="py-3.5 px-5">User</th>
                <th className="py-3.5 px-5">Role &amp; Hierarchy</th>
                <th className="py-3.5 px-5">Colleges</th>
                <th className="py-3.5 px-5">Permissions</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {users.map((u) => {
                const tier = getHierarchyTierBadge(u);
                const collegeList = u.assignedColleges?.length
                  ? u.assignedColleges
                  : u.collegeCode
                  ? [u.collegeCode]
                  : [];
                const activePerms = PERMISSION_LABELS.filter((p) => u.permissions?.[p.key]).length;
                return (
                  <tr key={u.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="font-semibold text-slate-900 dark:text-white">{u.name}</div>
                      <div className="font-mono text-xs text-slate-500 dark:text-slate-400">{u.email}</div>
                    </td>
                    <td className="py-3.5 px-5">
                      <div className="flex flex-col items-start gap-1">
                        <RoleBadgePill role={u.role} subRole={u.subRole} />
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${tier.cls}`}>
                          {tier.label}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-5">
                      {collegeList.length > 0 ? (
                        <div className="flex flex-wrap gap-1 max-w-[180px]">
                          {collegeList.map((c) => (
                            <span
                              key={c}
                              className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-[11px]"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">
                          {u.role === 'admin' ? 'All Colleges' : '—'}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                          {activePerms}/6 enabled
                        </span>
                        {u.permissions?.canRequestUnmask && (
                          <span className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30 text-[10px] font-semibold">
                            Unmask Req
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                          u.status === 'Active'
                            ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30'
                            : 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            u.status === 'Active' ? 'bg-emerald-600 dark:bg-emerald-400' : 'bg-rose-500'
                          }`}
                        />
                        {u.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <div className="inline-flex items-center gap-2">
                        {onUpdateUserPermissions && (
                          <button
                            onClick={() => openEditModal(u)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                          >
                            <SlidersHorizontal className="w-3.5 h-3.5" /> Permissions
                          </button>
                        )}
                        <button
                          onClick={() => onToggleStatus(u.id)}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          {u.status === 'Active' ? 'Suspend' : 'Activate'}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Create User Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/75 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-[#111622] w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-[#0D111A]">
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <Plus className="w-4 h-4 text-emerald-600" /> Create Institutional / Portal User
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Assign role hierarchy tier, allotted colleges, and granular permissions.
                </p>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateSubmit} className="p-6 space-y-4 overflow-y-auto text-xs">
              {createError && (
                <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300">
                  {createError}
                </div>
              )}
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Role &amp; Hierarchy Tier *
                  </label>
                  <select
                    value={preset}
                    onChange={(e) => handlePresetChange(e.target.value as HierarchyPreset)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B0F17] text-slate-900 dark:text-white"
                  >
                    {Object.entries(HIERARCHY_PRESETS).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v.label} ({v.tier})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Designation / Sub-Role
                  </label>
                  <input
                    value={subRole}
                    onChange={(e) => setSubRole(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B0F17] text-slate-900 dark:text-white"
                    placeholder="e.g. Head of Institute, Operation Manager, Lead TPO"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B0F17] text-slate-900 dark:text-white"
                    placeholder="e.g. Dr. Kavita Sharma"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Official Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B0F17] text-slate-900 dark:text-white"
                    placeholder="name@gog.edu or tpo@college.edu.in"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Initial Password
                  </label>
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B0F17] text-slate-900 dark:text-white font-mono"
                  />
                </div>
              </div>

              {preset !== 'admin' && preset !== 'company' && colleges.length > 0 && (
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Assigned College(s)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {colleges.map((c) => {
                      const active = assignedColleges.includes(c.collegeCode);
                      return (
                        <button
                          key={c.collegeCode}
                          type="button"
                          onClick={() => toggleCollege(c.collegeCode, assignedColleges, setAssignedColleges)}
                          className={`px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer flex items-center gap-1 ${
                            active
                              ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-400 text-emerald-800 dark:text-emerald-300 font-semibold'
                              : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {active && <Check className="w-3 h-3" />}
                          {c.collegeCode}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Granular Permissions
                </label>
                <div className="grid sm:grid-cols-2 gap-2">
                  {PERMISSION_LABELS.map((perm) => {
                    const lockedByHierarchy =
                      preset === 'operation_manager' && perm.key === 'canRequestUnmask';
                    return (
                      <label
                        key={perm.key}
                        className={`flex items-start gap-2.5 p-2.5 rounded-lg border ${
                          lockedByHierarchy
                            ? 'bg-slate-100/80 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 opacity-65 cursor-not-allowed'
                            : 'bg-slate-50/70 dark:bg-[#0D111A] border-slate-200 dark:border-slate-800 cursor-pointer'
                        }`}
                      >
                        <input
                          type="checkbox"
                          disabled={lockedByHierarchy}
                          checked={lockedByHierarchy ? false : permissions[perm.key]}
                          onChange={(e) =>
                            setPermissions((prev) => ({ ...prev, [perm.key]: e.target.checked }))
                          }
                          className="mt-0.5 accent-emerald-600"
                        />
                        <div>
                          <div className="font-medium text-slate-800 dark:text-slate-200 flex items-center gap-1">
                            {perm.label}
                            {lockedByHierarchy && <Lock className="w-3 h-3 text-amber-600" />}
                          </div>
                          {perm.note && (
                            <div className="text-[10px] text-slate-500 dark:text-slate-400">{perm.note}</div>
                          )}
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:text-[#050505] text-white font-semibold disabled:opacity-50 cursor-pointer"
                >
                  {saving ? 'Creating...' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Permissions Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/75 backdrop-blur-xs p-4">
          <div className="bg-white dark:bg-[#111622] w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-[#0D111A]">
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  Edit Permissions · {editingUser.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {editingUser.email} · {editingUser.subRole || editingUser.role}
                </p>
              </div>
              <button
                onClick={() => setEditingUser(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-xs">
              {editingUser.role !== 'admin' && editingUser.role !== 'company' && colleges.length > 0 && (
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Assigned College(s)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {colleges.map((c) => {
                      const active = editColleges.includes(c.collegeCode);
                      return (
                        <button
                          key={c.collegeCode}
                          type="button"
                          onClick={() => toggleCollege(c.collegeCode, editColleges, setEditColleges)}
                          className={`px-2.5 py-1 rounded-lg border font-mono text-[11px] cursor-pointer flex items-center gap-1 ${
                            active
                              ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-400 text-emerald-800 dark:text-emerald-300 font-semibold'
                              : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {active && <Check className="w-3 h-3" />}
                          {c.collegeCode}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-2">
                {PERMISSION_LABELS.map((perm) => {
                  const isOM =
                    editingUser.role === 'manager' &&
                    (editingUser.subRole === 'Operation Manager' || editingUser.subRole === 'OM');
                  const lockedByHierarchy = isOM && perm.key === 'canRequestUnmask';
                  return (
                    <label
                      key={perm.key}
                      className={`flex items-start gap-2.5 p-2.5 rounded-lg border ${
                        lockedByHierarchy
                          ? 'bg-slate-100/80 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 opacity-65 cursor-not-allowed'
                          : 'bg-slate-50/70 dark:bg-[#0D111A] border-slate-200 dark:border-slate-800 cursor-pointer'
                      }`}
                    >
                      <input
                        type="checkbox"
                        disabled={lockedByHierarchy}
                        checked={lockedByHierarchy ? false : editPermissions[perm.key]}
                        onChange={(e) =>
                          setEditPermissions((prev) => ({ ...prev, [perm.key]: e.target.checked }))
                        }
                        className="mt-0.5 accent-emerald-600"
                      />
                      <div>
                        <div className="font-medium text-slate-800 dark:text-slate-200 flex items-center gap-1">
                          {perm.label}
                          {lockedByHierarchy && <Lock className="w-3 h-3 text-amber-600" />}
                        </div>
                        {perm.note && (
                          <div className="text-[10px] text-slate-500 dark:text-slate-400">{perm.note}</div>
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSavePermissions}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:text-[#050505] text-white font-semibold disabled:opacity-50 cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Save Permissions'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
