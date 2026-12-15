import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { COMPONENTS_LIBRARY } from '../data/componentsLibrary';
import { ComponentSpec } from '../types/eee';
import { SchematicSvg } from '../components/SchematicSvg';
import { useAuth } from '../contexts/AuthContext';

interface ComponentsPageProps {
  initialComponentId?: string;
}

const CATEGORIES = [
  'All',
  'Passive',
  'Semiconductor',
  'Machines & Power',
  'Control & Protection',
  'Sources & Sensors',
] as const;

export const ComponentsPage: React.FC<ComponentsPageProps> = ({ initialComponentId }) => {
  const { recordRecentlyViewed } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selected, setSelected] = useState<ComponentSpec>(
    COMPONENTS_LIBRARY.find((c) => c.id === initialComponentId) || COMPONENTS_LIBRARY[0],
  );

  useEffect(() => {
    if (initialComponentId) {
      const found = COMPONENTS_LIBRARY.find((c) => c.id === initialComponentId);
      if (found) setSelected(found);
    }
  }, [initialComponentId]);

  const filtered = COMPONENTS_LIBRARY.filter((comp) => {
    const matchesCat = category === 'All' || comp.category === category;
    const q = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !q ||
      comp.name.toLowerCase().includes(q) ||
      comp.definition.toLowerCase().includes(q) ||
      comp.applications.some((a) => a.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  const handleSelect = (comp: ComponentSpec) => {
    setSelected(comp);
    void recordRecentlyViewed(`Component: ${comp.name}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="border-b border-slate-200 pb-6 space-y-4">
        <div>
          <p className="text-xs font-medium text-blue-700 mb-1">17 Essential Electrical & Electronic Components</p>
          <h1 className="text-3xl font-semibold text-slate-900">Electrical Components Library</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Search symbols, working principles, standard types, key ratings, and practical circuit examples.
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search resistors, MOSFET, relays, sensors..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
            />
          </div>

          <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  category === cat ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Component Directory */}
        <div className="lg:col-span-4 space-y-2 max-h-[680px] overflow-y-auto pr-1">
          {filtered.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-6 text-center text-sm text-slate-500">
              No components match "{searchTerm}". Try clearing the search filter.
            </div>
          ) : (
            filtered.map((comp) => {
              const active = comp.id === selected.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => handleSelect(comp)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#09142B] text-white border-[#09142B]'
                      : 'bg-white text-slate-900 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className={`text-[11px] mb-0.5 ${active ? 'text-sky-300' : 'text-slate-500'}`}>
                    {comp.category}
                  </div>
                  <div className="text-sm font-semibold">{comp.name}</div>
                  <p className={`text-xs mt-1 line-clamp-2 ${active ? 'text-slate-300' : 'text-slate-600'}`}>
                    {comp.definition}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Component Datasheet Detail View */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-b border-slate-100 pb-6">
            <div className="md:col-span-7 space-y-2">
              <div className="text-xs text-blue-700 font-medium">{selected.category}</div>
              <h2 className="text-2xl font-semibold text-slate-900">{selected.name}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{selected.definition}</p>
            </div>
            <div className="md:col-span-5">
              <SchematicSvg kind={selected.symbolKey} className="w-full h-36" />
              <div className="text-[11px] text-slate-400 text-center mt-1.5">Standard Circuit Symbol & Relation</div>
            </div>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-sm font-semibold text-slate-900">Working Principle</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{selected.workingPrinciple}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">Common Types</h3>
              <ul className="space-y-1 text-sm text-slate-600">
                {selected.types.map((t, i) => (
                  <li key={i}>• {t}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">Typical Applications</h3>
              <ul className="space-y-1 text-sm text-slate-600">
                {selected.applications.map((a, i) => (
                  <li key={i}>• {a}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-900">Important Electrical Characteristics</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selected.characteristics.map((ch) => (
                <div key={ch.label} className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="text-xs text-slate-500">{ch.label}</div>
                  <div className="text-sm font-mono font-semibold text-slate-900 mt-0.5 tabular-nums">{ch.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#09142B] text-white space-y-1">
            <div className="text-xs font-medium text-sky-300">Practical Bench Example</div>
            <p className="text-sm text-slate-200 leading-relaxed">{selected.practicalExample}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
