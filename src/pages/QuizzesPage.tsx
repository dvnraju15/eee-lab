import React, { useEffect, useState } from 'react';
import { Check, X, RotateCcw, Award } from 'lucide-react';
import { QUIZ_BANK } from '../data/projectsAndApps';
import { EXPERIMENTS_CATALOG } from '../data/experiments';
import { useAuth } from '../contexts/AuthContext';
import { QuizQuestion } from '../types/eee';

interface QuizzesPageProps {
  initialSubject?: string;
  onRequireAuth: () => void;
}

export const QuizzesPage: React.FC<QuizzesPageProps> = ({ initialSubject = 'All', onRequireAuth }) => {
  const { user, customQuizzes, quizAttempts, recordQuizAttempt } = useAuth();

  const experimentQuestions: QuizQuestion[] = EXPERIMENTS_CATALOG.flatMap((e) => e.knowledgeCheck);
  const allQuestions: QuizQuestion[] = [...QUIZ_BANK, ...experimentQuestions, ...customQuizzes];

  const subjects = ['All', ...Array.from(new Set(allQuestions.map((q) => q.subject)))];
  const [selectedSubject, setSelectedSubject] = useState<string>(
    subjects.includes(initialSubject) ? initialSubject : 'All',
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  useEffect(() => {
    if (initialSubject && subjects.includes(initialSubject)) {
      setSelectedSubject(initialSubject);
    }
  }, [initialSubject]);

  const activeQuestions = allQuestions.filter(
    (q) => selectedSubject === 'All' || q.subject === selectedSubject,
  );

  const answeredCount = activeQuestions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = activeQuestions.filter((q) => answers[q.id] === q.correctIndex).length;

  const handleReset = () => {
    setAnswers({});
    setSavedBanner(null);
  };

  const handleSaveAttempt = async () => {
    if (!user || !user.emailVerified) {
      onRequireAuth();
      return;
    }
    const quizTitle = selectedSubject === 'All' ? 'Comprehensive EEE Practice' : `${selectedSubject} Quiz`;
    await recordQuizAttempt(
      `quiz-${selectedSubject.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      quizTitle,
      selectedSubject,
      correctCount,
      activeQuestions.length,
    );
    setSavedBanner(`Saved score ${correctCount}/${activeQuestions.length} to your student profile.`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-medium text-blue-700 mb-1">Stress-Free Practical Self-Testing</p>
          <h1 className="text-3xl font-semibold text-slate-900">Knowledge Testing & Subject Quizzes</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Practise subject-wise and experiment-based multiple-choice questions with instant explanations and cloud score tracking.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-xs font-mono text-slate-700 bg-white border border-slate-200 px-3.5 py-2 rounded-lg tabular-nums">
            Score: <strong>{correctCount}</strong> / {activeQuestions.length} ({answeredCount} answered)
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Subject Filter Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {subjects.map((subj) => (
          <button
            key={subj}
            type="button"
            onClick={() => {
              setSelectedSubject(subj);
              setAnswers({});
              setSavedBanner(null);
            }}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
              selectedSubject === subj
                ? 'bg-[#09142B] text-white border-[#09142B]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
            }`}
          >
            {subj}
          </button>
        ))}
      </div>

      {/* Save Score Action */}
      {answeredCount > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="text-sm text-slate-700">
            Answered <strong className="tabular-nums">{answeredCount}</strong> of{' '}
            <strong className="tabular-nums">{activeQuestions.length}</strong> questions ·{' '}
            <strong className="text-blue-700 tabular-nums">
              {Math.round((correctCount / activeQuestions.length) * 100)}%
            </strong>{' '}
            accuracy
          </div>
          <button
            type="button"
            onClick={() => void handleSaveAttempt()}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <Award className="w-4 h-4" />
            <span>Save Score to Dashboard</span>
          </button>
        </div>
      )}

      {savedBanner && (
        <div className="p-3.5 rounded-lg bg-blue-50 border border-blue-200 text-xs font-medium text-blue-900">
          {savedBanner}
        </div>
      )}

      {/* Question Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {activeQuestions.map((q, idx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="text-xs text-slate-500">
                  Question {idx + 1} · {q.subject}
                </div>
                <h2 className="text-base font-semibold text-slate-900 leading-snug">{q.question}</h2>

                <div className="space-y-2 pt-1">
                  {q.options.map((opt, oIdx) => {
                    const selected = picked === oIdx;
                    const correctOpt = oIdx === q.correctIndex;
                    let cls = 'bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-400';
                    if (isAnswered) {
                      if (correctOpt) cls = 'bg-emerald-50 border-emerald-300 text-emerald-950 font-medium';
                      else if (selected) cls = 'bg-red-50 border-red-300 text-red-900';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs transition-colors cursor-pointer flex items-center justify-between gap-2 ${cls}`}
                      >
                        <span>{opt}</span>
                        {isAnswered && correctOpt && <Check className="w-4 h-4 text-emerald-700 shrink-0" />}
                        {isAnswered && selected && !correctOpt && <X className="w-4 h-4 text-red-700 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {isAnswered && (
                <div className={`p-3 rounded-lg text-xs leading-relaxed ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-slate-50 text-slate-700'}`}>
                  <strong>{isCorrect ? 'Correct:' : 'Explanation:'}</strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Recent Saved Attempts */}
      {quizAttempts.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <h2 className="text-base font-semibold text-slate-900">Your Recent Saved Quiz Scores</h2>
          <div className="divide-y divide-slate-100">
            {quizAttempts.slice(0, 6).map((att) => (
              <div key={att.id} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <span className="font-medium text-slate-900">{att.quizTitle}</span>
                  <span className="text-slate-400 mx-2">·</span>
                  <span className="text-slate-500">{att.subject}</span>
                </div>
                <div className="font-mono font-semibold text-blue-700 tabular-nums">
                  {att.score} / {att.totalQuestions}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
