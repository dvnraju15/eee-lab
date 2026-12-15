import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { REAL_WORLD_APPLICATIONS } from '../data/projectsAndApps';
import { RealWorldApplication } from '../types/eee';
import { useAuth } from '../contexts/AuthContext';

export const ApplicationsPage: React.FC = () => {
  const { recordRecentlyViewed } = useAuth();
  const [activeApp, setActiveApp] = useState<RealWorldApplication>(REAL_WORLD_APPLICATIONS[0]);

  const handleSelect = (app: RealWorldApplication) => {
    setActiveApp(app);
    void recordRecentlyViewed(`Application: ${app.title}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="border-b border-slate-200 pb-6">
        <p className="text-xs font-medium text-blue-700 mb-1">From Theory to Field Deployment</p>
        <h1 className="text-3xl font-semibold text-slate-900">Practical Knowledge & Real-World Applications</h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          See how university electrical engineering principles operate inside national grids, EV powertrains, solar plants, factories, and smart protection panels.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-2">
          {REAL_WORLD_APPLICATIONS.map((app, index) => {
            const active = app.id === activeApp.id;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => handleSelect(app)}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#09142B] text-white border-[#09142B]'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className={`text-[11px] font-mono mb-0.5 ${active ? 'text-sky-300' : 'text-slate-500'}`}>
                  0{index + 1}
                </div>
                <div className="text-sm font-semibold">{app.title}</div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div>
            <div className="text-xs text-blue-700 font-medium mb-1">Real-World System Architecture</div>
            <h2 className="text-2xl font-semibold text-slate-900">{activeApp.title}</h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{activeApp.summary}</p>
          </div>

          {activeApp.imageUrl && (
            <div className="rounded-xl overflow-hidden border border-slate-200 h-56 bg-slate-900">
              <img
                src={activeApp.imageUrl}
                alt={activeApp.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="space-y-2.5">
            <h3 className="text-sm font-semibold text-slate-900">End-to-End Energy & Signal Flow</h3>
            <div className="p-5 bg-[#09142B] rounded-xl flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {activeApp.systemFlow.map((stage, i) => (
                <React.Fragment key={stage}>
                  <div className="px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-medium text-white">
                    {stage}
                  </div>
                  {i < activeApp.systemFlow.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-sky-400 shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-900">Core EEE Concepts Applied</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeApp.coreConcepts.map((c) => (
                <div key={c} className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800">
                  {c}
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-1">
            <div className="text-xs font-semibold text-blue-900">Real Field Example</div>
            <p className="text-sm text-blue-950 leading-relaxed">{activeApp.practicalExample}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
