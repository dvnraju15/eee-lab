import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, HelpCircle, Check, X } from 'lucide-react';
import { ExperimentItem, LabModule } from '../types/eee';
import { EXPERIMENTS_CATALOG } from '../data/experiments';
import { useAuth } from '../contexts/AuthContext';
import { SchematicSvg } from '../components/SchematicSvg';
import { InteractiveLabWidget } from '../components/InteractiveLabWidget';

interface VirtualLabPageProps {
  initialExperimentId?: string;
  onRequireAuth: () => void;
}

const MODULES: LabModule[] = [
  'Basic Electrical',
  'Electronics',
  'Electrical Machines',
  'Power Electronics',
];

export const VirtualLabPage: React.FC<VirtualLabPageProps> = ({
  initialExperimentId,
  onRequireAuth,
}) => {
  const { user, profile, customExperiments, toggleCompletedExperiment, recordRecentlyViewed } = useAuth();
  const allExperiments = [...EXPERIMENTS_CATALOG, ...customExperiments];

  const initialExp =
    allExperiments.find((e) => e.id === initialExperimentId) || allExperiments[0];

  const [selectedModule, setSelectedModule] = useState<LabModule>(initialExp.module);
  const [activeExp, setActiveExp] = useState<ExperimentItem>(initialExp);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    if (initialExperimentId) {
      const found = allExperiments.find((e) => e.id === initialExperimentId);
      if (found) {
        setSelectedModule(found.module);
        setActiveExp(found);
        setAnswers({});
      }
    }
  }, [initialExperimentId]);

  const moduleExperiments = allExperiments.filter((e) => e.module === selectedModule);

  const handleSelectExperiment = (exp: ExperimentItem) => {
    setActiveExp(exp);
    setAnswers({});
    void recordRecentlyViewed(`Lab: ${exp.title}`);
  };

  const isCompleted = profile?.completedExperiments.includes(activeExp.id) ?? false;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-medium text-blue-700 mb-1">Hands-On Virtual Bench · 4 Core Modules</p>
          <h1 className="text-3xl font-semibold text-slate-900">Virtual Electrical Laboratory</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Every experiment includes circuit schematics, step-by-step wiring procedures, interactive live physics controls, expected observations, and knowledge-check questions.
          </p>
        </div>

        {/* Module Segmented Tabs */}
        <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 shrink-0">
          {MODULES.map((mod) => (
            <button
              key={mod}
              type="button"
              onClick={() => {
                setSelectedModule(mod);
                const first = allExperiments.find((e) => e.module === mod);
                if (first) handleSelectExperiment(first);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                selectedModule === mod
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {mod}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Experiment Directory */}
        <div className="lg:col-span-4 space-y-2">
          <div className="text-xs font-medium text-slate-500 px-1 mb-2">
            {selectedModule} ({moduleExperiments.length} Experiments)
          </div>
          {moduleExperiments.map((exp) => {
            const active = exp.id === activeExp.id;
            const done = profile?.completedExperiments.includes(exp.id);
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => handleSelectExperiment(exp)}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                  active
                    ? 'bg-[#09142B] text-white border-[#09142B]'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold">{exp.title}</div>
                  <p className={`text-xs mt-1 line-clamp-2 ${active ? 'text-slate-300' : 'text-slate-600'}`}>
                    {exp.objective}
                  </p>
                </div>
                {done ? (
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${active ? 'text-sky-300' : 'text-blue-700'}`} />
                ) : (
                  <Circle className={`w-4 h-4 shrink-0 mt-0.5 ${active ? 'text-slate-600' : 'text-slate-300'}`} />
                )}
              </button>
            );
          })}
        </div>

        {/* Full 9-Part Experiment Workspace */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            {/* 1. Experiment Name & 2. Objective */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <div className="text-xs text-slate-500 mb-1">
                  {activeExp.module} · Virtual Laboratory Sheet
                </div>
                <h2 className="text-2xl font-semibold text-slate-900">{activeExp.title}</h2>
                <p className="text-sm text-slate-700 mt-2">
                  <strong>Objective:</strong> {activeExp.objective}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!user || !user.emailVerified) {
                    onRequireAuth();
                    return;
                  }
                  void toggleCompletedExperiment(activeExp.id);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isCompleted
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isCompleted ? 'Completed' : 'Mark Completed'}</span>
              </button>
            </div>

            {/* 3. Required Components & 4. Circuit Diagram */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-6 space-y-2.5">
                <h3 className="text-sm font-semibold text-slate-900">Required Components</h3>
                <ul className="space-y-1.5 text-sm text-slate-600">
                  {activeExp.components.map((c, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-blue-700 font-mono text-xs mt-1">0{idx + 1}.</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-6">
                <h3 className="text-sm font-semibold text-slate-900 mb-2">Circuit Diagram</h3>
                {activeExp.diagramUrl ? (
                  <img
                    src={activeExp.diagramUrl}
                    alt={`${activeExp.title} diagram`}
                    referrerPolicy="no-referrer"
                    className="w-full h-44 object-cover rounded-lg border border-slate-200"
                  />
                ) : (
                  <SchematicSvg kind={activeExp.diagramKey} className="w-full h-44" />
                )}
              </div>
            </div>

            {/* Interactive Simulation Widget */}
            {activeExp.interactivePreset && (
              <InteractiveLabWidget preset={activeExp.interactivePreset} />
            )}

            {/* 5. Working Principle */}
            <div className="space-y-1.5">
              <h3 className="text-sm font-semibold text-slate-900">Working Principle</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{activeExp.workingPrinciple}</p>
            </div>

            {/* 6. Step-by-Step Explanation */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">Step-by-Step Procedure</h3>
              <ol className="space-y-2 text-sm text-slate-700">
                {activeExp.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-blue-700 mt-0.5 tabular-nums">
                      Step {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* 7. Expected Observations & 8. Results & Applications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-slate-900">Expected Observations</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{activeExp.expectedObservations}</p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-slate-900">Results & Real Applications</h3>
                <ul className="space-y-1 text-sm text-slate-600">
                  {activeExp.resultsAndApplications.map((app, i) => (
                    <li key={i}>• {app}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 9. Knowledge-Check Questions */}
            {activeExp.knowledgeCheck.length > 0 && (
              <div className="pt-5 border-t border-slate-100 space-y-4">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-blue-700" />
                  <h3 className="text-sm font-semibold text-slate-900">Experiment Knowledge Check</h3>
                </div>

                <div className="space-y-4">
                  {activeExp.knowledgeCheck.map((q, qIdx) => {
                    const picked = answers[q.id];
                    const isAnswered = picked !== undefined;
                    const isCorrect = picked === q.correctIndex;
                    return (
                      <div key={q.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                        <div className="text-sm font-medium text-slate-900">
                          Q{qIdx + 1}. {q.question}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, oIdx) => {
                            const selected = picked === oIdx;
                            const correctChoice = oIdx === q.correctIndex;
                            let style = 'bg-white border-slate-200 text-slate-700 hover:border-blue-400';
                            if (isAnswered) {
                              if (correctChoice) style = 'bg-emerald-50 border-emerald-300 text-emerald-900 font-medium';
                              else if (selected) style = 'bg-red-50 border-red-300 text-red-900';
                            }
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                                className={`text-left px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer flex items-center justify-between gap-2 ${style}`}
                              >
                                <span>{opt}</span>
                                {isAnswered && correctChoice && <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />}
                                {isAnswered && selected && !correctChoice && <X className="w-3.5 h-3.5 text-red-700 shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                        {isAnswered && (
                          <div className={`text-xs leading-relaxed ${isCorrect ? 'text-emerald-800' : 'text-slate-700'}`}>
                            <strong>{isCorrect ? 'Correct:' : 'Explanation:'}</strong> {q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
