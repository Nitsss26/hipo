import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Maximize2,
  Mic,
  MicOff,
  ShieldAlert,
  ShieldCheck,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import type { ScreeningTest } from '../types/portal';
import { QuestionPrompt } from './QuestionPrompt';

export interface ProctoringSummary {
  totalViolations: number;
  tabWarnings: number;
  voiceWarnings: number;
  fullscreenWarnings: number;
  violationLogs: string[];
}

interface ScreeningTestRunnerModalProps {
  test: ScreeningTest;
  driveId: string;
  companyName: string;
  driveCode?: string;
  roleTitle?: string;
  onClose: () => void;
  onComplete: (
    driveId: string,
    scorePct: number,
    passed: boolean,
    proctoring: ProctoringSummary
  ) => void;
}

const DB_THRESHOLD = 62;

export const ScreeningTestRunnerModal: React.FC<ScreeningTestRunnerModalProps> = ({
  test,
  driveId,
  companyName,
  driveCode,
  roleTitle,
  onClose,
  onComplete,
}) => {
  const [stage, setStage] = useState<'preflight' | 'active' | 'result'>('preflight');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [markedReview, setMarkedReview] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(test.durationMinutes * 60);

  const [tabWarnings, setTabWarnings] = useState(0);
  const [voiceWarnings, setVoiceWarnings] = useState(0);
  const [fullscreenWarnings, setFullscreenWarnings] = useState(0);
  const [violationLogs, setViolationLogs] = useState<string[]>([]);
  const [activeAlert, setActiveAlert] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [cameraStatus, setCameraStatus] = useState<'checking' | 'active' | 'unavailable'>('checking');
  const [micStatus, setMicStatus] = useState<'checking' | 'active' | 'unavailable'>('checking');
  const [currentDb, setCurrentDb] = useState(32);

  const [submittedResult, setSubmittedResult] = useState<{
    scorePct: number;
    passed: boolean;
    correct: number;
    proctoring: ProctoringSummary;
  } | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const lastVoiceWarnAtRef = useRef<number>(0);
  const loudFramesRef = useRef<number>(0);
  const alertTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const totalViolations = tabWarnings + voiceWarnings + fullscreenWarnings;

  const showTempAlert = useCallback((msg: string) => {
    setActiveAlert(msg);
    if (alertTimerRef.current) clearTimeout(alertTimerRef.current);
    alertTimerRef.current = setTimeout(() => setActiveAlert(null), 5000);
  }, []);

  const appendLog = useCallback((msg: string) => {
    setViolationLogs((prev) => [`${new Date().toLocaleTimeString()}: ${msg}`, ...prev].slice(0, 20));
  }, []);

  const initMediaDevices = useCallback(async () => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setCameraStatus('unavailable');
      setMicStatus('unavailable');
      return;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }

    setCameraStatus('checking');
    setMicStatus('checking');

    let stream: MediaStream | null = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setCameraStatus('active');
      setMicStatus('active');
    } catch {
      // Try audio-only or video-only fallback
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: false, audio: true });
        setCameraStatus('unavailable');
        setMicStatus('active');
      } catch {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
          setCameraStatus('active');
          setMicStatus('unavailable');
        } catch {
          setCameraStatus('unavailable');
          setMicStatus('unavailable');
          return;
        }
      }
    }

    streamRef.current = stream;
    if (videoRef.current && stream.getVideoTracks().length > 0) {
      videoRef.current.srcObject = stream;
    }

    // Setup Web Audio API decibel analyzer if mic track exists
    if (stream.getAudioTracks().length > 0 && typeof window !== 'undefined') {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        source.connect(analyser);

        const dataArray = new Uint8Array(analyser.fftSize);
        const interval = setInterval(() => {
          if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
            clearInterval(interval);
            return;
          }
          analyser.getByteTimeDomainData(dataArray);
          let sumSquares = 0;
          for (let i = 0; i < dataArray.length; i++) {
            const norm = (dataArray[i] - 128) / 128;
            sumSquares += norm * norm;
          }
          const rms = Math.sqrt(sumSquares / dataArray.length);
          const db = Math.round(Math.max(28, Math.min(95, 20 * Math.log10(rms + 0.001) + 92)));
          setCurrentDb(db);
        }, 180);
      } catch {
        // AudioContext unavailable
      }
    }
  }, []);

  useEffect(() => {
    initMediaDevices();
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      if (alertTimerRef.current) clearTimeout(alertTimerRef.current);
    };
  }, [initMediaDevices]);

  useEffect(() => {
    if (videoRef.current && streamRef.current && streamRef.current.getVideoTracks().length > 0) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [stage]);

  // Monitor decibel threshold during active exam
  useEffect(() => {
    if (stage !== 'active' || micStatus !== 'active') return;
    if (currentDb >= DB_THRESHOLD) {
      loudFramesRef.current += 1;
      const now = Date.now();
      if (loudFramesRef.current >= 2 && now - lastVoiceWarnAtRef.current > 6000) {
        lastVoiceWarnAtRef.current = now;
        loudFramesRef.current = 0;
        setVoiceWarnings((v) => v + 1);
        const msg = `High voice/noise detected (${currentDb} dB > ${DB_THRESHOLD} dB limit) — recorded for TPO review`;
        appendLog(msg);
        showTempAlert(msg);
      }
    } else {
      loudFramesRef.current = 0;
    }
  }, [currentDb, stage, micStatus, appendLog, showTempAlert]);

  // Proctoring listeners (tab switch + window blur + fullscreen exit + copy block)
  useEffect(() => {
    if (stage !== 'active') return;

    const onVisibility = () => {
      if (document.hidden) {
        setTabWarnings((w) => w + 1);
        const msg = 'Tab switch / minimized window detected';
        appendLog(msg);
        showTempAlert(msg);
      }
    };
    const onBlur = () => {
      setTabWarnings((w) => w + 1);
      const msg = 'Window focus lost';
      appendLog(msg);
      showTempAlert(msg);
    };
    const onFullscreenChange = () => {
      const full = Boolean(document.fullscreenElement);
      setIsFullscreen(full);
      if (!full) {
        setFullscreenWarnings((f) => f + 1);
        const msg = 'Exited fullscreen exam mode';
        appendLog(msg);
        showTempAlert('Fullscreen exited! Re-enter fullscreen immediately — warning logged to TPO.');
      }
    };
    const onCopy = (e: ClipboardEvent) => {
      e.preventDefault();
      setTabWarnings((w) => w + 1);
      const msg = 'Copy attempt blocked';
      appendLog(msg);
      showTempAlert(msg);
    };

    setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('copy', onCopy);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('copy', onCopy);
    };
  }, [stage, appendLog, showTempAlert]);

  const handleSubmit = useCallback(() => {
    if (stage === 'result') return;
    let correct = 0;
    test.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct += 1;
    });
    const scorePct =
      test.questions.length > 0 ? Math.round((correct / test.questions.length) * 100) : 0;
    const passed = scorePct >= test.passingPercentage;
    const proctoring: ProctoringSummary = {
      totalViolations: tabWarnings + voiceWarnings + fullscreenWarnings,
      tabWarnings,
      voiceWarnings,
      fullscreenWarnings,
      violationLogs,
    };
    setSubmittedResult({ scorePct, passed, correct, proctoring });
    setStage('result');
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    onComplete(driveId, scorePct, passed, proctoring);
  }, [
    stage,
    test,
    answers,
    tabWarnings,
    voiceWarnings,
    fullscreenWarnings,
    violationLogs,
    driveId,
    onComplete,
  ]);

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
  }, [secondsLeft, stage, handleSubmit]);

  const enterFullscreen = async () => {
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      }
    } catch {
      // browser may deny if not user-gesture or unsupported
    }
  };

  const handleStartExam = async () => {
    if (audioCtxRef.current?.state === 'suspended') {
      await audioCtxRef.current.resume().catch(() => {});
    }
    await enterFullscreen();
    setStage('active');
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const currentQ = test.questions[currentIdx];
  const isExamFullscreenView = stage === 'active';

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 dark:bg-black/90 backdrop-blur-xs ${
        isExamFullscreenView ? 'p-0' : 'p-3 sm:p-5'
      }`}
    >
      <div
        className={`animate-modal-in bg-white dark:bg-[#0A0A0A] w-full flex flex-col overflow-hidden ${
          isExamFullscreenView
            ? 'h-screen w-screen max-w-none max-h-none rounded-none border-0'
            : 'max-w-5xl rounded-2xl border border-slate-200 dark:border-[#222222] shadow-2xl max-h-[94vh]'
        }`}
      >
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-[#222222] flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-emerald-50/70 via-white to-amber-50/60 dark:from-[#0D1412] dark:via-[#080A0E] dark:to-[#12100B]">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-semibold uppercase">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30">
                <ShieldCheck className="w-3.5 h-3.5" /> Proctored Assessment
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-800 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-500/30">
                <Building2 className="w-3.5 h-3.5" /> {companyName}
                {driveCode ? ` · ${driveCode}` : ''}
              </span>
              {roleTitle && (
                <span className="text-slate-600 dark:text-slate-300 normal-case font-sans">
                  {roleTitle}
                </span>
              )}
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-1">{test.title}</h2>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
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
                  {cameraStatus === 'active' ? 'Cam Live' : 'Cam Off'}
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-2.5 py-1 rounded-full border ${
                    micStatus === 'active'
                      ? currentDb >= DB_THRESHOLD
                        ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-200 border-rose-300 dark:border-rose-500/40 animate-pulse'
                        : 'bg-sky-50 dark:bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-500/30'
                      : 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-500/30'
                  }`}
                >
                  {micStatus === 'active' ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                  {micStatus === 'active' ? `${currentDb} dB` : 'Mic Off'}
                </span>

                <span
                  className={`inline-flex items-center gap-1 font-mono text-xs px-2.5 py-1 rounded-full border font-semibold ${
                    totalViolations > 0
                      ? 'bg-rose-100 dark:bg-rose-500/20 border-rose-300 dark:border-rose-500/40 text-rose-800 dark:text-rose-200'
                      : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" /> Warnings: {totalViolations}
                </span>

                {!isFullscreen && (
                  <button
                    type="button"
                    onClick={enterFullscreen}
                    className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-amber-500 text-white hover:bg-amber-600 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" /> Re-enter Fullscreen
                  </button>
                )}

                <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold px-3 py-1 rounded-xl bg-amber-50 dark:bg-[#141414] border border-amber-300 dark:border-[#2A2A2A] text-amber-900 dark:text-amber-300 tabular-nums">
                  <Clock className="w-4 h-4" /> {formatTimer(secondsLeft)}
                </span>
              </>
            )}
            <button
              onClick={() => {
                if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
                onClose();
              }}
              className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-[#1A1A1A] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              aria-label="Close test modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Live Warning Banner during active exam */}
        {stage === 'active' && activeAlert && (
          <div className="px-6 py-2.5 bg-rose-600 text-white text-xs font-semibold flex items-center justify-between gap-3">
            <span className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              {activeAlert}
            </span>
            <span className="font-mono text-[11px] opacity-90">
              Saved to DB · Visible to College TPO
            </span>
          </div>
        )}

        {/* STAGE 1: PREFLIGHT PROCTORING CHECK */}
        {stage === 'preflight' && (
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7 space-y-4">
              <div className="p-3.5 rounded-xl bg-indigo-50/90 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/30 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                    Conducted For Company
                  </div>
                  <div className="text-base font-bold text-indigo-950 dark:text-white">
                    {companyName} {driveCode ? `(${driveCode})` : ''}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30 text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {test.proctoringMode || 'Fullscreen + Cam + Mic dB Proctored'}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Proctored Exam Instructions &amp; Device Check
              </h3>

              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/30">
                  <div className="text-indigo-700 dark:text-indigo-300 font-medium">Questions</div>
                  <div className="font-mono text-base font-bold text-indigo-950 dark:text-white mt-0.5">
                    {test.questions.length} MCQs
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30">
                  <div className="text-amber-800 dark:text-amber-300 font-medium">Duration</div>
                  <div className="font-mono text-base font-bold text-amber-950 dark:text-white mt-0.5">
                    {test.durationMinutes} mins
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30">
                  <div className="text-emerald-700 dark:text-emerald-300 font-medium">Pass Cutoff</div>
                  <div className="font-mono text-base font-bold text-emerald-900 dark:text-emerald-300 mt-0.5">
                    {test.passingPercentage}%
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-rose-50/80 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-xs text-rose-900 dark:text-rose-200 flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                <div>
                  <strong>TPO &amp; Admin Integrity Notice:</strong> Camera, microphone decibel levels
                  (warning above <strong>{DB_THRESHOLD} dB</strong>), tab switches, and fullscreen exits are
                  recorded and <strong>saved in the database for your College TPO and Admin to review</strong>.
                </div>
              </div>

              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-5">
                <li>Clicking Start automatically launches <strong>Full-Screen Exam Mode</strong>.</li>
                <li>Keep your environment quiet — speaking or background noise above {DB_THRESHOLD} dB logs a voice warning.</li>
                <li>Switching tabs, losing window focus, or exiting fullscreen logs an integrity violation.</li>
                <li>Copy/paste is disabled and the test auto-submits when the timer reaches 00:00.</li>
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={handleStartExam}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-sm font-bold shadow-md cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" /> Start Full-Screen Exam
                </button>
                {(cameraStatus !== 'active' || micStatus !== 'active') && (
                  <button
                    type="button"
                    onClick={initMediaDevices}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-sky-300 bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-semibold cursor-pointer"
                  >
                    <Mic className="w-4 h-4" /> Request Camera &amp; Mic Permission
                  </button>
                )}
              </div>
            </div>

            <div className="md:col-span-5 space-y-3">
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
                        ? 'Requesting webcam access...'
                        : 'Webcam unavailable — Fullscreen & Tab-Lock remain enforced.'}
                    </div>
                  </div>
                )}
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/70 text-white text-[10px] font-mono">
                  {cameraStatus === 'active' ? 'CAM READY' : 'CAM CHECK'}
                </span>
              </div>

              {/* Live Microphone Decibel Check */}
              <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#11141C] space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <Volume2 className="w-4 h-4 text-sky-600" /> Microphone Audio Check
                  </span>
                  <span
                    className={`font-mono font-bold ${
                      micStatus === 'active'
                        ? currentDb >= DB_THRESHOLD
                          ? 'text-rose-600'
                          : 'text-emerald-700 dark:text-emerald-400'
                        : 'text-amber-600'
                    }`}
                  >
                    {micStatus === 'active' ? `${currentDb} dB` : micStatus === 'checking' ? 'Checking...' : 'Mic Blocked'}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-150 ${
                      currentDb >= DB_THRESHOLD
                        ? 'bg-rose-500'
                        : currentDb >= 50
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${micStatus === 'active' ? Math.min(100, Math.max(8, currentDb)) : 0}%` }}
                  />
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Threshold: <strong>{DB_THRESHOLD} dB</strong>. Stay below threshold during the exam.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: LIVE FULLSCREEN PROCTORED EXAM */}
        {stage === 'active' && currentQ && (
          <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Question Area */}
            <div className="lg:col-span-8 overflow-y-auto p-6 sm:p-8 space-y-5 border-r border-slate-200 dark:border-[#222222]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-bold text-emerald-700 dark:text-[#34D562]">
                  Question {currentIdx + 1} of {test.questions.length}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 font-medium">
                  {currentQ.topic}
                </span>
              </div>

              <QuestionPrompt
                prompt={currentQ.prompt}
                className="text-base font-medium text-slate-900 dark:text-white"
              />

              <div className="space-y-2.5 pt-2">
                {currentQ.options.map((opt, optIdx) => {
                  const selected = answers[currentQ.id] === optIdx;
                  return (
                    <label
                      key={optIdx}
                      className={`flex items-center gap-3 p-4 rounded-xl border text-sm cursor-pointer transition-colors ${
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
            <div className="lg:col-span-4 bg-slate-50/70 dark:bg-[#0D1017] p-5 overflow-y-auto space-y-4">
              {cameraStatus === 'active' && (
                <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-black aspect-video relative">
                  <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-bold">
                    REC · PROCTORED
                  </span>
                </div>
              )}

              {/* Live Mic dB & Breakdown */}
              <div className="p-3 rounded-xl bg-white dark:bg-[#111622] border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                    <Mic className="w-3.5 h-3.5 text-sky-600" /> Mic Audio Level
                  </span>
                  <span className="font-mono font-bold text-slate-800 dark:text-white">
                    {micStatus === 'active' ? `${currentDb} dB` : 'Unavailable'}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-150 ${
                      currentDb >= DB_THRESHOLD ? 'bg-rose-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${micStatus === 'active' ? Math.min(100, Math.max(8, currentDb)) : 0}%` }}
                  />
                </div>
                <div className="grid grid-cols-3 gap-1.5 pt-1 text-[10px] font-mono">
                  <div className="px-2 py-1 rounded bg-rose-50 dark:bg-rose-500/10 text-rose-800 dark:text-rose-300 text-center">
                    Tab: {tabWarnings}
                  </div>
                  <div className="px-2 py-1 rounded bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 text-center">
                    Voice: {voiceWarnings}
                  </div>
                  <div className="px-2 py-1 rounded bg-violet-50 dark:bg-violet-500/10 text-violet-800 dark:text-violet-300 text-center">
                    ExitFS: {fullscreenWarnings}
                  </div>
                </div>
              </div>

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
                  <div className="font-bold">Proctoring Log (Shared with TPO):</div>
                  {violationLogs.slice(0, 4).map((v, i) => (
                    <div key={i} className="truncate">
                      {v}
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={handleSubmit}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold cursor-pointer shadow-xs"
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
                {test.scoresPublished ? (
                  submittedResult.passed ? (
                    <CheckCircle2 className="w-12 h-12 text-emerald-600 dark:text-[#34D562] shrink-0" />
                  ) : (
                    <XCircle className="w-12 h-12 text-rose-500 shrink-0" />
                  )
                ) : (
                  <CheckCircle2 className="w-12 h-12 text-indigo-600 dark:text-indigo-400 shrink-0" />
                )}
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {test.scoresPublished
                      ? submittedResult.passed
                        ? 'Proctored Screening Passed'
                        : 'Below Passing Cutoff'
                      : 'Assessment Submitted Successfully'}
                  </h3>
                  {test.scoresPublished ? (
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                      Company: <strong>{companyName}</strong> · Score:{' '}
                      <span className="font-mono font-bold text-emerald-700 dark:text-[#34D562]">
                        {submittedResult.scorePct}%
                      </span>{' '}
                      ({submittedResult.correct}/{test.questions.length} correct · Cutoff:{' '}
                      {test.passingPercentage}%)
                    </p>
                  ) : (
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                      Company: <strong>{companyName}</strong> · Marks and shortlist status will appear once
                      released by the Company or Admin.
                    </p>
                  )}
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Proctoring Warnings Saved to DB (Visible to TPO):{' '}
                    <strong className="text-rose-600 dark:text-rose-400">
                      {submittedResult.proctoring.totalViolations} total
                    </strong>{' '}
                    (Tab: {submittedResult.proctoring.tabWarnings} · Voice dB:{' '}
                    {submittedResult.proctoring.voiceWarnings} · Fullscreen:{' '}
                    {submittedResult.proctoring.fullscreenWarnings})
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
