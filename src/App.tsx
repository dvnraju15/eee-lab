import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './pages/HomePage';
import { CurriculumPage } from './pages/CurriculumPage';
import { VirtualLabPage } from './pages/VirtualLabPage';
import { SimulatorPage } from './pages/SimulatorPage';
import { ComponentsPage } from './pages/ComponentsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { QuizzesPage } from './pages/QuizzesPage';
import { DashboardPage } from './pages/DashboardPage';
import { AdminPage } from './pages/AdminPage';
import { SearchPage } from './pages/SearchPage';
import { AcademicYear, AppRoute } from './types/eee';

type FooterInfoModal = 'about' | 'contact' | 'privacy' | 'terms' | null;

const AppShell: React.FC = () => {
  const { user, isAdmin } = useAuth();
  const [route, setRoute] = useState<AppRoute>('home');
  const [navContext, setNavContext] = useState<{
    year?: AcademicYear;
    experimentId?: string;
    componentId?: string;
    projectId?: string;
    quizSubject?: string;
    query?: string;
  }>({});
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [footerModal, setFooterModal] = useState<FooterInfoModal>(null);

  const navigate = (
    nextRoute: AppRoute,
    context?: {
      year?: AcademicYear;
      experimentId?: string;
      componentId?: string;
      projectId?: string;
      quizSubject?: string;
      query?: string;
    },
  ) => {
    setRoute(nextRoute);
    setNavContext(context || {});
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const primaryLinks: { route: AppRoute; label: string }[] = [
    { route: 'curriculum', label: 'Curriculum' },
    { route: 'virtual-lab', label: 'Virtual Lab' },
    { route: 'simulator', label: 'Simulator' },
    { route: 'components', label: 'Components' },
    { route: 'projects', label: 'Projects' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-xl font-bold tracking-tight text-[#09142B] whitespace-nowrap shrink-0 cursor-pointer font-display"
          >
            EEE LAB
          </button>

          {/* Zone 2: 5 Concise Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {primaryLinks.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => navigate(item.route)}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer pb-0.5 ${
                  route === item.route
                    ? 'text-blue-700 border-b-2 border-blue-700'
                    : 'hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            {user && user.emailVerified ? (
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#09142B] rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Dashboard
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Student Login
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
            {[
              ...primaryLinks,
              { route: 'applications' as AppRoute, label: 'Real-World Applications' },
              { route: 'quizzes' as AppRoute, label: 'Knowledge Quizzes' },
              { route: 'search' as AppRoute, label: 'Global Search' },
              ...(isAdmin ? [{ route: 'admin' as AppRoute, label: 'Admin Dashboard' }] : []),
            ].map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => navigate(item.route)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                  route === item.route ? 'bg-blue-50 text-blue-800' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Secondary Context Strip below header (only on non-home workspace routes for quick switching to Apps, Quizzes, Search, Admin) */}
      <div className="bg-slate-100 border-b border-slate-200 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-10 flex items-center justify-between text-xs text-slate-600">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigate('applications')}
              className={`hover:text-blue-700 cursor-pointer whitespace-nowrap ${
                route === 'applications' ? 'font-semibold text-blue-700' : ''
              }`}
            >
              Real-World Applications
            </button>
            <button
              type="button"
              onClick={() => navigate('quizzes')}
              className={`hover:text-blue-700 cursor-pointer whitespace-nowrap ${
                route === 'quizzes' ? 'font-semibold text-blue-700' : ''
              }`}
            >
              Subject Quizzes
            </button>
            <button
              type="button"
              onClick={() => navigate('search')}
              className={`hover:text-blue-700 cursor-pointer whitespace-nowrap ${
                route === 'search' ? 'font-semibold text-blue-700' : ''
              }`}
            >
              Global Search
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={() => navigate('admin')}
                className={`hover:text-blue-700 cursor-pointer whitespace-nowrap ${
                  route === 'admin' ? 'font-semibold text-blue-700' : ''
                }`}
              >
                Admin Console
              </button>
            )}
          </div>
          <div className="text-slate-500">Learn Electrical Engineering by Doing</div>
        </div>
      </div>

      {/* Main Content Viewport */}
      <main className="flex-1">
        {route === 'home' && <HomePage onNavigate={navigate} />}
        {route === 'curriculum' && (
          <CurriculumPage
            initialYear={navContext.year}
            onNavigate={navigate}
            onRequireAuth={() => setAuthModalOpen(true)}
          />
        )}
        {route === 'virtual-lab' && (
          <VirtualLabPage
            initialExperimentId={navContext.experimentId}
            onRequireAuth={() => setAuthModalOpen(true)}
          />
        )}
        {route === 'simulator' && <SimulatorPage />}
        {route === 'components' && <ComponentsPage initialComponentId={navContext.componentId} />}
        {route === 'projects' && (
          <ProjectsPage
            initialProjectId={navContext.projectId}
            onRequireAuth={() => setAuthModalOpen(true)}
          />
        )}
        {route === 'applications' && <ApplicationsPage />}
        {route === 'quizzes' && (
          <QuizzesPage
            initialSubject={navContext.quizSubject}
            onRequireAuth={() => setAuthModalOpen(true)}
          />
        )}
        {route === 'dashboard' && (
          <DashboardPage
            onNavigate={navigate}
            onRequireAuth={() => setAuthModalOpen(true)}
          />
        )}
        {route === 'admin' && <AdminPage />}
        {route === 'search' && (
          <SearchPage initialQuery={navContext.query} onNavigate={navigate} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#09142B] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-2">
            <div className="text-lg font-bold text-white font-display">EEE LAB</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Learn Electrical Engineering by Doing. Practical laboratory demonstrations, interactive DC circuit simulation, and project guides for B.Tech EEE students.
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-white">Learning Modules</div>
            <ul className="space-y-1.5 text-xs">
              <li><button type="button" onClick={() => navigate('curriculum')} className="hover:text-white cursor-pointer">Year-Wise Curriculum</button></li>
              <li><button type="button" onClick={() => navigate('virtual-lab')} className="hover:text-white cursor-pointer">Virtual Laboratory</button></li>
              <li><button type="button" onClick={() => navigate('simulator')} className="hover:text-white cursor-pointer">Circuit Simulator</button></li>
              <li><button type="button" onClick={() => navigate('components')} className="hover:text-white cursor-pointer">Components Library</button></li>
            </ul>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-white">Practice & Industry</div>
            <ul className="space-y-1.5 text-xs">
              <li><button type="button" onClick={() => navigate('projects')} className="hover:text-white cursor-pointer">Engineering Projects</button></li>
              <li><button type="button" onClick={() => navigate('applications')} className="hover:text-white cursor-pointer">Real-World Applications</button></li>
              <li><button type="button" onClick={() => navigate('quizzes')} className="hover:text-white cursor-pointer">Knowledge Quizzes</button></li>
              <li><button type="button" onClick={() => navigate('search')} className="hover:text-white cursor-pointer">Global Search</button></li>
            </ul>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-white">Platform</div>
            <ul className="space-y-1.5 text-xs">
              <li><button type="button" onClick={() => setFooterModal('about')} className="hover:text-white cursor-pointer">About Us</button></li>
              <li><button type="button" onClick={() => setFooterModal('contact')} className="hover:text-white cursor-pointer">Contact</button></li>
              <li><button type="button" onClick={() => setFooterModal('privacy')} className="hover:text-white cursor-pointer">Privacy Policy</button></li>
              <li><button type="button" onClick={() => setFooterModal('terms')} className="hover:text-white cursor-pointer">Terms</button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800/80 py-4 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} EEE LAB — Practical Electrical & Electronics Engineering Education
        </div>
      </footer>

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />

      {/* Footer Info Dialog */}
      {footerModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 relative space-y-3">
            <button
              type="button"
              onClick={() => setFooterModal(null)}
              aria-label="Close dialog"
              className="absolute right-4 top-4 p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-lg font-semibold text-slate-900">
              {footerModal === 'about' && 'About EEE LAB'}
              {footerModal === 'contact' && 'Contact EEE LAB'}
              {footerModal === 'privacy' && 'Privacy Policy'}
              {footerModal === 'terms' && 'Terms of Use & Lab Safety'}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {footerModal === 'about' &&
                'EEE LAB is an interactive practical learning platform designed for B.Tech and Diploma Electrical & Electronics Engineering students across India and worldwide. Our mission is to turn abstract theory into tangible laboratory mastery.'}
              {footerModal === 'contact' &&
                'For curriculum suggestions, faculty partnerships, or technical feedback, reach our academic engineering team at support@eeelab.edu.'}
              {footerModal === 'privacy' &&
                'EEE LAB stores your display name, academic year, completed labs, and quiz records securely in Firebase Firestore strictly for your personal learning dashboard. Private email identifiers are isolated and never shared publicly.'}
              {footerModal === 'terms' &&
                'All circuit simulations and virtual labs are provided for educational instruction. Physical laboratory builds involving mains voltage (110V–230V AC) or lithium batteries must always follow institutional safety protocols under qualified faculty supervision.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </ErrorBoundary>
  );
}
