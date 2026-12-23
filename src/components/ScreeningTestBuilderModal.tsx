import React, { useEffect, useState } from 'react';
import {
  Check,
  ClipboardCheck,
  Database,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import type { CompanyDrive, Role, ScreeningQuestion, ScreeningTest } from '../types/portal';
import { QuestionPrompt } from './QuestionPrompt';

interface ScreeningTestBuilderModalProps {
  drives: CompanyDrive[];
  initialDriveId?: string;
  role: Role;
  actorName: string;
  onClose: () => void;
  onSaveTest: (test: ScreeningTest) => void;
}

interface BankItem extends ScreeningQuestion {
  subject: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  language?: string;
}

export const ScreeningTestBuilderModal: React.FC<ScreeningTestBuilderModalProps> = ({
  drives,
  initialDriveId,
  role,
  actorName,
  onClose,
  onSaveTest,
}) => {
  const [driveId, setDriveId] = useState(initialDriveId || drives[0]?.id || '');
  const [title, setTitle] = useState('Technical & Aptitude Proctored Screening');
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [passingPercentage, setPassingPercentage] = useState(60);
  const [scheduledDate, setScheduledDate] = useState(new Date().toISOString().slice(0, 10));
  const [scheduledTime, setScheduledTime] = useState('02:00 PM IST');
  const [isProctored, setIsProctored] = useState(true);
  const [proctoringMode, setProctoringMode] = useState(
    'AI Webcam + Tab-Lock + Fullscreen Proctored'
  );
  const [sharedWithStudents, setSharedWithStudents] = useState(true);

  const [activeMode, setActiveMode] = useState<'bank' | 'paper'>('bank');

  // Technical Question Bank state
  const [bankSubject, setBankSubject] = useState<string>('Coding');
  const [bankTopic, setBankTopic] = useState<string>('all');
  const [bankDifficulty, setBankDifficulty] = useState<string>('all');
  const [bankSearch, setBankSearch] = useState<string>('');
  const [bankItems, setBankItems] = useState<BankItem[]>([]);
  const [bankTopics, setBankTopics] = useState<string[]>([]);
  const [subjectCounts, setSubjectCounts] = useState<Record<string, number>>({});
  const [loadingBank, setLoadingBank] = useState(false);

  // Auto-generate counts
  const [genCoding, setGenCoding] = useState(5);
  const [genLogical, setGenLogical] = useState(2);
  const [genQuant, setGenQuant] = useState(2);
  const [genVerbal, setGenVerbal] = useState(1);
  const [generating, setGenerating] = useState(false);

  const [questions, setQuestions] = useState<ScreeningQuestion[]>([]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoadingBank(true);
      try {
        const params = new URLSearchParams({
          subject: bankSubject,
          topic: bankTopic,
          difficulty: bankDifficulty,
          q: bankSearch,
          limit: '25',
        });
        const res = await fetch(`/api/question-bank?${params.toString()}`);
        if (!res.ok) return;
        const data = await res.json();
        if (!active) return;
        setBankItems(data.items || []);
        setBankTopics(data.topics || []);
        setSubjectCounts(data.subjectCounts || {});
      } catch {
        // ignore network error
      } finally {
        if (active) setLoadingBank(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [bankSubject, bankTopic, bankDifficulty, bankSearch]);

  const handleAutoGeneratePaper = async () => {
    setGenerating(true);
    try {
      const res = await fetch('/api/question-bank', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          codingCount: genCoding,
          logicalCount: genLogical,
          quantCount: genQuant,
          verbalCount: genVerbal,
          difficulty: bankDifficulty,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const generated: ScreeningQuestion[] = (data.questions || []).map((q: BankItem) => ({
          id: q.id,
          topic: `${q.subject} · ${q.topic}`,
          prompt: q.prompt,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
        }));
        setQuestions(generated);
        setActiveMode('paper');
      }
    } finally {
      setGenerating(false);
    }
  };

  const toggleBankQuestion = (item: BankItem) => {
    const exists = questions.some((q) => q.id === item.id);
    if (exists) {
      setQuestions((prev) => prev.filter((q) => q.id !== item.id));
    } else {
      setQuestions((prev) => [
        ...prev,
        {
          id: item.id,
          topic: `${item.subject} · ${item.topic}`,
          prompt: item.prompt,
          options: item.options,
          correctIndex: item.correctIndex,
          explanation: item.explanation,
        },
      ]);
    }
  };

  const addManualQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      {
        id: `q-custom-${Date.now()}`,
        topic: 'Technical Core',
        prompt: '',
        options: ['', '', '', ''],
        correctIndex: 0,
        explanation: '',
      },
    ]);
    setActiveMode('paper');
  };

  const updateQuestion = (idx: number, patch: Partial<ScreeningQuestion>) => {
    setQuestions((prev) => prev.map((q, i) => (i === idx ? { ...q, ...patch } : q)));
  };

  const updateOption = (qIdx: number, optIdx: number, val: string) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === qIdx
          ? { ...q, options: q.options.map((o, j) => (j === optIdx ? val : o)) }
          : q
      )
    );
  };

  const selectedDrive = drives.find((d) => d.id === driveId);
  const hasCompanyLeak =
    selectedDrive &&
    questions.some(
      (q) =>
        q.prompt.toLowerCase().includes(selectedDrive.company.brandName.toLowerCase()) ||
        q.options.some((o) =>
          o.toLowerCase().includes(selectedDrive.company.brandName.toLowerCase())
        )
    );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasCompanyLeak) return;
    const validQuestions = questions.filter((q) => q.prompt.trim().length > 0);
    if (!driveId || validQuestions.length === 0) return;

    const test: ScreeningTest = {
      id: `test-${Date.now()}`,
      driveId,
      title,
      createdByRole: role === 'company' ? 'company' : 'manager',
      createdByName:
        role === 'company'
          ? `${actorName} (Company HR)`
          : `${actorName} (on behalf of Company)`,
      durationMinutes,
      passingPercentage,
      sharedWithStudents,
      scheduledDate,
      scheduledTime,
      isProctored,
      proctoringMode: isProctored ? proctoringMode : 'Standard Unproctored',
      questions: validQuestions,
      createdAt: new Date().toISOString(),
    };
    onSaveTest(test);
    onClose();
  };

  const inputCls =
    'w-full bg-white dark:bg-[#050505] text-slate-900 dark:text-white border border-slate-300 dark:border-[#2A2A2A] rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/80 backdrop-blur-xs p-4">
      <div className="animate-modal-in bg-white dark:bg-[#0A0A0A] w-full max-w-4xl rounded-2xl border border-slate-200 dark:border-[#222222] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-[#222222] flex items-center justify-between bg-slate-50 dark:bg-[#050505]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 dark:bg-[#34D562] text-white dark:text-[#030303] flex items-center justify-center">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Proctored Question Paper Builder{' '}
                {role === 'manager' || role === 'admin' ? '(On Behalf of Company)' : ''}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Powered by 1,545 verified Technical Coding, DSA, Logical, Quant &amp; Verbal questions.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-[#1A1A1A] hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5 text-sm">
          {/* Paper Metadata & Proctoring Schedule */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50/80 dark:bg-[#11141C] border border-slate-200/80 dark:border-slate-800">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Target Placement Drive *
              </label>
              <select value={driveId} onChange={(e) => setDriveId(e.target.value)} className={inputCls}>
                {drives.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.opening.driveCode} — {d.company.brandName} ({d.opening.roleTitle})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Assessment Title *
              </label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={inputCls}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Duration (Minutes)
              </label>
              <input
                type="number"
                min={5}
                max={180}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Passing Cutoff (%)
              </label>
              <input
                type="number"
                min={10}
                max={100}
                value={passingPercentage}
                onChange={(e) => setPassingPercentage(Number(e.target.value))}
                className={`${inputCls} font-mono`}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Scheduled Date &amp; Time
              </label>
              <div className="flex gap-2">
                <input
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className={`${inputCls} font-mono text-xs`}
                />
                <input
                  value={scheduledTime}
                  onChange={(e) => setScheduledTime(e.target.value)}
                  placeholder="02:00 PM IST"
                  className={`${inputCls} font-mono text-xs w-32`}
                />
              </div>
            </div>

            <div className="sm:col-span-3 flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200/80 dark:border-slate-800 text-xs">
              <label className="inline-flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isProctored}
                  onChange={(e) => setIsProctored(e.target.checked)}
                  className="accent-emerald-600 w-4 h-4"
                />
                <Video className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Enable Proctored Mode (Webcam + Tab-Lock + Fullscreen)
              </label>
              {isProctored && (
                <select
                  value={proctoringMode}
                  onChange={(e) => setProctoringMode(e.target.value)}
                  className="bg-white dark:bg-[#090B10] border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1 text-xs"
                >
                  <option>AI Webcam + Tab-Lock + Fullscreen Proctored</option>
                  <option>Tab-Lock + Fullscreen Proctored</option>
                </select>
              )}
              <label className="inline-flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={sharedWithStudents}
                  onChange={(e) => setSharedWithStudents(e.target.checked)}
                  className="accent-emerald-600 w-4 h-4"
                />
                Publish immediately to Registered Students
              </label>
            </div>
          </div>

          {/* Mode Tabs: Tech Question Bank vs Selected Paper */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex bg-slate-100 dark:bg-[#11141C] p-1 rounded-xl border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setActiveMode('bank')}
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  activeMode === 'bank'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Database className="w-3.5 h-3.5 text-emerald-600" /> Technical Question Bank
              </button>
              <button
                type="button"
                onClick={() => setActiveMode('paper')}
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  activeMode === 'paper'
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <ClipboardCheck className="w-3.5 h-3.5 text-emerald-600" /> Selected Question Paper (
                {questions.length})
              </button>
            </div>

            <button
              type="button"
              onClick={addManualQuestion}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-[#333333] hover:bg-slate-50 dark:hover:bg-[#1A1A1A] text-xs font-semibold text-slate-800 dark:text-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-600 dark:text-[#34D562]" /> Add Custom Question
            </button>
          </div>

          {/* TAB 1: TECHNICAL QUESTION BANK BROWSER & AUTO-GENERATOR */}
          {activeMode === 'bank' && (
            <div className="space-y-4">
              {/* Auto-Generate Balanced Paper Strip */}
              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-emerald-950 dark:text-emerald-200 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    Auto-Generate Balanced Technical Paper
                  </div>
                  <div className="text-[11px] text-emerald-800 dark:text-emerald-300">
                    Randomly sample verified questions across Coding, Logical, Quant &amp; Verbal.
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <label className="flex items-center gap-1">
                    <span className="font-semibold">Coding</span>
                    <input
                      type="number"
                      min={0}
                      max={30}
                      value={genCoding}
                      onChange={(e) => setGenCoding(Number(e.target.value))}
                      className="w-14 px-2 py-1 rounded-lg bg-white dark:bg-[#0B0F17] border border-emerald-300 dark:border-slate-700 font-mono text-center"
                    />
                  </label>
                  <label className="flex items-center gap-1">
                    <span className="font-semibold">Logical</span>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={genLogical}
                      onChange={(e) => setGenLogical(Number(e.target.value))}
                      className="w-14 px-2 py-1 rounded-lg bg-white dark:bg-[#0B0F17] border border-emerald-300 dark:border-slate-700 font-mono text-center"
                    />
                  </label>
                  <label className="flex items-center gap-1">
                    <span className="font-semibold">Quant</span>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={genQuant}
                      onChange={(e) => setGenQuant(Number(e.target.value))}
                      className="w-14 px-2 py-1 rounded-lg bg-white dark:bg-[#0B0F17] border border-emerald-300 dark:border-slate-700 font-mono text-center"
                    />
                  </label>
                  <label className="flex items-center gap-1">
                    <span className="font-semibold">Verbal</span>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={genVerbal}
                      onChange={(e) => setGenVerbal(Number(e.target.value))}
                      className="w-14 px-2 py-1 rounded-lg bg-white dark:bg-[#0B0F17] border border-emerald-300 dark:border-slate-700 font-mono text-center"
                    />
                  </label>
                  <button
                    type="button"
                    disabled={generating}
                    onClick={handleAutoGeneratePaper}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold cursor-pointer"
                  >
                    {generating ? 'Generating...' : 'Generate Paper'}
                  </button>
                </div>
              </div>

              {/* Subject Pills + Filters */}
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    'Coding',
                    'Logical Reasoning',
                    'Quantitative Aptitude',
                    'Verbal Ability',
                  ] as const
                ).map((subj) => (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => {
                      setBankSubject(subj);
                      setBankTopic('all');
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                      bankSubject === subj
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white dark:bg-[#11141C] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {subj} ({subjectCounts[subj] ?? '...'})
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={bankSearch}
                    onChange={(e) => setBankSearch(e.target.value)}
                    placeholder="Search topic, keyword, or ID..."
                    className={`${inputCls} pl-8 text-xs`}
                  />
                </div>
                <select
                  value={bankTopic}
                  onChange={(e) => setBankTopic(e.target.value)}
                  className={`${inputCls} text-xs`}
                >
                  <option value="all">All Topics ({bankTopics.length})</option>
                  {bankTopics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <select
                  value={bankDifficulty}
                  onChange={(e) => setBankDifficulty(e.target.value)}
                  className={`${inputCls} text-xs`}
                >
                  <option value="all">All Difficulties</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>

              {/* Bank Question List */}
              <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                {loadingBank ? (
                  <div className="p-8 text-center text-xs text-slate-500">
                    Loading verified technical questions...
                  </div>
                ) : bankItems.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500">
                    No matching questions found. Try clearing filters.
                  </div>
                ) : (
                  bankItems.map((item) => {
                    const selected = questions.some((q) => q.id === item.id);
                    return (
                      <div
                        key={item.id}
                        onClick={() => toggleBankQuestion(item)}
                        className={`p-4 rounded-xl border cursor-pointer transition-colors space-y-2.5 ${
                          selected
                            ? 'bg-emerald-50/70 dark:bg-emerald-500/10 border-emerald-500'
                            : 'bg-slate-50/70 dark:bg-[#11141C] border-slate-200 dark:border-slate-800 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                              {item.id}
                            </span>
                            <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                              {item.topic}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px]">
                              {item.difficulty}
                            </span>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-semibold ${
                              selected
                                ? 'bg-emerald-600 text-white'
                                : 'bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            {selected ? (
                              <>
                                <Check className="w-3 h-3" /> Added
                              </>
                            ) : (
                              <>
                                <Plus className="w-3 h-3" /> Add
                              </>
                            )}
                          </span>
                        </div>
                        <QuestionPrompt
                          prompt={item.prompt}
                          className="text-xs font-medium text-slate-900 dark:text-slate-100"
                        />
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* TAB 2: SELECTED QUESTION PAPER EDITOR */}
          {activeMode === 'paper' && (
            <div className="space-y-4">
              {questions.length === 0 ? (
                <div className="p-8 text-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500">
                  No questions in paper yet. Switch to <strong>Technical Question Bank</strong> to pick or auto-generate questions, or click <strong>Add Custom Question</strong>.
                </div>
              ) : (
                questions.map((q, qIdx) => (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-[#222222] bg-slate-50 dark:bg-[#0F1115] space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-emerald-700 dark:text-[#34D562]">
                        Question {qIdx + 1} · {q.topic}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuestions((prev) => prev.filter((_, i) => i !== qIdx))}
                        className="text-rose-600 dark:text-rose-400 hover:text-rose-700 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    {q.id.startsWith('q-custom-') ? (
                      <input
                        required
                        value={q.prompt}
                        onChange={(e) => updateQuestion(qIdx, { prompt: e.target.value })}
                        placeholder="Enter question prompt..."
                        className={inputCls}
                      />
                    ) : (
                      <QuestionPrompt
                        prompt={q.prompt}
                        className="text-xs font-medium text-slate-900 dark:text-white"
                      />
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, optIdx) => (
                        <div key={optIdx} className="flex items-center gap-2">
                          <input
                            type="radio"
                            name={`correct-${q.id}`}
                            checked={q.correctIndex === optIdx}
                            onChange={() => updateQuestion(qIdx, { correctIndex: optIdx })}
                            className="accent-emerald-600 dark:accent-[#34D562]"
                            title="Mark as correct answer"
                          />
                          <input
                            required
                            value={opt}
                            onChange={(e) => updateOption(qIdx, optIdx, e.target.value)}
                            placeholder={`Option ${String.fromCharCode(65 + optIdx)}`}
                            className="flex-1 bg-white dark:bg-[#050505] text-slate-900 dark:text-white border border-slate-300 dark:border-[#2A2A2A] rounded-lg px-3 py-1.5 text-xs"
                          />
                        </div>
                      ))}
                    </div>
                    {q.explanation && (
                      <div className="text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-[#050505] p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
                        <strong className="text-emerald-700 dark:text-emerald-300">Solution:</strong>{' '}
                        {q.explanation}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {/* Footer Submit */}
          <div className="pt-4 border-t border-slate-200 dark:border-[#222222] space-y-3">
            {hasCompanyLeak && (
              <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/35 text-rose-700 dark:text-rose-300 text-xs">
                Company Name Leak Detected: Remove &ldquo;{selectedDrive?.company.brandName}&rdquo; from
                question prompts/options before publishing.
              </div>
            )}
            <div className="flex items-center justify-between gap-2.5">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {questions.length} question{questions.length === 1 ? '' : 's'} in paper
              </span>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-[#333333] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#1A1A1A] font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={Boolean(hasCompanyLeak) || questions.length === 0}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-[#34D562] dark:hover:bg-[#28a74b] disabled:opacity-40 text-white dark:text-[#030303] font-bold cursor-pointer"
                >
                  Publish Proctored Paper ({questions.length} Qs)
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
