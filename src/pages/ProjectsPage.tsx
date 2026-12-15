import React, { useEffect, useState } from 'react';
import { ArrowRight, Bookmark, Check, ShieldAlert } from 'lucide-react';
import { PROJECTS_CATALOG } from '../data/projectsAndApps';
import { ProjectDifficulty, ProjectItem } from '../types/eee';
import { useAuth } from '../contexts/AuthContext';

interface ProjectsPageProps {
  initialProjectId?: string;
  onRequireAuth: () => void;
}

const LEVELS: ('All' | ProjectDifficulty)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ initialProjectId, onRequireAuth }) => {
  const { user, profile, customProjects, toggleBookmarkedProject, recordRecentlyViewed } = useAuth();
  const allProjects = [...PROJECTS_CATALOG, ...customProjects];

  const [level, setLevel] = useState<'All' | ProjectDifficulty>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem>(
    allProjects.find((p) => p.id === initialProjectId) || allProjects[0],
  );

  useEffect(() => {
    if (initialProjectId) {
      const found = allProjects.find((p) => p.id === initialProjectId);
      if (found) setActiveProject(found);
    }
  }, [initialProjectId]);

  const filtered = allProjects.filter((p) => level === 'All' || p.difficulty === level);
  const isBookmarked = profile?.bookmarkedProjects.includes(activeProject.id) ?? false;

  const handleSelectProject = (proj: ProjectItem) => {
    setActiveProject(proj);
    void recordRecentlyViewed(`Project: ${proj.title}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-medium text-blue-700 mb-1">Guided Engineering Builds · Supervised Safety First</p>
          <h1 className="text-3xl font-semibold text-slate-900">Engineering Projects Library</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Structured hardware project blueprints from beginner breadboard circuits to advanced EV BMS and smart grid monitoring nodes.
          </p>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 shrink-0">
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setLevel(lvl);
                const first = allProjects.find((p) => lvl === 'All' || p.difficulty === lvl);
                if (first) handleSelectProject(first);
              }}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                level === lvl ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Safe Supervised Lab Notice */}
      <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs text-amber-950">
        <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <strong>Supervised Physical Prototyping Policy:</strong> Always prototype at low DC voltages (5 V–24 V) using a current-limited bench supply first. Any project interfacing with 230 V AC mains or high-capacity lithium packs must be enclosed, fused, and inspected by a qualified lab supervisor before energizing.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Project Directory */}
        <div className="lg:col-span-4 space-y-2 max-h-[720px] overflow-y-auto pr-1">
          {filtered.map((proj) => {
            const active = proj.id === activeProject.id;
            const bookmarked = profile?.bookmarkedProjects.includes(proj.id);
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => handleSelectProject(proj)}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#09142B] text-white border-[#09142B]'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className={`text-[11px] ${active ? 'text-sky-300' : 'text-slate-500'}`}>
                    {proj.difficulty} · {proj.components.length} Parts
                  </span>
                  {bookmarked && (
                    <Bookmark className={`w-3.5 h-3.5 ${active ? 'text-sky-300' : 'text-blue-700'}`} />
                  )}
                </div>
                <div className="text-sm font-semibold">{proj.title}</div>
                <p className={`text-xs mt-1 line-clamp-2 ${active ? 'text-slate-300' : 'text-slate-600'}`}>
                  {proj.overview}
                </p>
              </button>
            );
          })}
        </div>

        {/* Project Blueprint Detail */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <div className="text-xs text-blue-700 font-medium mb-1">
                {activeProject.difficulty} Level · Engineering Project Guide
              </div>
              <h2 className="text-2xl font-semibold text-slate-900">{activeProject.title}</h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{activeProject.overview}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                if (!user || !user.emailVerified) {
                  onRequireAuth();
                  return;
                }
                void toggleBookmarkedProject(activeProject.id);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isBookmarked
                  ? 'bg-blue-50 text-blue-800 border-blue-200'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {isBookmarked ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
              <span>{isBookmarked ? 'Bookmarked' : 'Bookmark Project'}</span>
            </button>
          </div>

          {activeProject.imageUrl && (
            <div className="rounded-xl overflow-hidden border border-slate-200 h-52 bg-slate-900">
              <img
                src={activeProject.imageUrl}
                alt={activeProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Problem Statement */}
          <div className="space-y-1.5">
            <h3 className="text-sm font-semibold text-slate-900">Problem Statement</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{activeProject.problemStatement}</p>
          </div>

          {/* System Block Diagram */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-semibold text-slate-900">System Block Diagram</h3>
            <div className="p-4 bg-[#09142B] rounded-xl flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {activeProject.blockStages.map((stage, i) => (
                <React.Fragment key={stage}>
                  <div className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-white text-center">
                    {stage}
                  </div>
                  {i < activeProject.blockStages.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-sky-400 shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Components & Circuit Topology */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">Required Components (BOM)</h3>
              <ul className="space-y-1.5 text-sm text-slate-600">
                {activeProject.components.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-xs text-blue-700 mt-1">0{idx + 1}.</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">Circuit Diagram & Wiring Notes</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{activeProject.circuitNotes}</p>
            </div>
          </div>

          {/* Working Explanation */}
          <div className="space-y-1.5">
            <h3 className="text-sm font-semibold text-slate-900">Working Explanation</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{activeProject.workingExplanation}</p>
          </div>

          {/* Applications & Expected Outcome */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
            <div className="space-y-1.5">
              <h3 className="text-sm font-semibold text-slate-900">Real-World Applications</h3>
              <ul className="space-y-1 text-sm text-slate-600">
                {activeProject.applications.map((a, i) => (
                  <li key={i}>• {a}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-1.5">
              <h3 className="text-sm font-semibold text-slate-900">Expected Outcome</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{activeProject.expectedOutcome}</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
            <strong>Project Safety Guidance:</strong> {activeProject.safetyNote}
          </div>
        </div>
      </div>
    </div>
  );
};
