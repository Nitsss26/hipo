import React, { useState } from 'react';
import { Calendar, Layers, Plus } from 'lucide-react';
import type { CompanyDrive, DriveBatch, TpoProfile } from '../types/portal';

interface BatchManagementViewProps {
  drives: CompanyDrive[];
  batches: DriveBatch[];
  colleges: TpoProfile[];
  onCreateBatch: (batch: DriveBatch) => void;
  onUpdateBatchStatus: (batchId: string, status: DriveBatch['status']) => void;
}

export const BatchManagementView: React.FC<BatchManagementViewProps> = ({
  drives,
  batches,
  colleges,
  onCreateBatch,
  onUpdateBatchStatus,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [driveId, setDriveId] = useState(drives[0]?.id || '');
  const [batchName, setBatchName] = useState('');
  const [driveDate, setDriveDate] = useState('2027-01-12');
  const [maxSeats, setMaxSeats] = useState(100);
  const [targetColleges, setTargetColleges] = useState<string[]>([
    colleges[0]?.collegeCode || 'RVITM-BLR',
  ]);

  const toggleCollege = (code: string) => {
    setTargetColleges((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!batchName.trim() || !driveId) return;
    onCreateBatch({
      id: `batch-${Date.now()}`,
      driveId,
      batchName: batchName.trim(),
      targetColleges,
      driveDate,
      maxSeats,
      status: 'Scheduled',
    });
    setBatchName('');
    setShowForm(false);
  };

  const inputCls =
    'w-full bg-white dark:bg-[#090B10] text-slate-900 dark:text-white border border-slate-300 dark:border-[#262D3D] rounded-lg px-3 py-2 text-sm';

  return (
    <div className="space-y-5">
      <div className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#232938] rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            Company Drive Batch Management
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Schedule hiring cohorts, allot target colleges per batch, and track batch execution.
          </p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:text-[#050505] text-white text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Create Drive Batch
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#232938] rounded-xl p-6 space-y-4 text-sm"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Company Drive
              </label>
              <select value={driveId} onChange={(e) => setDriveId(e.target.value)} className={inputCls}>
                {drives.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.opening.driveCode} — {d.company.brandName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Batch Name *
              </label>
              <input
                required
                value={batchName}
                onChange={(e) => setBatchName(e.target.value)}
                placeholder="e.g., Cohort B · Jan 2027"
                className={inputCls}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Drive Date
                </label>
                <input
                  type="date"
                  value={driveDate}
                  onChange={(e) => setDriveDate(e.target.value)}
                  className={`${inputCls} font-mono`}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Max Seats
                </label>
                <input
                  type="number"
                  value={maxSeats}
                  onChange={(e) => setMaxSeats(Number(e.target.value))}
                  className={`${inputCls} font-mono`}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Target Colleges for this Batch
            </label>
            <div className="flex flex-wrap gap-2">
              {colleges.map((c) => {
                const active = targetColleges.includes(c.collegeCode);
                return (
                  <button
                    key={c.collegeCode}
                    type="button"
                    onClick={() => toggleCollege(c.collegeCode)}
                    className={`px-3 py-1 rounded-md text-xs font-mono border cursor-pointer ${
                      active
                        ? 'bg-emerald-600 text-white border-emerald-600 dark:bg-[#34D562] dark:text-[#050505]'
                        : 'bg-slate-50 dark:bg-[#090B10] text-slate-700 dark:text-slate-300 border-slate-300 dark:border-[#262D3D]'
                    }`}
                  >
                    {c.collegeCode}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-[#262D3D] text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:text-[#050505] text-white text-xs font-semibold cursor-pointer"
            >
              Save Batch
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {batches.map((b) => {
          const drive = drives.find((d) => d.id === b.driveId);
          return (
            <div
              key={b.id}
              className="bg-white dark:bg-[#11141C] border border-slate-200 dark:border-[#232938] rounded-xl p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-300">
                    {drive?.opening.driveCode} · {drive?.company.brandName}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                    {b.batchName}
                  </h3>
                </div>
                <select
                  value={b.status}
                  onChange={(e) =>
                    onUpdateBatchStatus(b.id, e.target.value as DriveBatch['status'])
                  }
                  className="bg-slate-50 dark:bg-[#090B10] text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-[#262D3D] rounded-md px-2.5 py-1 text-xs font-semibold"
                >
                  <option value="Scheduled">Scheduled</option>
                  <option value="Ongoing">Ongoing</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-300 font-mono">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {b.driveDate}
                </span>
                <span>Max Seats: {b.maxSeats}</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {b.targetColleges.map((c) => (
                  <span
                    key={c}
                    className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#1A2030] border border-slate-200 dark:border-[#2D364C] font-mono text-[11px] text-slate-700 dark:text-slate-200"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
