import React, { useEffect, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { AppRoute, AcademicYear } from '../types/eee';
import { SUBJECTS_CATALOG } from '../data/curriculum';
import { EXPERIMENTS_CATALOG } from '../data/experiments';
import { COMPONENTS_LIBRARY } from '../data/componentsLibrary';
import {
  LEARNING_RESOURCES,
  PROJECTS_CATALOG,
  REAL_WORLD_APPLICATIONS,
} from '../data/projectsAndApps';
import { useAuth } from '../contexts/AuthContext';

interface SearchPageProps {
  initialQuery?: string;
  onNavigate: (
    route: AppRoute,
    context?: { year?: AcademicYear; experimentId?: string; componentId?: string; projectId?: string },
  ) => void;
}

export const SearchPage: React.FC<SearchPageProps> = ({ initialQuery = '', onNavigate }) => {
  const { customSubjects, customExperiments, customProjects, customResources } = useAuth();
  const [queryText, setQueryText] = useState(initialQuery);

  useEffect(() => {
    setQueryText(initialQuery);
  }, [initialQuery]);

  const q = queryText.trim().toLowerCase();

  const subjects = [...SUBJECTS_CATALOG, ...customSubjects].filter(
    (s) =>
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.summary.toLowerCase().includes(q) ||
      s.practicalFocus.toLowerCase().includes(q),
  );

  const experiments = [...EXPERIMENTS_CATALOG, ...customExperiments].filter(
    (e) =>
      !q ||
      e.title.toLowerCase().includes(q) ||
      e.objective.toLowerCase().includes(q) ||
      e.module.toLowerCase().includes(q) ||
      e.workingPrinciple.toLowerCase().includes(q),
  );

  const components = COMPONENTS_LIBRARY.filter(
    (c) =>
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.definition.toLowerCase().includes(q) ||
      c.applications.some((a) => a.toLowerCase().includes(q)),
  );

  const projects = [...PROJECTS_CATALOG, ...customProjects].filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.overview.toLowerCase().includes(q) ||
      p.components.some((c) => c.toLowerCase().includes(q)),
  );

  const applications = REAL_WORLD_APPLICATIONS.filter(
    (a) =>
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.coreConcepts.some((c) => c.toLowerCase().includes(q)),
  );

  const resources = [...LEARNING_RESOURCES, ...customResources].filter(
    (r) =>
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.summary.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q),
  );

  const totalHits =
    subjects.length +
    experiments.length +
    components.length +
    projects.length +
    applications.length +
    resources.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="border-b border-slate-200 pb-6 space-y-4">
        <div>
          <p className="text-xs font-medium text-blue-700 mb-1">Global Platform Index</p>
          <h1 className="text-3xl font-semibold text-slate-900">Search EEE LAB</h1>
        </div>

        <div className="relative max-w-2xl">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="Search components, virtual experiments, subjects, projects, circuit concepts, resources..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
          />
        </div>
        <div className="text-xs text-slate-500 tabular-nums">
          Showing {totalHits} matching results {q ? `for "${queryText}"` : 'across all categories'}
        </div>
      </div>

      {totalHits === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
          No engineering topics matched "{queryText}". Try keywords like "Ohm", "Transformer", "MOSFET", "Solar", or "Buck".
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Components */}
          {components.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-slate-900">
                Electrical Components ({components.length})
              </h2>
              <div className="space-y-2">
                {components.slice(0, 6).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onNavigate('components', { componentId: c.id })}
                    className="w-full text-left p-3.5 bg-white border border-slate-200 rounded-xl hover:border-blue-400 cursor-pointer flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 truncate">{c.name}</div>
                      <div className="text-xs text-slate-500 truncate">{c.category}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-blue-700 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Experiments */}
          {experiments.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-slate-900">
                Virtual Lab Experiments ({experiments.length})
              </h2>
              <div className="space-y-2">
                {experiments.slice(0, 6).map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => onNavigate('virtual-lab', { experimentId: e.id })}
                    className="w-full text-left p-3.5 bg-white border border-slate-200 rounded-xl hover:border-blue-400 cursor-pointer flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 truncate">{e.title}</div>
                      <div className="text-xs text-slate-500 truncate">{e.module}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-blue-700 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Subjects */}
          {subjects.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-slate-900">
                Academic Subjects ({subjects.length})
              </h2>
              <div className="space-y-2">
                {subjects.slice(0, 6).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onNavigate('curriculum', { year: s.year })}
                    className="w-full text-left p-3.5 bg-white border border-slate-200 rounded-xl hover:border-blue-400 cursor-pointer flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 truncate">{s.title}</div>
                      <div className="text-xs text-slate-500 truncate">{s.year}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-blue-700 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-slate-900">
                Engineering Projects ({projects.length})
              </h2>
              <div className="space-y-2">
                {projects.slice(0, 6).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onNavigate('projects', { projectId: p.id })}
                    className="w-full text-left p-3.5 bg-white border border-slate-200 rounded-xl hover:border-blue-400 cursor-pointer flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 truncate">{p.title}</div>
                      <div className="text-xs text-slate-500 truncate">{p.difficulty}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-blue-700 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Real-World Concepts & Resources */}
          {(applications.length > 0 || resources.length > 0) && (
            <div className="md:col-span-2 space-y-3">
              <h2 className="text-sm font-semibold text-slate-900">
                Circuit Concepts, Real-World Applications & Learning Resources ({applications.length + resources.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {applications.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => onNavigate('applications')}
                    className="text-left p-3.5 bg-white border border-slate-200 rounded-xl hover:border-blue-400 cursor-pointer flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 truncate">{a.title}</div>
                      <div className="text-xs text-slate-500 truncate">Real-World Application</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-blue-700 shrink-0" />
                  </button>
                ))}
                {resources.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => onNavigate(r.targetRoute || 'curriculum')}
                    className="text-left p-3.5 bg-white border border-slate-200 rounded-xl hover:border-blue-400 cursor-pointer flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 truncate">{r.title}</div>
                      <div className="text-xs text-slate-500 truncate">Resource · {r.category}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-blue-700 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
