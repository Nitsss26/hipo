import React, { useState } from 'react';
import { KeyRound, LogIn, Shield, X } from 'lucide-react';
import type { UserAccount } from '../types/portal';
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

export const UserManagementView: React.FC<{
  users: UserAccount[];
  onToggleStatus: (userId: string) => void;
}> = ({ users, onToggleStatus }) => (
  <section className="bg-white dark:bg-[#111622] border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-xs overflow-hidden">
    <div className="p-5 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
          <Shield className="w-5 h-5 text-emerald-600 dark:text-amber-400" /> User &amp; Role Management
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Admin-only control over portal accounts, roles, and active/suspended status.
        </p>
      </div>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="border-b border-[#34D562]/30 bg-[#34D562]/15 dark:bg-[#34D562]/10 text-xs font-semibold text-emerald-950 dark:text-emerald-200 uppercase tracking-wider">
            <th className="py-3.5 px-5">User</th>
            <th className="py-3.5 px-5">Email</th>
            <th className="py-3.5 px-5">Role</th>
            <th className="py-3.5 px-5">Status</th>
            <th className="py-3.5 px-5 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
          {users.map((u) => (
            <tr key={u.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors">
              <td className="py-3.5 px-5 font-medium text-slate-900 dark:text-white">{u.name}</td>
              <td className="py-3.5 px-5 font-mono text-xs text-slate-600 dark:text-slate-300">{u.email}</td>
              <td className="py-3.5 px-5">
                <RoleBadgePill role={u.role} subRole={u.subRole} />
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
                <button
                  onClick={() => onToggleStatus(u.id)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {u.status === 'Active' ? 'Suspend' : 'Activate'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);
