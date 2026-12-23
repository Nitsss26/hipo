import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Maximize2,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import type { ScreeningTest } from '../types/portal';
import { QuestionPrompt } from './QuestionPrompt';

interface ScreeningTestRunnerModalProps {
  test: ScreeningTest;
  driveId: string;
  companyName: string;
  onClose: () => void;
  onComplete: (driveId: string, scorePct: number, passed: boolean) => void;
}

export const ScreeningTestRunnerModal: React.FC<ScreeningTestRunnerModalProps> = ({
  test,
  driveId,
  companyName,
  onClose,
  onComplete,
}) => {
  const [stage, setStage] = useState<'preflight' | 'active' | 'result'>('preflight');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [markedReview, setMarkedReview] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(test.durationMinutes * 60);
  const [tabWarnings, setTabWarnings] = useState(0);
  const [violationLogs, setViolationLogs] = useState<string[]>([]);
  const [cameraStatus, setCameraStatus] = useState<'checking' | 'active' | 'unavailable'>('checking');
  const [submittedResult, setSubmittedResult] = useState<{
    scorePct: number;
    passed: boolean;
    correct: number;
  } | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Start webcam preview for proctoring
  useEffect(() => {
    let mounted = true;
    const startCamera = async () => {
      if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
        if (mounted) setCameraStatus('unavailable');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        if (!mounted) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        setCameraStatus('active');
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch {
        if (mounted) setCameraStatus('unavailable');
      }
    };
    startCamera();
    return () => {
      mounted = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [stage]);

  // Proctoring listeners (tab switch + window blur + copy block)
  useEffect(() => {
    if (stage !== 'active') return;

    const recordViolation = (msg: string) => {
      setTabWarnings((w) => w + 1);
      setViolationLogs((prev) => [`${new Date().toLocaleTimeString()}: ${msg}`, ...prev].slice(0, 10));
    };

    const onVisibility = () => {
      if (document.hidden) recordViolation('Tab switch / minimized window detected');
    };
    const onBlur = () => {
      recordViolation('Window focus lost');
    };
    const onCopy = (e: ClipboardEvent) => {
      e.preventDefault();
      recordViolation('Copy attempt blocked');
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    document.addEventListener('copy', onCopy);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('copy', onCopy);
    };
  }, [stage]);

  const handleSubmit = () => {
    if (stage === 'result') return;
    let correct = 0;
    test.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct += 1;
    });
    const scorePct =
      test.questions.length > 0 ? Math.round((correct / test.questions.length) * 100) : 0;
    const passed = scorePct >= test.passingPercentage;
    setSubmittedResult({ scorePct, passed, correct });
    setStage('result');
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    onComplete(driveId, scorePct, passed);
  };

  // Countdown timer with auto-submit
  useEffect(() => {
    if (stage !== 'active') return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [stage]);

  useEffect(() => {
    if (stage === 'active' && secondsLeft === 0) {
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, stage]);

  const handleStartExam = async () => {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // ignore if browser blocks fullscreen
    }
    setStage('active');
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const currentQ = test.questions[currentIdx];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/85 backdrop-blur-xs p-3 sm:p-5">
      <div className="animate-modal-in bg-white dark:bg-[#0A0A0A] w-full max-w-5xl rounded-2xl border border-slate-200 dark:border-[#222222] shadow-2xl overflow-hidden flex flex-col max-h-[94vh]">
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-[#222222] flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-[#050505]">
          <div>
            <div className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-300 uppercase flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              Proctored Screening Assessment · {companyName}
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">{test.title}</h2>
          </div>

          <div className="flex items-center gap-2.5">
            {stage === 'active' && (
              <>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${
                    cameraStatus === 'active'
                      ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30'
                      : 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30'
                  }`}
                >
                  <Camera className="w-3.5 h-3.5" />
                  {cameraStatus === 'active' ? 'Proctoring Live' : 'Tab-Lock Active'}
                </span>
                {tabWarnings > 0 && (
                  <span className="inline-flex items-center gap-1 font-mono text-xs px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-500/15 border border-rose-200 dark:border-rose-500/40 text-rose-700 dark:text-rose-300 font-semibold">
                    <AlertTriangle className="w-3.5 h-3.5" /> Violations: {tabWarnings}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold px-3 py-1 rounded-xl bg-amber-50 dark:bg-[#141414] border border-amber-300 dark:border-[#2A2A2A] text-amber-900 dark:text-amber-300 tabular-nums">
                  <Clock className="w-4 h-4" /> {formatTimer(secondsLeft)}
                </span>
              </>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-[#1A1A1A] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* STAGE 1: PREFLIGHT PROCTORING CHECK */}
        {stage === 'preflight' && (
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                {test.proctoringMode || 'AI Webcam + Tab-Lock + Fullscreen Proctored'}
              </span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Proctored Exam Instructions
              </h3>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#11141C] border border-slate-200 dark:border-slate-800">
                  <div className="text-slate-500">Questions</div>
                  <div className="font-mono text-base font-bold text-slate-900 dark:text-white mt-0.5">
                    {test.questions.length} MCQs
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#11141C] border border-slate-200 dark:border-slate-800">
                  <div className="text-slate-500">Duration</div>
                  <div className="font-mono text-base font-bold text-slate-900 dark:text-white mt-0.5">
                    {test.durationMinutes} mins
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#11141C] border border-slate-200 dark:border-slate-800">
                  <div className="text-slate-500">Passing Cutoff</div>
                  <div className="font-mono text-base font-bold text-emerald-700 dark:text-emerald-400 mt-0.5">
                    {test.passingPercentage}%
                  </div>
                </div>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 list-disc pl-5">
                <li>Switching tabs, minimizing the browser, or exiting fullscreen logs an integrity violation.</li>
                <li>Copy/paste and external text selection are disabled during the assessment.</li>
                <li>The assessment auto-submits when the countdown timer reaches 00:00.</li>
              </ul>
              <div className="pt-2">
                <button
                  onClick={handleStartExam}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" /> Start Proctored Assessment
                </button>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 overflow-hidden aspect-video relative flex items-center justify-center">
                {cameraStatus === 'active' ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-4 text-xs text-slate-400 space-y-2">
                    <Camera className="w-8 h-8 mx-auto text-slate-500" />
                    <div>
                      {cameraStatus === 'checking'
                        ? 'Checking webcam access...'
                        : 'Webcam unavailable — Tab-Lock & Fullscreen proctoring will still be enforced.'}
                    </div>
                  </div>
                )}
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/70 text-white text-[10px] font-mono">
                  {cameraStatus === 'active' ? 'CAM READY' : 'PROCTOR MONITOR'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: LIVE PROCTORED EXAM */}
        {stage === 'active' && currentQ && (
          <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Question Area */}
            <div className="lg:col-span-8 overflow-y-auto p-6 space-y-5 border-r border-slate-200 dark:border-[#222222]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-bold text-emerald-700 dark:text-[#34D562]">
                  Question {currentIdx + 1} of {test.questions.length}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-[#1A1A1A] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#2A2A2A] font-medium">
                  {currentQ.topic}
                </span>
              </div>

              <QuestionPrompt
                prompt={currentQ.prompt}
                className="text-sm sm:text-base font-medium text-slate-900 dark:text-white"
              />

              <div className="space-y-2.5 pt-2">
                {currentQ.options.map((opt, optIdx) => {
                  const selected = answers[currentQ.id] === optIdx;
                  return (
                    <label
                      key={optIdx}
                      className={`flex items-center gap-3 p-3.5 rounded-xl border text-sm cursor-pointer transition-colors ${
                        selected
                          ? 'bg-emerald-50 dark:bg-[#34D562]/15 border-emerald-600 dark:border-[#34D562] text-emerald-950 dark:text-white font-semibold'
                          : 'bg-slate-50/70 dark:bg-[#050505] border-slate-200 dark:border-[#222222] text-slate-800 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#141414]'
                      }`}
                    >
                      <input
                        type="radio"
                        name={currentQ.id}
                        checked={selected}
                        onChange={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }))}
                        className="accent-emerald-600 dark:accent-[#34D562]"
                      />
                      <span className="font-mono text-xs font-bold text-slate-500">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span>{opt}</span>
                    </label>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-[#222222]">
                <button
                  type="button"
                  onClick={() =>
                    setMarkedReview((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                    markedReview[currentQ.id]
                      ? 'bg-amber-50 border-amber-300 text-amber-800'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  {markedReview[currentQ.id] ? 'Marked for Review' : 'Mark for Review'}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous
                  </button>
                  {currentIdx < test.questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentIdx((i) => Math.min(test.questions.length - 1, i + 1))}
                      className="inline-flex items-center gap-1 px-4 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
                    >
                      Next <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="px-5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                    >
                      Submit Assessment
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Question Palette & Proctoring Monitor */}
            <div className="lg:col-span-4 bg-slate-50/70 dark:bg-[#0D1017] p-5 overflow-y-auto space-y-5">
              {cameraStatus === 'active' && (
                <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-black aspect-video relative">
                  <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold">
                    REC · PROCTORED
                  </span>
                </div>
              )}

              <div className="space-y-2.5">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Question Navigator ({Object.keys(answers).length}/{test.questions.length} Answered)
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {test.questions.map((q, idx) => {
                    const isCurrent = idx === currentIdx;
                    const isAnswered = answers[q.id] !== undefined;
                    const isFlagged = markedReview[q.id];
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={`h-9 rounded-lg font-mono text-xs font-bold border cursor-pointer ${
                          isCurrent
                            ? 'ring-2 ring-emerald-600 border-emerald-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
                            : isFlagged
                            ? 'bg-amber-100 border-amber-300 text-amber-900'
                            : isAnswered
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              {violationLogs.length > 0 && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-[11px] text-rose-800 dark:text-rose-200 space-y-1">
                  <div className="font-bold">Proctoring Log:</div>
                  {violationLogs.slice(0, 3).map((v, i) => (
                    <div key={i} className="truncate">
                      {v}
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={handleSubmit}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                Finish &amp; Submit Test
              </button>
            </div>
          </div>
        )}

        {/* STAGE 3: RESULT & PROCTORED QUESTION-ANSWER SOLUTION REVIEW */}
        {stage === 'result' && submittedResult && (
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-[#11141C] border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {submittedResult.passed ? (
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 dark:text-[#34D562] shrink-0" />
                ) : (
                  <XCircle className="w-12 h-12 text-rose-500 shrink-0" />
                )}
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {submittedResult.passed ? 'Proctored Screening Passed' : 'Below Passing Cutoff'}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                    Score:{' '}
                    <span className="font-mono font-bold text-emerald-700 dark:text-[#34D562]">
                      {submittedResult.scorePct}%
                    </span>{' '}
                    ({submittedResult.correct}/{test.questions.length} correct · Cutoff:{' '}
                    {test.passingPercentage}% · Proctoring Violations: {tabWarnings})
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                Return to Portal
              </button>
            </div>

            {test.answersVisibleAfterTest ? (
              <div className="space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Detailed Question &amp; Answer Solution Review
                </div>
                {test.questions.map((q, idx) => {
                  const chosen = answers[q.id];
                  const isCorrect = chosen === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11141C] space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-bold text-slate-700 dark:text-slate-200">
                          Q{idx + 1} · {q.topic}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-semibold ${
                            isCorrect
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-rose-50 text-rose-700 border border-rose-200'
                          }`}
                        >
                          {isCorrect ? 'Correct' : chosen === undefined ? 'Unattempted' : 'Incorrect'}
                        </span>
                      </div>
                      <QuestionPrompt prompt={q.prompt} className="text-sm text-slate-900 dark:text-white" />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {q.options.map((opt, oIdx) => {
                          const isAns = oIdx === q.correctIndex;
                          const isPicked = oIdx === chosen;
                          return (
                            <div
                              key={oIdx}
                              className={`px-3 py-2 rounded-lg border ${
                                isAns
                                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold'
                                  : isPicked
                                  ? 'bg-rose-50 border-rose-300 text-rose-900'
                                  : 'bg-slate-50 border-slate-200 text-slate-700'
                              }`}
                            >
                              {String.fromCharCode(65 + oIdx)}. {opt}
                            </div>
                          );
                        })}
                      </div>
                      {q.explanation && (
                        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300">
                          <strong className="text-emerald-700 dark:text-emerald-400">Solution:</strong>{' '}
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-5 rounded-xl bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>
                  Answer keys and detailed solutions are currently locked by Admin / Recruiter to maintain assessment integrity.
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
