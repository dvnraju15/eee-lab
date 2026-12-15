import React, { useEffect, useState } from 'react';
import { ArrowRight, Bookmark, Check, FlaskConical, HelpCircle } from 'lucide-react';
import { AcademicYear, AppRoute, SubjectItem } from '../types/eee';
import { SUBJECTS_CATALOG } from '../data/curriculum';
import { EXPERIMENTS_CATALOG } from '../data/experiments';
import { useAuth } from '../contexts/AuthContext';
import { SchematicSvg } from '../components/SchematicSvg';
import { LearnFromZeroView } from '../components/LearnFromZeroView';

interface CurriculumPageProps {
  initialYear?: AcademicYear;
  onNavigate: (route: AppRoute, context?: { experimentId?: string; quizSubject?: string }) => void;
  onRequireAuth: () => void;
}

const YEARS: AcademicYear[] = ['First Year', 'Second Year', 'Third Year', 'Fourth Year'];

export const CurriculumPage: React.FC<CurriculumPageProps> = ({
  initialYear = 'First Year',
  onNavigate,
  onRequireAuth,
}) => {
  const { user, profile, customSubjects, toggleSavedLesson, recordRecentlyViewed } = useAuth();
  const [selectedYear, setSelectedYear] = useState<AcademicYear>(initialYear);
  const [firstYearMode, setFirstYearMode] = useState<'zero' | 'syllabus'>('zero');
  const allSubjects = [...SUBJECTS_CATALOG, ...customSubjects];
  const yearSubjects = allSubjects.filter((s) => s.year === selectedYear);
  const [activeSubject, setActiveSubject] = useState<SubjectItem>(yearSubjects[0] || allSubjects[0]);

  useEffect(() => {
    setSelectedYear(initialYear);
  }, [initialYear]);

  useEffect(() => {
    const first = allSubjects.find((s) => s.year === selectedYear);
    if (first && activeSubject.year !== selectedYear) {
      setActiveSubject(first);
    }
  }, [selectedYear]);

  const handleSelectSubject = (sub: SubjectItem) => {
    setActiveSubject(sub);
    void recordRecentlyViewed(`Subject: ${sub.title}`);
  };

  const isSaved = profile?.savedLessons.includes(activeSubject.id) ?? false;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-medium text-blue-700 mb-1">B.Tech EEE Academic Roadmap</p>
          <h1 className="text-3xl font-semibold text-slate-900">Year-Wise Practical Curriculum</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            {selectedYear === 'First Year'
              ? 'Start with "Learn EEE from Zero" for friendly step-by-step foundations, or explore the 6 B.Tech First Year subject workbenches.'
              : 'Select your academic year and explore interactive subject workbenches with bench demonstrations, formulas, linked lab experiments, and real-world applications.'}
          </p>
        </div>

        {/* Year Switcher */}
        <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 shrink-0">
          {YEARS.map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setSelectedYear(yr)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                selectedYear === yr
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {yr}
            </button>
          ))}
        </div>
      </div>

      {selectedYear === 'First Year' && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setFirstYearMode('zero')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                firstYearMode === 'zero' ? 'bg-[#09142B] text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Learn EEE from Zero (12 Modules)
            </button>
            <button
              type="button"
              onClick={() => setFirstYearMode('syllabus')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                firstYearMode === 'syllabus' ? 'bg-[#09142B] text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Year 1 Subject Workbenches ({yearSubjects.length})
            </button>
          </div>
          <span className="text-xs text-slate-500">
            Beginner-friendly lessons, real component visuals & interactive demos
          </span>
        </div>
      )}

      {selectedYear === 'First Year' && firstYearMode === 'zero' ? (
        <LearnFromZeroView onNavigate={onNavigate} />
      ) : (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Subject Selector List */}
        <div className="lg:col-span-4 space-y-2">
          <div className="text-xs font-medium text-slate-500 px-1 mb-2">
            {selectedYear} Subjects ({yearSubjects.length})
          </div>
          {yearSubjects.map((sub) => {
            const active = sub.id === activeSubject.id;
            const saved = profile?.savedLessons.includes(sub.id);
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => handleSelectSubject(sub)}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#09142B] text-white border-[#09142B]'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">{sub.title}</span>
                  {saved && (
                    <Bookmark className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-sky-300' : 'text-blue-700'}`} />
                  )}
                </div>
                <p className={`text-xs mt-1 line-clamp-2 ${active ? 'text-slate-300' : 'text-slate-600'}`}>
                  {sub.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Interactive Subject Workbench */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <div className="text-xs text-slate-500 mb-1">
                {activeSubject.year} · Practical Learning Workbench
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">{activeSubject.title}</h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{activeSubject.summary}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                if (!user || !user.emailVerified) {
                  onRequireAuth();
                  return;
                }
                void toggleSavedLesson(activeSubject.id);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isSaved
                  ? 'bg-blue-50 text-blue-800 border-blue-200'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {isSaved ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
              <span>{isSaved ? 'Saved Lesson' : 'Save Lesson'}</span>
            </button>
          </div>

          {/* Practical Lab Focus & Diagram */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">Practical Lab Focus</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{activeSubject.practicalFocus}</p>
            </div>
            <div className="md:col-span-5">
              <SchematicSvg
                kind={
                  activeSubject.diagramType === 'machine'
                    ? 'motor'
                    : activeSubject.diagramType === 'power'
                      ? 'transformer'
                      : activeSubject.diagramType === 'digital'
                        ? 'transistor'
                        : 'ohms-law'
                }
                className="w-full h-32"
              />
            </div>
          </div>

          {/* Interactive Practical Lessons */}
          {activeSubject.lessons.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-900">Practical Lessons & Demonstrations</h3>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl">
                {activeSubject.lessons.map((lesson, idx) => (
                  <div key={idx} className="p-5 space-y-2.5">
                    <div className="text-sm font-semibold text-slate-900">
                      0{idx + 1}. {lesson.title}
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      <strong>Core Principle:</strong> {lesson.keyTakeaway}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      <strong>Bench Demonstration:</strong> {lesson.practicalDemo}
                    </p>
                    {lesson.formula && (
                      <div className="pt-1">
                        <span className="inline-block font-mono text-xs text-blue-800 bg-blue-50 px-3 py-1 rounded-md">
                          {lesson.formula}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Real-World Applications */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-900">Real-World Engineering Applications</h3>
            <div className="text-sm text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
              {activeSubject.applications.map((app, i) => (
                <span key={i}>
                  {i > 0 && <span className="mr-3 text-slate-300">·</span>}
                  {app}
                </span>
              ))}
            </div>
          </div>

          {/* Linked Virtual Lab Experiments & Quiz */}
          <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {activeSubject.linkedExperimentIds.map((expId) => {
                const exp = EXPERIMENTS_CATALOG.find((e) => e.id === expId);
                if (!exp) return null;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => onNavigate('virtual-lab', { experimentId: exp.id })}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#09142B] text-white text-xs font-medium rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <FlaskConical className="w-3.5 h-3.5 text-sky-300" />
                    <span>Lab: {exp.title}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('quizzes', { quizSubject: activeSubject.title })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 text-slate-700 text-xs font-medium rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-blue-700" />
              <span>Practice Subject Quiz</span>
            </button>
          </div>
        </div>
      </div>
      )}
    </div>
  );
};
