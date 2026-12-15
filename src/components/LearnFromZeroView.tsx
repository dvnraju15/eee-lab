import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  HelpCircle,
  Lightbulb,
  PlayCircle,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import {
  FIRST_YEAR_COMPONENTS_GUIDE,
  LEARN_FROM_ZERO_MODULES,
  LearningLevel,
  ZeroModule,
} from '../data/learnFromZero';
import { FirstYearModuleDemo, ZeroComponentRealVisual } from './FirstYearDiagrams';
import { AppRoute } from '../types/eee';
import { useAuth } from '../contexts/AuthContext';

interface LearnFromZeroViewProps {
  onNavigate: (route: AppRoute, context?: { experimentId?: string; quizSubject?: string }) => void;
}

const STORAGE_COMPLETED_KEY = 'eee_zero_completed_modules_v1';
const STORAGE_QUIZ_SCORES_KEY = 'eee_zero_quiz_scores_v1';

export const LearnFromZeroView: React.FC<LearnFromZeroViewProps> = ({ onNavigate }) => {
  const { user, profile, toggleSavedLesson, recordRecentlyViewed, recordQuizAttempt } = useAuth();
  const [subTab, setSubTab] = useState<'modules' | 'components'>('modules');
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [level, setLevel] = useState<LearningLevel>('beginner');
  const [componentFilter, setComponentFilter] = useState<string>('All');

  // Practice question reveal states
  const [shownHints, setShownHints] = useState<Record<number, boolean>>({});
  const [shownAnswers, setShownAnswers] = useState<Record<number, boolean>>({});

  // Module quiz states
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Local + synced progress tracking
  const [completedModules, setCompletedModules] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_COMPLETED_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [quizScores, setQuizScores] = useState<Record<string, { score: number; total: number }>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_QUIZ_SCORES_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  // Merge Firestore savedLessons prefixed with zero- if signed in
  useEffect(() => {
    if (!profile?.savedLessons) return;
    const cloudZeros = profile.savedLessons.filter((id) => id.startsWith('zero-'));
    if (cloudZeros.length > 0) {
      setCompletedModules((prev) => {
        const merged = Array.from(new Set([...prev, ...cloudZeros]));
        try {
          localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(merged));
        } catch {
          // ignore storage quota errors
        }
        return merged;
      });
    }
  }, [profile?.savedLessons]);

  const activeModule: ZeroModule | null = activeModuleId
    ? LEARN_FROM_ZERO_MODULES.find((m) => m.id === activeModuleId) || null
    : null;

  const startModule = (mod: ZeroModule) => {
    setActiveModuleId(mod.id);
    setShownHints({});
    setShownAnswers({});
    setQuizAnswers({});
    setQuizSubmitted(false);
    void recordRecentlyViewed(`Zero Module ${mod.number}: ${mod.title}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleCompleteModule = (modId: string) => {
    setCompletedModules((prev) => {
      const exists = prev.includes(modId);
      const next = exists ? prev.filter((x) => x !== modId) : [...prev, modId];
      try {
        localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
    if (user && user.emailVerified) {
      void toggleSavedLesson(modId);
    }
  };

  const markCompleteOnly = (modId: string) => {
    if (!completedModules.includes(modId)) {
      toggleCompleteModule(modId);
    }
  };

  const completedCount = LEARN_FROM_ZERO_MODULES.filter((m) => completedModules.includes(m.id)).length;
  const progressPct = Math.round((completedCount / LEARN_FROM_ZERO_MODULES.length) * 100);

  const handleSubmitModuleQuiz = (mod: ZeroModule) => {
    setQuizSubmitted(true);
    let score = 0;
    mod.quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) score += 1;
    });
    const nextScores = { ...quizScores, [mod.id]: { score, total: mod.quiz.length } };
    setQuizScores(nextScores);
    try {
      localStorage.setItem(STORAGE_QUIZ_SCORES_KEY, JSON.stringify(nextScores));
    } catch {
      // ignore
    }
    if (score >= 2) {
      markCompleteOnly(mod.id);
    }
    if (user && user.emailVerified) {
      void recordQuizAttempt(mod.id, `${mod.title} (Zero Check)`, 'First Year - Learn from Zero', score, mod.quiz.length);
    }
  };

  const filteredComponents =
    componentFilter === 'All'
      ? FIRST_YEAR_COMPONENTS_GUIDE
      : FIRST_YEAR_COMPONENTS_GUIDE.filter((c) => c.category === componentFilter);

  // MODULE DETAIL WORKSPACE
  if (activeModule) {
    const modIndex = LEARN_FROM_ZERO_MODULES.findIndex((m) => m.id === activeModule.id);
    const prevMod = modIndex > 0 ? LEARN_FROM_ZERO_MODULES[modIndex - 1] : null;
    const nextMod = modIndex < LEARN_FROM_ZERO_MODULES.length - 1 ? LEARN_FROM_ZERO_MODULES[modIndex + 1] : null;
    const isCompleted = completedModules.includes(activeModule.id);
    const moduleComponents = FIRST_YEAR_COMPONENTS_GUIDE.filter((c) => activeModule.componentIds.includes(c.id));

    return (
      <div className="space-y-8">
        {/* Top Module Header & Level Selector */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setActiveModuleId(null)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All 12 Modules</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => toggleCompleteModule(activeModule.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  isCompleted
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-2 border-b border-slate-100 pb-5">
            <div className="text-xs font-mono text-blue-700 tabular-nums">
              Learn EEE from Zero · Module {String(activeModule.number).padStart(2, '0')} of 12 · {activeModule.estimatedMinutes} min
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">{activeModule.title}</h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">{activeModule.tagline}</p>
          </div>

          {/* 3 Learning Levels Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div>
              <div className="text-xs font-semibold text-slate-900">Choose Your Comfort Level</div>
              <div className="text-xs text-slate-600">
                Switch anytime between zero-background basics, worked calculations, or deeper engineering design.
              </div>
            </div>
            <div className="flex gap-1 p-1 bg-white border border-slate-200 rounded-lg shrink-0">
              {(
                [
                  { id: 'beginner', label: 'Beginner' },
                  { id: 'intermediate', label: 'Intermediate' },
                  { id: 'advanced', label: 'Advanced' },
                ] as const
              ).map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setLevel(lvl.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    level === lvl.id
                      ? 'bg-[#09142B] text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>

          {/* Simple Definition + Easy English */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-5 bg-blue-50/70 border border-blue-100 rounded-xl p-5 space-y-2">
              <div className="text-xs font-semibold text-blue-800">Simple Definition</div>
              <p className="text-sm font-medium text-slate-900 leading-relaxed">
                {activeModule.simpleDefinition}
              </p>
            </div>
            <div className="md:col-span-7 space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">Explanation in Easy English</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{activeModule.easyEnglish}</p>
            </div>
          </div>

          {/* Interactive Visual Diagram & Demonstration */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-900">Visual Diagram & Interactive Demonstration</h3>
            <FirstYearModuleDemo demoKey={activeModule.demoKey} />
          </div>

          {/* Real-Life Example + How It Works + Practical Application */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-1.5">
              <div className="text-xs font-semibold text-blue-700">Real-Life Example</div>
              <p className="text-xs text-slate-700 leading-relaxed">{activeModule.realLifeExample}</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-1.5">
              <div className="text-xs font-semibold text-blue-700">How It Works</div>
              <p className="text-xs text-slate-700 leading-relaxed">{activeModule.howItWorks}</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-1.5">
              <div className="text-xs font-semibold text-blue-700">Practical Application</div>
              <p className="text-xs text-slate-700 leading-relaxed">{activeModule.practicalApplication}</p>
            </div>
          </div>

          {/* Selected Level Deep-Dive */}
          <div className="border border-slate-200 rounded-xl p-6 space-y-3 bg-white">
            <div className="text-xs font-semibold text-blue-700">
              {level === 'beginner' && 'Level 1 · Beginner (Explained From Zero)'}
              {level === 'intermediate' && 'Level 2 · Intermediate (Calculations & Circuit Examples)'}
              {level === 'advanced' && 'Level 3 · Advanced (Detailed Engineering Concepts)'}
            </div>

            {level === 'beginner' && (
              <>
                <h3 className="text-base font-semibold text-slate-900">{activeModule.levels.beginner.heading}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{activeModule.levels.beginner.explanation}</p>
                <ul className="space-y-1.5 text-xs text-slate-700 pt-1">
                  {activeModule.levels.beginner.keyPoints.map((pt, i) => (
                    <li key={i}>• {pt}</li>
                  ))}
                </ul>
              </>
            )}

            {level === 'intermediate' && (
              <>
                <h3 className="text-base font-semibold text-slate-900">{activeModule.levels.intermediate.heading}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{activeModule.levels.intermediate.explanation}</p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs text-slate-800 leading-relaxed font-medium">
                  {activeModule.levels.intermediate.workedExample}
                </div>
                <p className="text-xs text-blue-800">
                  <strong>Bench Tip:</strong> {activeModule.levels.intermediate.circuitTip}
                </p>
              </>
            )}

            {level === 'advanced' && (
              <>
                <h3 className="text-base font-semibold text-slate-900">{activeModule.levels.advanced.heading}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{activeModule.levels.advanced.explanation}</p>
                <ul className="space-y-1.5 text-xs text-slate-700 pt-1">
                  {activeModule.levels.advanced.engineeringInsights.map((pt, i) => (
                    <li key={i}>• {pt}</li>
                  ))}
                </ul>
                <div className="flex items-start gap-2 text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg p-3">
                  <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>{activeModule.levels.advanced.designCaution}</span>
                </div>
              </>
            )}
          </div>

          {/* Concept First -> Formula After */}
          <div className="bg-[#09142B] text-white rounded-xl p-6 space-y-3">
            <div className="text-xs font-semibold text-sky-300">Concept First → Formula Next</div>
            <p className="text-sm text-slate-200 leading-relaxed">
              {activeModule.conceptBeforeFormula.conceptFirst}
            </p>
            {activeModule.conceptBeforeFormula.formula && (
              <div className="pt-1">
                <div className="inline-block font-mono text-sm font-semibold text-amber-300 bg-slate-900 border border-slate-700 px-4 py-2 rounded-lg">
                  {activeModule.conceptBeforeFormula.formula}
                </div>
              </div>
            )}
            {activeModule.conceptBeforeFormula.symbolMeanings && (
              <ul className="space-y-1 text-xs text-slate-300 pt-1">
                {activeModule.conceptBeforeFormula.symbolMeanings.map((sym, idx) => (
                  <li key={idx}>• {sym}</li>
                ))}
              </ul>
            )}
          </div>

          {/* Every Technical Term Explained */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">Every Technical Term Explained Simply</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeModule.termsExplained.map((item) => (
                <div key={item.term} className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="text-xs font-semibold text-slate-900">{item.term}</div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.meaning}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Real-Life Components Used in This Module */}
          {moduleComponents.length > 0 && (
            <div className="space-y-4 pt-2 border-t border-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">Real-Life Components Used Here</h3>
                  <p className="text-xs text-slate-600">
                    What each real part looks like, how it works, where it works, and how you use it in 1st-year labs.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('simulator')}
                  className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer whitespace-nowrap"
                >
                  Open Live Circuit Simulator →
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {moduleComponents.map((comp) => (
                  <div key={comp.id} className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold text-slate-900">{comp.name}</h4>
                      <span className="text-[11px] text-slate-500">{comp.category}</span>
                    </div>
                    <ZeroComponentRealVisual visualKey={comp.visualKey} className="w-full h-32" />
                    <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
                      <p><strong>How it works:</strong> {comp.howItWorks}</p>
                      <p><strong>Where it works:</strong> {comp.whereItWorks.join('; ')}.</p>
                      <p className="text-blue-900 bg-blue-50 p-2.5 rounded-lg">
                        <strong>Use in 1st Year:</strong> {comp.firstYearUse}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Three Practice Questions */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-blue-700" />
              <h3 className="text-base font-semibold text-slate-900">3 Practice Questions (Try Before Checking!)</h3>
            </div>
            <div className="space-y-3">
              {activeModule.practiceQuestions.map((pq, idx) => (
                <div key={idx} className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-2.5">
                  <div className="text-xs font-semibold text-slate-900">
                    Practice {idx + 1}. {pq.question}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setShownHints((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                      className="px-3 py-1 rounded-md text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      {shownHints[idx] ? 'Hide Hint' : 'Show Hint'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShownAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                      className="px-3 py-1 rounded-md text-xs font-medium bg-blue-700 text-white hover:bg-blue-800 cursor-pointer"
                    >
                      {shownAnswers[idx] ? 'Hide Solution' : 'Check Answer'}
                    </button>
                  </div>
                  {shownHints[idx] && (
                    <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
                      <strong>Hint:</strong> {pq.hint}
                    </p>
                  )}
                  {shownAnswers[idx] && (
                    <p className="text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg p-2.5">
                      <strong>Answer:</strong> {pq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Short Knowledge-Check Quiz */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-blue-700" />
                <h3 className="text-base font-semibold text-slate-900">Short Knowledge-Check Quiz</h3>
              </div>
              {quizScores[activeModule.id] && (
                <span className="text-xs font-mono text-blue-700 tabular-nums">
                  Last Score: {quizScores[activeModule.id].score}/{quizScores[activeModule.id].total}
                </span>
              )}
            </div>

            <div className="space-y-4">
              {activeModule.quiz.map((q, qIdx) => {
                const chosen = quizAnswers[q.id];
                return (
                  <div key={q.id} className="border border-slate-200 rounded-xl p-5 space-y-3 bg-white">
                    <div className="text-sm font-medium text-slate-900">
                      Q{qIdx + 1}. {q.question}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const selected = chosen === optIdx;
                        const isRight = quizSubmitted && optIdx === q.correctIndex;
                        const isWrongSelected = quizSubmitted && selected && optIdx !== q.correctIndex;
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                            className={`text-left px-3.5 py-2.5 rounded-lg text-xs border transition-colors cursor-pointer ${
                              isRight
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold'
                                : isWrongSelected
                                  ? 'bg-red-50 border-red-400 text-red-900'
                                  : selected
                                    ? 'bg-blue-50 border-blue-600 text-blue-900 font-semibold'
                                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg">
                        <strong>Explanation:</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              {!quizSubmitted ? (
                <button
                  type="button"
                  onClick={() => handleSubmitModuleQuiz(activeModule)}
                  className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-lg cursor-pointer"
                >
                  Check Quiz Answers
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-semibold text-slate-900 tabular-nums">
                    Result: {quizScores[activeModule.id]?.score ?? 0} / {activeModule.quiz.length} Correct
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setQuizAnswers({});
                      setQuizSubmitted(false);
                    }}
                    className="px-4 py-2 text-xs font-medium border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Retake Quiz
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2">
                {prevMod && (
                  <button
                    type="button"
                    onClick={() => startModule(prevMod)}
                    className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-medium border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Module {prevMod.number}</span>
                  </button>
                )}
                {nextMod && (
                  <button
                    type="button"
                    onClick={() => startModule(nextMod)}
                    className="inline-flex items-center gap-1 px-4 py-2 text-xs font-semibold bg-[#09142B] text-white rounded-lg hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                  >
                    <span>Next: Module {nextMod.number}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // OVERVIEW ROADMAP + REAL COMPONENTS GUIDE
  return (
    <div className="space-y-8">
      {/* Friendly Banner & Progress Tracker */}
      <div className="bg-[#09142B] text-white rounded-xl p-6 sm:p-8 border border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>First Year B.Tech Beginner Track · No Prior Knowledge Required</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Learn EEE from Zero</h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
              Start with zero stress. Every topic introduces the big idea in simple English with real-life examples, visual animations, real component diagrams, 3 learning levels, practice questions, and quick quizzes—before showing formulas.
            </p>
          </div>

          <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">Your 1st-Year Progress</span>
              <span className="font-mono font-bold text-sky-300 tabular-nums">
                {completedCount} / 12 ({progressPct}%)
              </span>
            </div>
            <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-400 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="text-[11px] text-slate-400">
              {completedCount === 12
                ? 'All 12 foundational modules completed! You are ready for Virtual Lab and Year 2.'
                : 'Click "Start Learning" on any module below to begin step by step.'}
            </div>
          </div>
        </div>

        {/* Sub-view Switcher */}
        <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800">
            <button
              type="button"
              onClick={() => setSubTab('modules')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                subTab === 'modules' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>12-Module Guided Path</span>
            </button>
            <button
              type="button"
              onClick={() => setSubTab('components')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                subTab === 'components' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>1st-Year Real Components Guide ({FIRST_YEAR_COMPONENTS_GUIDE.length})</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('simulator')}
            className="text-xs font-semibold text-sky-300 hover:underline cursor-pointer whitespace-nowrap"
          >
            Try Hands-On Circuit Simulator →
          </button>
        </div>
      </div>

      {subTab === 'modules' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {LEARN_FROM_ZERO_MODULES.map((mod) => {
            const done = completedModules.includes(mod.id);
            const qScore = quizScores[mod.id];
            return (
              <div
                key={mod.id}
                className={`bg-white border rounded-xl p-6 flex flex-col justify-between transition-colors ${
                  done ? 'border-emerald-300 bg-emerald-50/15' : 'border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-blue-700 tabular-nums">
                      Module {String(mod.number).padStart(2, '0')} · {mod.estimatedMinutes} min
                    </span>
                    {done && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Done</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900">{mod.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{mod.tagline}</p>

                  <div className="text-xs text-slate-500 pt-1">
                    <strong>In short:</strong> {mod.simpleDefinition}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                    {qScore ? `Quiz: ${qScore.score}/${qScore.total}` : '3 Levels · Demo · Quiz'}
                  </span>
                  <button
                    type="button"
                    onClick={() => startModule(mod)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      done
                        ? 'bg-[#09142B] text-white hover:bg-slate-800'
                        : 'bg-blue-700 text-white hover:bg-blue-800'
                    }`}
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>{done ? 'Review Module' : 'Start Learning'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold text-slate-900">Real-Life Components for 1st-Year EEE</h3>
              <p className="text-sm text-slate-600">
                Every component name, real-life appearance alongside its circuit symbol, how it works, where it works in everyday life, and how you use it in 1st-year labs.
              </p>
            </div>
            <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 shrink-0">
              {['All', 'Electrical Component', 'Electronic Component', 'Machine & Lab Tool'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setComponentFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                    componentFilter === cat ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {cat === 'All' ? 'All Parts' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredComponents.map((comp) => (
              <div key={comp.id} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-medium text-blue-700">{comp.category}</div>
                    <h4 className="text-lg font-semibold text-slate-900">{comp.name}</h4>
                  </div>
                </div>

                <ZeroComponentRealVisual visualKey={comp.visualKey} className="w-full h-36" />

                <p className="text-sm font-medium text-slate-800">{comp.oneLineSummary}</p>

                <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
                  <div>
                    <strong className="text-slate-900">How It Works:</strong> {comp.howItWorks}
                  </div>
                  <div>
                    <strong className="text-slate-900">Where It Works (Real World):</strong>
                    <ul className="mt-1 space-y-1 text-slate-600">
                      {comp.whereItWorks.map((w, i) => (
                        <li key={i}>• {w}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 text-blue-900">
                    <strong>Use in 1st Year Lab:</strong> {comp.firstYearUse}
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-amber-900">
                    <strong>Beginner Safety Tip:</strong> {comp.safetyTip}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
