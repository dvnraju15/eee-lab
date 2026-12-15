import React, { useEffect, useState } from 'react';
import { collection, getDocs, limit, query } from 'firebase/firestore';
import { Plus, Trash2, Edit3, Users, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { AcademicYear, AdminUserSummary, LabModule, ProjectDifficulty } from '../types/eee';

type AdminTab = 'subjects' | 'experiments' | 'projects' | 'quizzes' | 'resources' | 'users';

export const AdminPage: React.FC = () => {
  const {
    user,
    isAdmin,
    customSubjects,
    customExperiments,
    customProjects,
    customQuizzes,
    customResources,
    saveAdminItem,
    deleteAdminItem,
  } = useAuth();

  const [tab, setTab] = useState<AdminTab>('subjects');
  const [usersList, setUsersList] = useState<AdminUserSummary[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Subject form state
  const [subTitle, setSubTitle] = useState('');
  const [subYear, setSubYear] = useState<AcademicYear>('First Year');
  const [subSummary, setSubSummary] = useState('');
  const [subPractical, setSubPractical] = useState('');
  const [subApps, setSubApps] = useState('');

  // Experiment form state
  const [expTitle, setExpTitle] = useState('');
  const [expModule, setExpModule] = useState<LabModule>('Basic Electrical');
  const [expObjective, setExpObjective] = useState('');
  const [expComponents, setExpComponents] = useState('');
  const [expPrinciple, setExpPrinciple] = useState('');
  const [expSteps, setExpSteps] = useState('');
  const [expObs, setExpObs] = useState('');
  const [expApps, setExpApps] = useState('');
  const [expDiagramUrl, setExpDiagramUrl] = useState('');

  // Project form state
  const [projTitle, setProjTitle] = useState('');
  const [projDiff, setProjDiff] = useState<ProjectDifficulty>('Beginner');
  const [projOverview, setProjOverview] = useState('');
  const [projProblem, setProjProblem] = useState('');
  const [projComponents, setProjComponents] = useState('');
  const [projWorking, setProjWorking] = useState('');
  const [projApps, setProjApps] = useState('');
  const [projOutcome, setProjOutcome] = useState('');
  const [projSafety, setProjSafety] = useState('');
  const [projImgUrl, setProjImgUrl] = useState('');

  // Quiz form state
  const [quizSubject, setQuizSubject] = useState('');
  const [quizQuestion, setQuizQuestion] = useState('');
  const [opt0, setOpt0] = useState('');
  const [opt1, setOpt1] = useState('');
  const [opt2, setOpt2] = useState('');
  const [opt3, setOpt3] = useState('');
  const [correctIdx, setCorrectIdx] = useState(0);
  const [quizExp, setQuizExp] = useState('');

  // Resource form state
  const [resTitle, setResTitle] = useState('');
  const [resCategory, setResCategory] = useState('');
  const [resSummary, setResSummary] = useState('');
  const [resUrl, setResUrl] = useState('');
  const [resImgUrl, setResImgUrl] = useState('');

  useEffect(() => {
    if (!isAdmin || tab !== 'users') return;
    const fetchUsers = async () => {
      setLoadingUsers(true);
      try {
        const snap = await getDocs(query(collection(db, 'users'), limit(50)));
        const list: AdminUserSummary[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            uid: d.id,
            displayName: String(data.displayName || 'Student'),
            academicYear: String(data.academicYear || '1st Year'),
            completedCount: Array.isArray(data.completedExperiments) ? data.completedExperiments.length : 0,
            savedCount: Array.isArray(data.savedLessons) ? data.savedLessons.length : 0,
          };
        });
        setUsersList(list);
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, 'users');
      } finally {
        setLoadingUsers(false);
      }
    };
    void fetchUsers();
  }, [isAdmin, tab]);

  if (!user || !isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
          <ShieldAlert className="w-8 h-8 text-red-700 mx-auto" />
          <h1 className="text-xl font-semibold text-slate-900">Administrator Access Restricted</h1>
          <p className="text-sm text-slate-600">
            This management console is restricted strictly to verified EEE LAB administrators. Sign in with an authorized administrator account to manage subjects, experiments, projects, quizzes, and resources.
          </p>
        </div>
      </div>
    );
  }

  const splitCommaList = (raw: string, maxLen: number) =>
    raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, maxLen);

  const resetForms = () => {
    setEditingId(null);
    setSubTitle(''); setSubSummary(''); setSubPractical(''); setSubApps('');
    setExpTitle(''); setExpObjective(''); setExpComponents(''); setExpPrinciple(''); setExpSteps(''); setExpObs(''); setExpApps(''); setExpDiagramUrl('');
    setProjTitle(''); setProjOverview(''); setProjProblem(''); setProjComponents(''); setProjWorking(''); setProjApps(''); setProjOutcome(''); setProjSafety(''); setProjImgUrl('');
    setQuizSubject(''); setQuizQuestion(''); setOpt0(''); setOpt1(''); setOpt2(''); setOpt3(''); setQuizExp('');
    setResTitle(''); setResCategory(''); setResSummary(''); setResUrl(''); setResImgUrl('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      if (tab === 'subjects') {
        await saveAdminItem('customSubjects', editingId, {
          title: subTitle.trim().slice(0, 120),
          year: subYear,
          summary: subSummary.trim().slice(0, 600),
          practicalFocus: subPractical.trim().slice(0, 600),
          applications: splitCommaList(subApps, 15),
        });
      } else if (tab === 'experiments') {
        const payload: Record<string, unknown> = {
          title: expTitle.trim().slice(0, 140),
          module: expModule,
          objective: expObjective.trim().slice(0, 500),
          components: splitCommaList(expComponents, 20),
          workingPrinciple: expPrinciple.trim().slice(0, 1200),
          steps: expSteps.split('\n').map((s) => s.trim()).filter(Boolean).slice(0, 15),
          expectedObservations: expObs.trim().slice(0, 800),
          applications: splitCommaList(expApps, 15),
        };
        if (expDiagramUrl.trim()) payload.diagramUrl = expDiagramUrl.trim().slice(0, 400);
        await saveAdminItem('customExperiments', editingId, payload);
      } else if (tab === 'projects') {
        const payload: Record<string, unknown> = {
          title: projTitle.trim().slice(0, 140),
          difficulty: projDiff,
          overview: projOverview.trim().slice(0, 600),
          problemStatement: projProblem.trim().slice(0, 600),
          components: splitCommaList(projComponents, 20),
          workingExplanation: projWorking.trim().slice(0, 1200),
          applications: splitCommaList(projApps, 15),
          expectedOutcome: projOutcome.trim().slice(0, 600),
          safetyNote: projSafety.trim().slice(0, 400),
        };
        if (projImgUrl.trim()) payload.imageUrl = projImgUrl.trim().slice(0, 400);
        await saveAdminItem('customProjects', editingId, payload);
      } else if (tab === 'quizzes') {
        await saveAdminItem('customQuizzes', editingId, {
          subject: quizSubject.trim().slice(0, 80),
          question: quizQuestion.trim().slice(0, 400),
          options: [opt0.trim(), opt1.trim(), opt2.trim(), opt3.trim()],
          correctIndex: correctIdx,
          explanation: quizExp.trim().slice(0, 600),
        });
      } else if (tab === 'resources') {
        const payload: Record<string, unknown> = {
          title: resTitle.trim().slice(0, 140),
          category: resCategory.trim().slice(0, 60),
          summary: resSummary.trim().slice(0, 600),
        };
        if (resUrl.trim()) payload.url = resUrl.trim().slice(0, 400);
        if (resImgUrl.trim()) payload.imageUrl = resImgUrl.trim().slice(0, 400);
        await saveAdminItem('customResources', editingId, payload);
      }
      setStatusMsg(editingId ? 'Record updated successfully.' : 'New content published to Firestore.');
      resetForms();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save item.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-medium text-blue-700 mb-1">Authorized Content Management</p>
          <h1 className="text-3xl font-semibold text-slate-900">Admin Dashboard</h1>
          <p className="text-sm text-slate-600 mt-1">
            Add, update, or remove subjects, virtual lab experiments, engineering projects, quizzes, learning resources, and review student accounts.
          </p>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
          {(
            [
              ['subjects', 'Subjects'],
              ['experiments', 'Experiments'],
              ['projects', 'Projects'],
              ['quizzes', 'Quizzes'],
              ['resources', 'Resources'],
              ['users', 'Students'],
            ] as [AdminTab, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setTab(key);
                resetForms();
                setStatusMsg(null);
                setErrorMsg(null);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                tab === key ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {statusMsg && (
        <div className="p-3.5 rounded-lg bg-blue-50 border border-blue-200 text-xs font-medium text-blue-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-blue-700" />
          <span>{statusMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
          {errorMsg}
        </div>
      )}

      {tab === 'users' ? (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-700" />
              <span>Registered Student Profiles</span>
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">{usersList.length} Students</span>
          </div>
          {loadingUsers ? (
            <p className="text-sm text-slate-500">Loading registered students...</p>
          ) : usersList.length === 0 ? (
            <p className="text-sm text-slate-500">No student profiles found yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2.5 px-3 font-medium">Student Name</th>
                    <th className="py-2.5 px-3 font-medium">Academic Track</th>
                    <th className="py-2.5 px-3 font-medium text-right">Completed Labs</th>
                    <th className="py-2.5 px-3 font-medium text-right">Saved Lessons</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {usersList.map((u) => (
                    <tr key={u.uid}>
                      <td className="py-2.5 px-3 font-medium text-slate-900">{u.displayName}</td>
                      <td className="py-2.5 px-3 text-slate-600">{u.academicYear}</td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums">{u.completedCount}</td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums">{u.savedCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Creation / Edit Form */}
          <form onSubmit={(e) => void handleSave(e)} className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <Plus className="w-4 h-4 text-blue-700" />
                <span>{editingId ? 'Edit Existing Item' : `Add New ${tab.slice(0, -1)}`}</span>
              </h2>
              {editingId && (
                <button type="button" onClick={resetForms} className="text-xs text-slate-500 hover:underline cursor-pointer">
                  Cancel Edit
                </button>
              )}
            </div>

            {tab === 'subjects' && (
              <>
                <input required minLength={2} maxLength={120} value={subTitle} onChange={(e) => setSubTitle(e.target.value)} placeholder="Subject Title" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <select value={subYear} onChange={(e) => setSubYear(e.target.value as AcademicYear)} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white">
                  <option value="First Year">First Year</option>
                  <option value="Second Year">Second Year</option>
                  <option value="Third Year">Third Year</option>
                  <option value="Fourth Year">Fourth Year</option>
                </select>
                <textarea required minLength={5} maxLength={600} rows={3} value={subSummary} onChange={(e) => setSubSummary(e.target.value)} placeholder="Subject summary" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <textarea required minLength={5} maxLength={600} rows={2} value={subPractical} onChange={(e) => setSubPractical(e.target.value)} placeholder="Practical lab focus" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input required value={subApps} onChange={(e) => setSubApps(e.target.value)} placeholder="Applications (comma-separated)" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
              </>
            )}

            {tab === 'experiments' && (
              <>
                <input required minLength={2} maxLength={140} value={expTitle} onChange={(e) => setExpTitle(e.target.value)} placeholder="Experiment Name" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <select value={expModule} onChange={(e) => setExpModule(e.target.value as LabModule)} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white">
                  <option value="Basic Electrical">Basic Electrical</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Electrical Machines">Electrical Machines</option>
                  <option value="Power Electronics">Power Electronics</option>
                </select>
                <input required minLength={5} maxLength={500} value={expObjective} onChange={(e) => setExpObjective(e.target.value)} placeholder="Objective" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input required value={expComponents} onChange={(e) => setExpComponents(e.target.value)} placeholder="Required components (comma-separated)" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <textarea required minLength={5} maxLength={1200} rows={2} value={expPrinciple} onChange={(e) => setExpPrinciple(e.target.value)} placeholder="Working principle" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <textarea required rows={3} value={expSteps} onChange={(e) => setExpSteps(e.target.value)} placeholder="Step-by-step instructions (one step per line)" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input required minLength={5} maxLength={800} value={expObs} onChange={(e) => setExpObs(e.target.value)} placeholder="Expected observations" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input required value={expApps} onChange={(e) => setExpApps(e.target.value)} placeholder="Applications (comma-separated)" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input maxLength={400} value={expDiagramUrl} onChange={(e) => setExpDiagramUrl(e.target.value)} placeholder="Optional Diagram Image URL" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
              </>
            )}

            {tab === 'projects' && (
              <>
                <input required minLength={2} maxLength={140} value={projTitle} onChange={(e) => setProjTitle(e.target.value)} placeholder="Project Title" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <select value={projDiff} onChange={(e) => setProjDiff(e.target.value as ProjectDifficulty)} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white">
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                <textarea required minLength={5} maxLength={600} rows={2} value={projOverview} onChange={(e) => setProjOverview(e.target.value)} placeholder="Project overview" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input required minLength={5} maxLength={600} value={projProblem} onChange={(e) => setProjProblem(e.target.value)} placeholder="Problem statement" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input required value={projComponents} onChange={(e) => setProjComponents(e.target.value)} placeholder="Components (comma-separated)" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <textarea required minLength={5} maxLength={1200} rows={2} value={projWorking} onChange={(e) => setProjWorking(e.target.value)} placeholder="Working explanation" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input required value={projApps} onChange={(e) => setProjApps(e.target.value)} placeholder="Applications (comma-separated)" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input required minLength={5} maxLength={600} value={projOutcome} onChange={(e) => setProjOutcome(e.target.value)} placeholder="Expected outcome" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input required minLength={5} maxLength={400} value={projSafety} onChange={(e) => setProjSafety(e.target.value)} placeholder="Supervised safety guidance" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input maxLength={400} value={projImgUrl} onChange={(e) => setProjImgUrl(e.target.value)} placeholder="Optional Project Image URL" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
              </>
            )}

            {tab === 'quizzes' && (
              <>
                <input required minLength={2} maxLength={80} value={quizSubject} onChange={(e) => setQuizSubject(e.target.value)} placeholder="Subject (e.g., Power Electronics)" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <textarea required minLength={5} maxLength={400} rows={2} value={quizQuestion} onChange={(e) => setQuizQuestion(e.target.value)} placeholder="Multiple-choice question" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input required value={opt0} onChange={(e) => setOpt0(e.target.value)} placeholder="Option 1" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input required value={opt1} onChange={(e) => setOpt1(e.target.value)} placeholder="Option 2" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input required value={opt2} onChange={(e) => setOpt2(e.target.value)} placeholder="Option 3" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input required value={opt3} onChange={(e) => setOpt3(e.target.value)} placeholder="Option 4" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <select value={correctIdx} onChange={(e) => setCorrectIdx(Number(e.target.value))} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white">
                  <option value={0}>Correct Answer: Option 1</option>
                  <option value={1}>Correct Answer: Option 2</option>
                  <option value={2}>Correct Answer: Option 3</option>
                  <option value={3}>Correct Answer: Option 4</option>
                </select>
                <textarea required minLength={5} maxLength={600} rows={2} value={quizExp} onChange={(e) => setQuizExp(e.target.value)} placeholder="Explanation for correct answer" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
              </>
            )}

            {tab === 'resources' && (
              <>
                <input required minLength={2} maxLength={140} value={resTitle} onChange={(e) => setResTitle(e.target.value)} placeholder="Resource Title" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input required minLength={2} maxLength={60} value={resCategory} onChange={(e) => setResCategory(e.target.value)} placeholder="Category (e.g., Smart Grid)" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <textarea required minLength={5} maxLength={600} rows={3} value={resSummary} onChange={(e) => setResSummary(e.target.value)} placeholder="Resource summary" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input maxLength={400} value={resUrl} onChange={(e) => setResUrl(e.target.value)} placeholder="Optional Reference URL" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
                <input maxLength={400} value={resImgUrl} onChange={(e) => setResImgUrl(e.target.value)} placeholder="Optional Thumbnail URL" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" />
              </>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              {editingId ? 'Save Changes' : 'Publish to Platform'}
            </button>
          </form>

          {/* Existing Custom Items List */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900">Published Custom Records</h2>
            {tab === 'subjects' && (
              <div className="space-y-2">
                {customSubjects.length === 0 ? <p className="text-xs text-slate-500">No custom subjects added yet.</p> : customSubjects.map((item) => (
                  <div key={item.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 truncate">{item.title}</div>
                      <div className="text-[11px] text-slate-500">{item.year}</div>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <button type="button" onClick={() => { setEditingId(item.id); setSubTitle(item.title); setSubYear(item.year); setSubSummary(item.summary); setSubPractical(item.practicalFocus); setSubApps(item.applications.join(', ')); }} className="p-1.5 text-slate-600 hover:text-blue-700 cursor-pointer" aria-label="Edit"><Edit3 className="w-4 h-4" /></button>
                      <button type="button" onClick={() => void deleteAdminItem('customSubjects', item.id)} className="p-1.5 text-slate-600 hover:text-red-700 cursor-pointer" aria-label="Delete"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'experiments' && (
              <div className="space-y-2">
                {customExperiments.length === 0 ? <p className="text-xs text-slate-500">No custom experiments added yet.</p> : customExperiments.map((item) => (
                  <div key={item.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 truncate">{item.title}</div>
                      <div className="text-[11px] text-slate-500">{item.module}</div>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <button type="button" onClick={() => { setEditingId(item.id); setExpTitle(item.title); setExpModule(item.module); setExpObjective(item.objective); setExpComponents(item.components.join(', ')); setExpPrinciple(item.workingPrinciple); setExpSteps(item.steps.join('\n')); setExpObs(item.expectedObservations); setExpApps(item.resultsAndApplications.join(', ')); setExpDiagramUrl(item.diagramUrl || ''); }} className="p-1.5 text-slate-600 hover:text-blue-700 cursor-pointer" aria-label="Edit"><Edit3 className="w-4 h-4" /></button>
                      <button type="button" onClick={() => void deleteAdminItem('customExperiments', item.id)} className="p-1.5 text-slate-600 hover:text-red-700 cursor-pointer" aria-label="Delete"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'projects' && (
              <div className="space-y-2">
                {customProjects.length === 0 ? <p className="text-xs text-slate-500">No custom projects added yet.</p> : customProjects.map((item) => (
                  <div key={item.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 truncate">{item.title}</div>
                      <div className="text-[11px] text-slate-500">{item.difficulty}</div>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <button type="button" onClick={() => { setEditingId(item.id); setProjTitle(item.title); setProjDiff(item.difficulty); setProjOverview(item.overview); setProjProblem(item.problemStatement); setProjComponents(item.components.join(', ')); setProjWorking(item.workingExplanation); setProjApps(item.applications.join(', ')); setProjOutcome(item.expectedOutcome); setProjSafety(item.safetyNote); setProjImgUrl(item.imageUrl || ''); }} className="p-1.5 text-slate-600 hover:text-blue-700 cursor-pointer" aria-label="Edit"><Edit3 className="w-4 h-4" /></button>
                      <button type="button" onClick={() => void deleteAdminItem('customProjects', item.id)} className="p-1.5 text-slate-600 hover:text-red-700 cursor-pointer" aria-label="Delete"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'quizzes' && (
              <div className="space-y-2">
                {customQuizzes.length === 0 ? <p className="text-xs text-slate-500">No custom quiz questions added yet.</p> : customQuizzes.map((item) => (
                  <div key={item.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 truncate">{item.question}</div>
                      <div className="text-[11px] text-slate-500">{item.subject}</div>
                    </div>
                    <button type="button" onClick={() => void deleteAdminItem('customQuizzes', item.id)} className="p-1.5 text-slate-600 hover:text-red-700 cursor-pointer shrink-0" aria-label="Delete"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            )}

            {tab === 'resources' && (
              <div className="space-y-2">
                {customResources.length === 0 ? <p className="text-xs text-slate-500">No custom resources added yet.</p> : customResources.map((item) => (
                  <div key={item.id} className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 truncate">{item.title}</div>
                      <div className="text-[11px] text-slate-500">{item.category}</div>
                    </div>
                    <button type="button" onClick={() => void deleteAdminItem('customResources', item.id)} className="p-1.5 text-slate-600 hover:text-red-700 cursor-pointer shrink-0" aria-label="Delete"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
