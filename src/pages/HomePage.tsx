import React, { useState } from 'react';
import {
  ArrowRight,
  Search,
  FlaskConical,
  Cpu,
  Wrench,
  Activity,
  Zap,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';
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
import { SchematicSvg } from '../components/SchematicSvg';

interface HomePageProps {
  onNavigate: (route: AppRoute, context?: { year?: AcademicYear; experimentId?: string; componentId?: string; projectId?: string; query?: string }) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { customResources } = useAuth();
  const [searchInput, setSearchInput] = useState('');

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('search', { query: searchInput.trim() });
  };

  const allResources = [...LEARNING_RESOURCES, ...customResources];

  return (
    <div>
      {/* HERO SECTION */}
      <section className="bg-[#09142B] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium text-sky-300 tracking-wide">
              Practical B.Tech Electrical & Electronics Engineering · Learn by Doing
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12] [text-wrap:balance]">
              Explore Electrical Engineering Beyond Textbooks.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Learn circuits, explore electrical machines, perform virtual experiments and build real-world engineering projects.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('curriculum')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('virtual-lab')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <FlaskConical className="w-4 h-4 text-sky-300" />
                <span>Explore Virtual Lab</span>
              </button>
            </div>

            {/* Global Search Bar */}
            <form onSubmit={handleGlobalSearch} className="pt-2 max-w-xl">
              <div className="flex items-center bg-slate-900/90 border border-slate-700 rounded-lg p-1.5 focus-within:border-sky-400 transition-colors">
                <Search className="w-4 h-4 text-slate-400 ml-2.5 shrink-0" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search Ohm's Law, MOSFET, Buck Converter, Smart Grid..."
                  aria-label="Global engineering search"
                  className="w-full bg-transparent px-3 py-1.5 text-sm text-white placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Search
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-900 min-h-[280px] lg:min-h-[380px]">
              <img
                src="/src/assets/images/hero_eee_laboratory_1797346273090.jpg"
                alt="Electrical engineering laboratory bench with digital oscilloscope, DC power supply, and toroidal transformer"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09142B]/85 via-transparent to-transparent flex items-end p-5">
                <div className="text-xs text-slate-200 flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-white">Hands-On Bench Curriculum</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{EXPERIMENTS_CATALOG.length} Virtual Lab Experiments</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{COMPONENTS_LIBRARY.length} Components</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. EXPLORE PRACTICAL LEARNING (YEAR-WISE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 border-b border-slate-200">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-blue-700 mb-1">01. Year-Wise Academic Path</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">Explore Practical Learning</h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Four structured B.Tech EEE years turning core syllabus subjects into interactive demonstrations, formulas, and practical engineering habits.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('curriculum')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Open Full Curriculum</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {(['First Year', 'Second Year', 'Third Year', 'Fourth Year'] as AcademicYear[]).map((yr, index) => {
            const yrSubjects = SUBJECTS_CATALOG.filter((s) => s.year === yr);
            return (
              <div
                key={yr}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-blue-300 transition-colors"
              >
                <div>
                  <div className="text-xs font-mono text-slate-500 mb-2 tabular-nums">
                    Year 0{index + 1} · {yr === 'First Year' ? 'Learn EEE from Zero · 12 Modules' : `${yrSubjects.length} Subjects`}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">{yr}</h3>
                  <ul className="space-y-1.5 text-xs text-slate-600 mb-5">
                    {yrSubjects.slice(0, 4).map((sub) => (
                      <li key={sub.id} className="truncate">
                        • {sub.title}
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('curriculum', { year: yr })}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 cursor-pointer"
                >
                  <span>{yr === 'First Year' ? 'Start From Zero' : `Explore ${yr}`}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. INTERACTIVE VIRTUAL LABORATORY */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[260px]">
              <img
                src="/src/assets/images/virtual_lab_oscilloscope_1797346272119.jpg"
                alt="Electronics testbench with multimeter, breadboard resistors, and regulated DC power module"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs font-medium text-blue-700 mb-1">02. Hands-On Bench Modules</p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">Interactive Virtual Laboratory</h2>
                <p className="text-sm text-slate-600 mt-1.5">
                  Every experiment covers objective, circuit diagram, working principle, step-by-step wiring, live interactive parameter control, and knowledge checks.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: 'Basic Electrical Experiments', count: 6, desc: "Ohm's Law, KCL/KVL, Series-Parallel, Meters & Power" },
                  { title: 'Electronics Experiments', count: 6, desc: 'PN & Zener Diodes, Rectifiers, BJTs, LEDs & Logic Gates' },
                  { title: 'Electrical Machines', count: 5, desc: 'Transformers, DC Motors, Generators, Induction & Synchronous' },
                  { title: 'Power Electronics', count: 4, desc: 'Controlled Rectifiers, Buck/Boost DC-DC & PWM Inverters' },
                ].map((mod) => (
                  <button
                    key={mod.title}
                    type="button"
                    onClick={() => onNavigate('virtual-lab')}
                    className="text-left p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50/50 hover:border-blue-300 transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-mono text-blue-700 tabular-nums mb-1">{mod.count} Experiments</div>
                    <div className="text-sm font-semibold text-slate-900">{mod.title}</div>
                    <p className="text-xs text-slate-600 mt-1">{mod.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ELECTRICAL COMPONENTS LIBRARY & 4. ENGINEERING PROJECTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 border-b border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Components Preview */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-medium text-blue-700 mb-1">03. Hardware Reference</p>
                <h2 className="text-2xl font-semibold text-slate-900">Electrical Components Library</h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('components')}
                className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                Browse All {COMPONENTS_LIBRARY.length}
              </button>
            </div>
            <p className="text-sm text-slate-600">
              IEC/IEEE symbols, working principles, ratings, and practical circuit examples from resistors to IGBTs and circuit breakers.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {COMPONENTS_LIBRARY.slice(0, 6).map((comp) => (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => onNavigate('components', { componentId: comp.id })}
                  className="text-left bg-white border border-slate-200 rounded-xl p-3 hover:border-blue-400 transition-colors cursor-pointer"
                >
                  <SchematicSvg kind={comp.symbolKey} className="w-full h-20 mb-2" />
                  <div className="text-xs font-semibold text-slate-900 truncate">{comp.name}</div>
                  <div className="text-[11px] text-slate-500 truncate">{comp.category}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Engineering Projects Preview */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-medium text-blue-700 mb-1">04. Guided Prototyping</p>
                <h2 className="text-2xl font-semibold text-slate-900">Engineering Projects</h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                View All {PROJECTS_CATALOG.length} Projects
              </button>
            </div>
            <p className="text-sm text-slate-600">
              Beginner to Advanced hardware guides complete with problem statements, BOM lists, block diagrams, and lab safety protocols.
            </p>
            <div className="space-y-3">
              {[
                PROJECTS_CATALOG[0],
                PROJECTS_CATALOG[5],
                PROJECTS_CATALOG[11],
              ].map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => onNavigate('projects', { projectId: proj.id })}
                  className="w-full text-left bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-400 transition-colors cursor-pointer flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 mb-0.5">
                      {proj.difficulty} · {proj.components.length} Components
                    </div>
                    <div className="text-sm font-semibold text-slate-900 truncate">{proj.title}</div>
                    <p className="text-xs text-slate-600 truncate mt-0.5">{proj.overview}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-blue-700 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CIRCUIT SIMULATIONS & 6. REAL-WORLD APPLICATIONS */}
      <section className="bg-[#09142B] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium text-sky-300">05. Real Nodal Analysis Engine</p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white">Interactive Circuit Simulations</h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                Wire DC sources, resistors, switches, LEDs, voltmeters, and ammeters directly on an interactive grid. Our linear nodal solver computes actual node voltages, branch currents, and power dissipation—never fake animations.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('simulator')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <Activity className="w-4 h-4" />
                <span>Launch Circuit Simulator</span>
              </button>
            </div>
            <div className="lg:col-span-5">
              <SchematicSvg kind="ohms-law" className="w-full h-52" />
            </div>
          </div>

          <div className="pt-10 border-t border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-medium text-sky-300 mb-1">06. Industry Systems</p>
                <h2 className="text-2xl font-semibold text-white">Real-World Applications</h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('applications')}
                className="text-xs font-semibold text-sky-300 hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                Explore All {REAL_WORLD_APPLICATIONS.length} Domains
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  app: REAL_WORLD_APPLICATIONS[3],
                  img: '/src/assets/images/ev_power_electronics_1797346275169.jpg',
                },
                {
                  app: REAL_WORLD_APPLICATIONS[0],
                  img: '/src/assets/images/electrical_machines_motor_1797346273863.jpg',
                },
                {
                  app: REAL_WORLD_APPLICATIONS[1],
                  img: '/src/assets/images/smart_grid_substation_1797346275062.jpg',
                },
              ].map(({ app, img }) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => onNavigate('applications')}
                  className="text-left bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-sky-500/50 transition-colors cursor-pointer flex flex-col"
                >
                  <div className="aspect-[4/3] w-full bg-slate-950 overflow-hidden">
                    <img
                      src={img}
                      alt={app.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-semibold text-white mb-1">{app.title}</h3>
                    <p className="text-xs text-slate-300 line-clamp-2">{app.summary}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. LATEST LEARNING RESOURCES & 8. WHY CHOOSE EEE LAB */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        <div>
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-xs font-medium text-blue-700 mb-1">07. Guides & Assessments</p>
              <h2 className="text-2xl font-semibold text-slate-900">Latest Learning Resources</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('quizzes')}
              className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              Take Practice Quizzes
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {allResources.slice(0, 4).map((res) => (
              <div
                key={res.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-blue-700 font-medium mb-1.5">{res.category}</div>
                  <h3 className="text-base font-semibold text-slate-900 mb-2">{res.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{res.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(res.targetRoute || 'curriculum')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-blue-700 cursor-pointer"
                >
                  <span>Open Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-12 border-t border-slate-200">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-medium text-blue-700 mb-1">08. Engineering Pedagogy</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">Why Choose EEE LAB?</h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Built to bridge the gap between textbook equations and confident laboratory & industry execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Wrench,
                title: 'Practical First, Never Just Definitions',
                desc: 'Every subject and component connects directly to real testbench readings, fault scenarios, and wiring habits.',
              },
              {
                icon: Zap,
                title: 'Real Mathematics Behind Every Simulation',
                desc: 'Modified Nodal Analysis and genuine machine/power-electronics equations calculate outputs honestly with zero fake telemetry.',
              },
              {
                icon: ShieldCheck,
                title: 'Safe Lab Discipline & Progress Tracking',
                desc: 'Includes galvanic isolation, fuse/MCB protection guidance, and persistent cloud progress tracking for your 4-year B.Tech journey.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                <item.icon className="w-5 h-5 text-blue-700" />
                <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-[#09142B] text-white rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold">Ready to test your practical EEE intuition?</h3>
              <p className="text-sm text-slate-300 mt-1">
                Try subject-wise MCQs with instant explanations or jump straight into the virtual laboratory.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('quizzes')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" />
                <span>Start Knowledge Quiz</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('components')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap"
              >
                <Cpu className="w-4 h-4" />
                <span>Components Library</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
