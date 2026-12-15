import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import {
  ExperimentItem,
  LearningResource,
  ProjectItem,
  QuizAttemptRecord,
  QuizQuestion,
  StudentProfile,
  StudentYearTrack,
  SubjectItem,
} from '../types/eee';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  profile: StudentProfile | null;
  quizAttempts: QuizAttemptRecord[];
  isAdmin: boolean;
  customSubjects: SubjectItem[];
  customExperiments: ExperimentItem[];
  customProjects: ProjectItem[];
  customQuizzes: QuizQuestion[];
  customResources: LearningResource[];
  refreshCatalog: () => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  registerWithEmail: (name: string, email: string, password: string, year: StudentYearTrack) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
  refreshAuthUser: () => Promise<void>;
  logout: () => Promise<void>;
  toggleCompletedExperiment: (expId: string) => Promise<void>;
  toggleSavedLesson: (lessonId: string) => Promise<void>;
  toggleBookmarkedProject: (projId: string) => Promise<void>;
  recordRecentlyViewed: (topicLabel: string) => Promise<void>;
  updateAcademicYear: (year: StudentYearTrack) => Promise<void>;
  recordQuizAttempt: (quizId: string, quizTitle: string, subject: string, score: number, totalQuestions: number) => Promise<void>;
  saveAdminItem: (collectionName: string, docId: string | null, data: Record<string, unknown>) => Promise<void>;
  deleteAdminItem: (collectionName: string, docId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttemptRecord[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);

  const [customSubjects, setCustomSubjects] = useState<SubjectItem[]>([]);
  const [customExperiments, setCustomExperiments] = useState<ExperimentItem[]>([]);
  const [customProjects, setCustomProjects] = useState<ProjectItem[]>([]);
  const [customQuizzes, setCustomQuizzes] = useState<QuizQuestion[]>([]);
  const [customResources, setCustomResources] = useState<LearningResource[]>([]);

  const loadCatalog = async () => {
    try {
      const [subSnap, expSnap, projSnap, quizSnap, resSnap] = await Promise.all([
        getDocs(query(collection(db, 'customSubjects'), limit(50))),
        getDocs(query(collection(db, 'customExperiments'), limit(50))),
        getDocs(query(collection(db, 'customProjects'), limit(50))),
        getDocs(query(collection(db, 'customQuizzes'), limit(50))),
        getDocs(query(collection(db, 'customResources'), limit(50))),
      ]);

      setCustomSubjects(
        subSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            title: String(data.title || ''),
            year: data.year || 'First Year',
            summary: String(data.summary || ''),
            practicalFocus: String(data.practicalFocus || ''),
            lessons: [],
            linkedExperimentIds: [],
            applications: Array.isArray(data.applications) ? data.applications : [],
            diagramType: 'circuit',
            isCustom: true,
          };
        }),
      );

      setCustomExperiments(
        expSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            title: String(data.title || ''),
            module: data.module || 'Basic Electrical',
            objective: String(data.objective || ''),
            components: Array.isArray(data.components) ? data.components : [],
            diagramKey: 'circuit',
            diagramUrl: data.diagramUrl ? String(data.diagramUrl) : undefined,
            workingPrinciple: String(data.workingPrinciple || ''),
            steps: Array.isArray(data.steps) ? data.steps : [],
            expectedObservations: String(data.expectedObservations || ''),
            resultsAndApplications: Array.isArray(data.applications) ? data.applications : [],
            knowledgeCheck: [],
            isCustom: true,
          };
        }),
      );

      setCustomProjects(
        projSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            title: String(data.title || ''),
            difficulty: data.difficulty || 'Beginner',
            overview: String(data.overview || ''),
            problemStatement: String(data.problemStatement || ''),
            components: Array.isArray(data.components) ? data.components : [],
            blockStages: ['Input Stage', 'Processing / Control', 'Driver Stage', 'Output Load'],
            circuitNotes: String(data.workingExplanation || ''),
            workingExplanation: String(data.workingExplanation || ''),
            applications: Array.isArray(data.applications) ? data.applications : [],
            expectedOutcome: String(data.expectedOutcome || ''),
            safetyNote: String(data.safetyNote || ''),
            imageUrl: data.imageUrl ? String(data.imageUrl) : undefined,
            isCustom: true,
          };
        }),
      );

      setCustomQuizzes(
        quizSnap.docs.map((d) => {
          const data = d.data();
          const opts: [string, string, string, string] =
            Array.isArray(data.options) && data.options.length === 4
              ? [String(data.options[0]), String(data.options[1]), String(data.options[2]), String(data.options[3])]
              : ['Option A', 'Option B', 'Option C', 'Option D'];
          return {
            id: d.id,
            subject: String(data.subject || 'General EEE'),
            question: String(data.question || ''),
            options: opts,
            correctIndex: Number(data.correctIndex ?? 0),
            explanation: String(data.explanation || ''),
            isCustom: true,
          };
        }),
      );

      setCustomResources(
        resSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            title: String(data.title || ''),
            category: String(data.category || 'Engineering'),
            summary: String(data.summary || ''),
            url: data.url ? String(data.url) : undefined,
            imageUrl: data.imageUrl ? String(data.imageUrl) : undefined,
            isCustom: true,
          };
        }),
      );
    } catch {
      // Public catalog may be empty initially; built-in catalog remains available.
    }
  };

  useEffect(() => {
    void loadCatalog();
  }, []);

  const ensureStudentDocuments = async (firebaseUser: User, preferredYear: StudentYearTrack = '1st Year') => {
    if (!firebaseUser.emailVerified) {
      setProfile(null);
      setQuizAttempts([]);
      setIsAdmin(false);
      return;
    }

    const uid = firebaseUser.uid;
    const profileRef = doc(db, 'users', uid);
    try {
      const snap = await getDoc(profileRef);
      if (snap.exists()) {
        setProfile(snap.data() as StudentProfile);
      } else {
        const cleanName = (firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'EEE Student').slice(0, 80);
        const newProfile: StudentProfile = {
          uid,
          displayName: cleanName,
          academicYear: preferredYear,
          completedExperiments: [],
          savedLessons: [],
          bookmarkedProjects: [],
          recentlyViewed: [],
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        await setDoc(profileRef, newProfile);

        if (firebaseUser.email) {
          await setDoc(doc(db, 'users', uid, 'private', 'account'), {
            uid,
            email: firebaseUser.email.slice(0, 160),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        const createdSnap = await getDoc(profileRef);
        if (createdSnap.exists()) {
          setProfile(createdSnap.data() as StudentProfile);
        }
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `users/${uid}`);
    }

    // Check Admin status
    if (firebaseUser.email === BOOTSTRAPPED_ADMIN_EMAIL && firebaseUser.emailVerified) {
      setIsAdmin(true);
    } else {
      try {
        const adminSnap = await getDoc(doc(db, 'admins', uid));
        setIsAdmin(adminSnap.exists());
      } catch {
        setIsAdmin(false);
      }
    }

    // Load quiz attempts
    try {
      const attemptsSnap = await getDocs(
        query(collection(db, 'users', uid, 'quizAttempts'), orderBy('createdAt', 'desc'), limit(25)),
      );
      setQuizAttempts(
        attemptsSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<QuizAttemptRecord, 'id'>),
        })),
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, `users/${uid}/quizAttempts`);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        await ensureStudentDocuments(currentUser);
      } else {
        setProfile(null);
        setQuizAttempts([]);
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    const cred = await signInWithPopup(auth, googleProvider);
    await ensureStudentDocuments(cred.user);
  };

  const signInWithEmail = async (email: string, password: string) => {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    await ensureStudentDocuments(cred.user);
  };

  const registerWithEmail = async (
    name: string,
    email: string,
    password: string,
    year: StudentYearTrack,
  ) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name.slice(0, 80) });
    await sendEmailVerification(cred.user);
    if (cred.user.emailVerified) {
      await ensureStudentDocuments(cred.user, year);
    }
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  const resendVerificationEmail = async () => {
    if (auth.currentUser) {
      await sendEmailVerification(auth.currentUser);
    }
  };

  const refreshAuthUser = async () => {
    if (auth.currentUser) {
      await reload(auth.currentUser);
      setUser({ ...auth.currentUser } as User);
      await ensureStudentDocuments(auth.currentUser);
    }
  };

  const logout = async () => {
    await signOut(auth);
    setProfile(null);
    setQuizAttempts([]);
    setIsAdmin(false);
  };

  const updateProfileFields = async (patch: Partial<StudentProfile>) => {
    if (!user || !user.emailVerified || !profile) return;
    const next = { ...profile, ...patch };
    setProfile(next);
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        ...patch,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  const toggleCompletedExperiment = async (expId: string) => {
    if (!profile) return;
    const exists = profile.completedExperiments.includes(expId);
    const updated = exists
      ? profile.completedExperiments.filter((id) => id !== expId)
      : [...profile.completedExperiments, expId].slice(0, 100);
    await updateProfileFields({ completedExperiments: updated });
  };

  const toggleSavedLesson = async (lessonId: string) => {
    if (!profile) return;
    const exists = profile.savedLessons.includes(lessonId);
    const updated = exists
      ? profile.savedLessons.filter((id) => id !== lessonId)
      : [...profile.savedLessons, lessonId].slice(0, 100);
    await updateProfileFields({ savedLessons: updated });
  };

  const toggleBookmarkedProject = async (projId: string) => {
    if (!profile) return;
    const exists = profile.bookmarkedProjects.includes(projId);
    const updated = exists
      ? profile.bookmarkedProjects.filter((id) => id !== projId)
      : [...profile.bookmarkedProjects, projId].slice(0, 100);
    await updateProfileFields({ bookmarkedProjects: updated });
  };

  const recordRecentlyViewed = async (topicLabel: string) => {
    if (!profile || !user || !user.emailVerified) return;
    const clean = topicLabel.slice(0, 100);
    if (profile.recentlyViewed[0] === clean) return;
    const updated = [clean, ...profile.recentlyViewed.filter((t) => t !== clean)].slice(0, 20);
    await updateProfileFields({ recentlyViewed: updated });
  };

  const updateAcademicYear = async (year: StudentYearTrack) => {
    await updateProfileFields({ academicYear: year });
  };

  const recordQuizAttempt = async (
    quizId: string,
    quizTitle: string,
    subject: string,
    score: number,
    totalQuestions: number,
  ) => {
    if (!user || !user.emailVerified || !profile) return;
    const cleanQuizId = quizId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 80);
    const payload = {
      uid: user.uid,
      quizId: cleanQuizId,
      quizTitle: quizTitle.slice(0, 140),
      subject: subject.slice(0, 80),
      score: Math.max(0, Math.min(score, totalQuestions)),
      totalQuestions: Math.max(1, Math.min(totalQuestions, 100)),
      createdAt: serverTimestamp(),
    };
    try {
      const ref = await addDoc(collection(db, 'users', user.uid, 'quizAttempts'), payload);
      setQuizAttempts((prev) => [
        { id: ref.id, ...payload, createdAt: new Date() },
        ...prev.slice(0, 24),
      ]);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}/quizAttempts`);
    }
  };

  const saveAdminItem = async (
    collectionName: string,
    docId: string | null,
    data: Record<string, unknown>,
  ) => {
    if (!user || !isAdmin) throw new Error('Admin access required.');
    try {
      if (docId) {
        await updateDoc(doc(db, collectionName, docId), {
          ...data,
          updatedAt: serverTimestamp(),
        });
      } else {
        await addDoc(collection(db, collectionName), {
          ...data,
          published: true,
          createdBy: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await loadCatalog();
    } catch (error) {
      handleFirestoreError(error, docId ? OperationType.UPDATE : OperationType.CREATE, collectionName);
    }
  };

  const deleteAdminItem = async (collectionName: string, docId: string) => {
    if (!user || !isAdmin) throw new Error('Admin access required.');
    try {
      await deleteDoc(doc(db, collectionName, docId));
      await loadCatalog();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${collectionName}/${docId}`);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        profile,
        quizAttempts,
        isAdmin,
        customSubjects,
        customExperiments,
        customProjects,
        customQuizzes,
        customResources,
        refreshCatalog: loadCatalog,
        signInWithGoogle,
        signInWithEmail,
        registerWithEmail,
        resetPassword,
        resendVerificationEmail,
        refreshAuthUser,
        logout,
        toggleCompletedExperiment,
        toggleSavedLesson,
        toggleBookmarkedProject,
        recordRecentlyViewed,
        updateAcademicYear,
        recordQuizAttempt,
        saveAdminItem,
        deleteAdminItem,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
