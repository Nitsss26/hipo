import React, { useState } from 'react';
import { Building, Check, X } from 'lucide-react';
import type { TpoProfile } from '../types/portal';
import { CollegeLogoBadge, GogLogo } from './Badges';

interface TpoProfileModalProps {
  profile: TpoProfile;
  onSave: (updated: TpoProfile) => void;
  onClose: () => void;
}

const LOGO_COLORS = ['#34D562', '#3B82F6', '#F59E0B', '#A855F7', '#F43F5E', '#14B8A6'];

export const TpoProfileModal: React.FC<TpoProfileModalProps> = ({
  profile,
  onSave,
  onClose,
}) => {
  const [form, setForm] = useState<TpoProfile>(profile);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.tpoName.trim()) {
      setError('TPO Name is mandatory for campus accountability and co-branded reports.');
      return;
    }
    if (!form.collegeName.trim()) {
      setError('College Name is required.');
      return;
    }
    onSave({ ...form, tpoName: form.tpoName.trim(), collegeName: form.collegeName.trim() });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/75 backdrop-blur-xs p-4">
      <div className="bg-white dark:bg-[#0A0A0A] w-full max-w-lg rounded-xl border border-slate-200 dark:border-[#222222] shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-[#222222] flex items-center justify-between bg-slate-50 dark:bg-[#050505]">
          <div className="flex items-center gap-2.5">
            <Building className="w-5 h-5 text-emerald-600 dark:text-[#34D562]" />
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              TPO &amp; College Co-Branding Profile
            </h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-[#1A1A1A] hover:text-slate-900 dark:hover:text-white cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm">
          {/* Co-branding live preview */}
          <div className="p-4 rounded-xl border border-slate-200 dark:border-[#222222] bg-slate-50 dark:bg-[#0F1115] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <GogLogo className="h-8 w-auto" />
              <span className="text-slate-400 dark:text-slate-500 font-bold">×</span>
              <CollegeLogoBadge
                collegeCode={form.collegeCode || 'CLG'}
                color={form.collegeLogoColor}
                className="w-9 h-9"
              />
              <div className="min-w-0">
                <div className="font-bold text-slate-900 dark:text-white text-sm truncate">
                  {form.collegeName || 'Your College Name'}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  TPO: <span className="font-semibold text-emerald-700 dark:text-[#34D562]">{form.tpoName || 'Required'}</span>
                </div>
              </div>
            </div>
            <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-50 dark:bg-[#34D562]/15 text-emerald-700 dark:text-[#34D562] border border-emerald-200 dark:border-[#34D562]/35 shrink-0">
              Co-Branded
            </span>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/35 text-rose-700 dark:text-rose-300 text-xs font-medium">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                TPO Full Name <span className="text-rose-600 dark:text-rose-400">* (Mandatory)</span>
              </label>
              <input
                required
                value={form.tpoName}
                onChange={(e) => {
                  setError('');
                  setForm({ ...form, tpoName: e.target.value });
                }}
                placeholder="e.g., Dr. Arvind Kulkarni"
                className="w-full bg-white dark:bg-[#050505] text-slate-900 dark:text-white border border-slate-300 dark:border-[#2A2A2A] rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-[#34D562]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                College / University Name *
              </label>
              <input
                required
                value={form.collegeName}
                onChange={(e) => setForm({ ...form, collegeName: e.target.value })}
                className="w-full bg-white dark:bg-[#050505] text-slate-900 dark:text-white border border-slate-300 dark:border-[#2A2A2A] rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-[#34D562]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                College Crest Code
              </label>
              <input
                maxLength={8}
                value={form.collegeCode}
                onChange={(e) => setForm({ ...form, collegeCode: e.target.value.toUpperCase() })}
                className="w-full font-mono bg-white dark:bg-[#050505] text-slate-900 dark:text-white border border-slate-300 dark:border-[#2A2A2A] rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-[#34D562]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Designation</label>
              <input
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                className="w-full bg-white dark:bg-[#050505] text-slate-900 dark:text-white border border-slate-300 dark:border-[#2A2A2A] rounded-lg px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-[#34D562]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                College Crest Accent Color
              </label>
              <div className="flex items-center gap-2.5">
                {LOGO_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm({ ...form, collegeLogoColor: c })}
                    className="w-8 h-8 rounded-lg border border-slate-300 dark:border-[#333333] flex items-center justify-center cursor-pointer"
                    style={{ backgroundColor: c }}
                  >
                    {form.collegeLogoColor === c && <Check className="w-4 h-4 text-[#030303] stroke-[3]" />}
                  </button>
                ))}
              </div>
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
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:hover:bg-[#28a74b] text-white dark:text-[#030303] font-bold cursor-pointer"
            >
              Save TPO Identity
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
