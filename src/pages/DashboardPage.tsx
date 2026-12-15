import React from 'react';
import {
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  Clock,
  FlaskConical,
  LogOut,
  Shield,
} from 'lucide-react';
import { AppRoute, StudentYearTrack } from '../types/eee';
import { useAuth } from '../contexts/AuthContext';
import { EXPERIMENTS_CATALOG } from '../data/experiments';
import { SUBJECTS_CATALOG } from '../data/curriculum';
import { PROJECTS_CATALOG } from '../data/projectsAndApps';

interface DashboardPageProps {
  onNavigate: (
    route: AppRoute,
    context?: { experimentId?: string; projectId?: string },
  ) => void;
  onRequireAuth: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate, onRequireAuth }) => {
  const {
    user,
    authReady,
    profile,
    quizAttempts,
    isAdmin,
    customExperiments,
    customSubjects,
    customProjects,
    updateAcademicYear,
    logout,
  } = useAuth();

  if (!authReady) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center text-sm text-slate-500">
        Loading your student workspace...
      </div>
    );
  }

  if (!user || !user.emailVerified || !profile) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4">
          <h1 className="text-2xl font-semibold text-slate-900">Student Learning Dashboard</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Sign in with your verified student account to track completed virtual experiments, saved lessons, project bookmarks, and quiz performance across sessions.
          </p>
          <button
            type="button"
            onClick={onRequireAuth}
            className="px-5 py-2.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Sign In or Create Free Account
          </button>
        </div>
      </div>
    );
  }

  const allExperiments = [...EXPERIMENTS_CATALOG, ...customExperiments];
  const allSubjects = [...SUBJECTS_CATALOG, ...customSubjects];
  const allProjects = [...PROJECTS_CATALOG, ...customProjects];

  const completedExps = allExperiments.filter((e) => profile.completedExperiments.includes(e.id));
  const savedSubjs = allSubjects.filter((s) => profile.savedLessons.includes(s.id));
  const bookmarkedProjs = allProjects.filter((p) => profile.bookmarkedProjects.includes(p.id));
  const recommendedExps = allExperiments
    .filter((e) => !profile.completedExperiments.includes(e.id))
    .slice(0, 4);

  const progressPct = Math.round((completedExps.length / Math.max(1, allExperiments.length)) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Welcome Header */}
      <div className="bg-[#09142B] text-white rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-sky-300">Student Learning Dashboard</p>
          <h1 className="text-2xl sm:text-3xl font-semibold">
            Welcome back, {profile.displayName}
          </h1>
          <p className="text-sm text-slate-300">
            Active Track: {profile.academicYear} · {user.email}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Academic Year Track"
            value={profile.academicYear}
            onChange={(e) => void updateAcademicYear(e.target.value as StudentYearTrack)}
            className="px-3 py-2 text-xs font-medium bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-sky-400 cursor-pointer"
          >
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
            <option value="Diploma">Diploma</option>
            <option value="Enthusiast">Enthusiast</option>
          </select>

          {isAdmin && (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Dashboard</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => void logout()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium rounded-lg cursor-pointer whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Progress KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Lab Completion</div>
          <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{progressPct}%</div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full mt-2.5 overflow-hidden">
            <div className="h-full bg-blue-700 rounded-full" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Completed Experiments</div>
          <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {completedExps.length} / {allExperiments.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Saved Lessons & Projects</div>
          <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {savedSubjs.length + bookmarkedProjs.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Quizzes Logged</div>
          <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{quizAttempts.length}</div>
        </div>
      </div>

      {/* Recommended & Completed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-blue-700" />
                <span>Recommended Next Experiments</span>
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('virtual-lab')}
                className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
              >
                All Labs
              </button>
            </div>
            {recommendedExps.length === 0 ? (
              <p className="text-sm text-slate-600">You have completed every virtual lab experiment in the catalog.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {recommendedExps.map((exp) => (
                  <div key={exp.id} className="py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500">{exp.module}</div>
                      <div className="text-sm font-medium text-slate-900 truncate">{exp.title}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('virtual-lab', { experimentId: exp.id })}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline shrink-0 cursor-pointer"
                    >
                      <span>Open</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-700" />
              <span>Completed Experiments</span>
            </h2>
            {completedExps.length === 0 ? (
              <p className="text-xs text-slate-500">
                No experiments marked completed yet. Open any Virtual Lab experiment and click "Mark Completed".
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {completedExps.map((exp) => (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => onNavigate('virtual-lab', { experimentId: exp.id })}
                    className="text-left p-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-300 cursor-pointer"
                  >
                    <div className="text-[11px] text-slate-500">{exp.module}</div>
                    <div className="text-xs font-semibold text-slate-900 truncate">{exp.title}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-blue-700" />
              <span>Quiz History</span>
            </h2>
            {quizAttempts.length === 0 ? (
              <p className="text-xs text-slate-500">Complete a subject quiz and save your score to build your record.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {quizAttempts.slice(0, 8).map((att) => (
                  <div key={att.id} className="py-2.5 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-medium text-slate-900">{att.quizTitle}</span>
                      <span className="text-slate-400 mx-2">·</span>
                      <span className="text-slate-500">{att.subject}</span>
                    </div>
                    <span className="font-mono font-semibold text-blue-700 tabular-nums">
                      {att.score} / {att.totalQuestions}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar: Saved Lessons, Bookmarked Projects, Recent, Categories */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-blue-700" />
              <span>Saved Lessons & Bookmarked Projects</span>
            </h2>

            {savedSubjs.length === 0 && bookmarkedProjs.length === 0 ? (
              <p className="text-xs text-slate-500">
                Bookmark subjects in Curriculum or hardware projects in Projects to pin them here.
              </p>
            ) : (
              <div className="space-y-2">
                {savedSubjs.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onNavigate('curriculum')}
                    className="w-full text-left p-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-300 cursor-pointer flex items-center justify-between"
                  >
                    <div>
                      <div className="text-[11px] text-slate-500">{s.year} Subject</div>
                      <div className="text-xs font-semibold text-slate-900">{s.title}</div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                ))}
                {bookmarkedProjs.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onNavigate('projects', { projectId: p.id })}
                    className="w-full text-left p-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-300 cursor-pointer flex items-center justify-between"
                  >
                    <div>
                      <div className="text-[11px] text-slate-500">{p.difficulty} Project</div>
                      <div className="text-xs font-semibold text-slate-900">{p.title}</div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-700" />
              <span>Recently Viewed Topics</span>
            </h2>
            {profile.recentlyViewed.length === 0 ? (
              <p className="text-xs text-slate-500">Topics you explore across Curriculum, Labs, Components, and Projects appear here.</p>
            ) : (
              <ul className="space-y-1.5 text-xs text-slate-700">
                {profile.recentlyViewed.slice(0, 8).map((item, i) => (
                  <li key={i} className="truncate">• {item}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="text-base font-semibold text-slate-900">Learning Categories</h2>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { label: 'Year-Wise Subjects', route: 'curriculum' as AppRoute },
                { label: 'Virtual Lab', route: 'virtual-lab' as AppRoute },
                { label: 'Circuit Simulator', route: 'simulator' as AppRoute },
                { label: 'Components Library', route: 'components' as AppRoute },
                { label: 'Engineering Projects', route: 'projects' as AppRoute },
                { label: 'Real-World Apps', route: 'applications' as AppRoute },
                { label: 'Subject Quizzes', route: 'quizzes' as AppRoute },
                { label: 'Global Search', route: 'search' as AppRoute },
              ].map((cat) => (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => onNavigate(cat.route)}
                  className="text-left px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-400 font-medium text-slate-800 cursor-pointer"
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
