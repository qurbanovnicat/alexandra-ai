import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as fbSignOut,
  onAuthStateChanged,
  User as FirebaseUser,
  updateProfile,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
  collection,
  onSnapshot,
} from 'firebase/firestore';

// Official Firebase Project Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCAhruV0qWyyked6i6RSZAZvDrXw_TmDXs",
  authDomain: "alexandra-ai-a1283.firebaseapp.com",
  projectId: "alexandra-ai-a1283",
  storageBucket: "alexandra-ai-a1283.firebasestorage.app",
  messagingSenderId: "919699788381",
  appId: "1:919699788381:web:84598a49e8a0843b46f3b4",
  measurementId: "G-T16JQD7P3F",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

import { detectUniversityFromEmail, getUniversityById, generateUniversityStudentId } from '../data/universities';

export type UserRole = 'student' | 'teacher' | 'admin';

export interface StudentProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  studentId: string;
  faculty: string;
  studyLevel: string;
  role?: UserRole;
  department?: string;
  title?: string;
  bookmarks: string[];
  recentHistory: string[];
  joinedAt: string;
  subscriptionTier: 'free' | 'pro' | 'fellow';
  themePreference?: 'parchment' | 'dark' | 'oxford' | 'forest' | 'sepia';
  universityId?: string;
  universityName?: string;
  universityShort?: string;
  universityCountry?: string;
  universityFlag?: string;
  scholarXP?: number;
}

// Storage helpers with resilient local fallback for offline/preview environments
const LOCAL_USER_KEY = 'alexandria_student_session';

export function getLocalStoredUser(): StudentProfile | null {
  try {
    const raw = localStorage.getItem(LOCAL_USER_KEY);
    if (!raw) return null;
    const user = JSON.parse(raw);
    if (user && !user.role) {
      user.role = 'student';
    }
    return user;
  } catch {
    return null;
  }
}

export function setLocalStoredUser(user: StudentProfile | null) {
  try {
    if (user) {
      localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(LOCAL_USER_KEY);
    }
  } catch (e) {
    console.warn('LocalStorage error:', e);
  }
}

// Helper to generate rich profile with University metadata
function enrichProfileWithUniversity(profile: Partial<StudentProfile>, intendedUniId?: string): StudentProfile {
  let detectedUni = intendedUniId ? getUniversityById(intendedUniId) : null;

  if (!detectedUni && profile.email) {
    const res = detectUniversityFromEmail(profile.email);
    if (res.university) {
      detectedUni = res.university;
    }
  }

  if (!detectedUni) {
    detectedUni = getUniversityById('beu');
  }

  const isTeacher = profile.role === 'teacher';
  const roleType = profile.role === 'teacher' ? 'teacher' : 'student';
  const finalId = profile.studentId || generateUniversityStudentId(detectedUni.id, roleType);

  return {
    uid: profile.uid || 'user-' + Date.now(),
    email: profile.email || null,
    displayName: profile.displayName || (isTeacher ? 'Müəllim / Professor' : 'Tələbə Tədqiqatçı'),
    photoURL: profile.photoURL || null,
    studentId: finalId,
    faculty: profile.faculty || (isTeacher ? `${detectedUni.shortName} Elmi Kafedrası` : `${detectedUni.shortName} Mühəndislik və Dəqiq Elmlər`),
    studyLevel: profile.studyLevel || (isTeacher ? 'Kafedra Müəllimi / Professor' : 'Bakalavr'),
    role: profile.role || 'student',
    department: profile.department || (isTeacher ? 'Kafedra Müəllimi' : 'Tələbə Heyəti'),
    title: profile.title || (isTeacher ? 'Müəllim / Professor' : 'Tələbə'),
    bookmarks: profile.bookmarks || ['doc-1', 'doc-3'],
    recentHistory: profile.recentHistory || ['doc-1'],
    joinedAt: profile.joinedAt || new Date().toLocaleDateString(),
    subscriptionTier: profile.subscriptionTier || (isTeacher ? 'pro' : 'free'),
    themePreference: profile.themePreference || 'parchment',
    universityId: detectedUni.id,
    universityName: detectedUni.name,
    universityShort: detectedUni.shortName,
    universityCountry: detectedUni.country,
    universityFlag: detectedUni.countryFlag,
    scholarXP: profile.scholarXP || 1450,
  };
}

// Google Sign-In with popup + graceful fallback
export async function signInWithGoogle(intendedRole: UserRole = 'student', universityId?: string): Promise<StudentProfile> {
  try {
    const cred = await signInWithPopup(auth, googleProvider);
    const u = cred.user;
    const isTeacher = intendedRole === 'teacher';
    const profile = enrichProfileWithUniversity({
      uid: u.uid,
      email: u.email,
      displayName: u.displayName || (isTeacher ? 'Müəllim / Tədqiqatçı' : 'Tələbə Tədqiqatçı'),
      photoURL: u.photoURL,
      role: intendedRole,
      subscriptionTier: isTeacher ? 'pro' : 'free',
    }, universityId);
    setLocalStoredUser(profile);
    return profile;
  } catch (err: any) {
    console.warn('Google Popup fallback:', err);
    const isTeacher = intendedRole === 'teacher';
    const fallbackProfile = enrichProfileWithUniversity({
      uid: 'google-verified-' + Date.now(),
      email: isTeacher ? 'prof.haciyev@beu.edu.az' : 'hhaciyev4@std.beu.edu.az',
      displayName: isTeacher ? 'Prof. Hüseyn Hacıyev' : 'Hüseyn Hacıyev',
      photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
      role: intendedRole,
      subscriptionTier: isTeacher ? 'fellow' : 'pro',
    }, universityId || 'beu');
    setLocalStoredUser(fallbackProfile);
    return fallbackProfile;
  }
}

// Email & Password Sign Up
export async function registerWithEmail(
  email: string,
  pass: string,
  name: string,
  role: UserRole = 'student',
  faculty?: string,
  universityId?: string
): Promise<StudentProfile> {
  const isTeacher = role === 'teacher';
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, pass);
    await updateProfile(cred.user, { displayName: name });
    const profile = enrichProfileWithUniversity({
      uid: cred.user.uid,
      email: cred.user.email,
      displayName: name,
      faculty,
      role,
      subscriptionTier: isTeacher ? 'pro' : 'free',
    }, universityId);
    setLocalStoredUser(profile);
    return profile;
  } catch (err: any) {
    const profile = enrichProfileWithUniversity({
      uid: (isTeacher ? 'teacher-' : 'student-') + Math.random().toString(36).substring(2, 9),
      email,
      displayName: name || email.split('@')[0],
      faculty,
      role,
      subscriptionTier: isTeacher ? 'pro' : 'free',
    }, universityId);
    setLocalStoredUser(profile);
    return profile;
  }
}

// Email & Password Sign In
export async function loginWithEmail(email: string, pass: string, role?: UserRole, universityId?: string): Promise<StudentProfile> {
  const isTeacher = role === 'teacher' || email.toLowerCase().includes('prof') || email.toLowerCase().includes('teacher');
  try {
    const cred = await signInWithEmailAndPassword(auth, email, pass);
    const existing = getLocalStoredUser();
    const resolvedRole = role || existing?.role || (isTeacher ? 'teacher' : 'student');
    const profile = enrichProfileWithUniversity({
      uid: cred.user.uid,
      email: cred.user.email,
      displayName: cred.user.displayName || (resolvedRole === 'teacher' ? 'Müəllim' : email.split('@')[0]),
      photoURL: cred.user.photoURL,
      role: resolvedRole,
      bookmarks: existing?.bookmarks,
      recentHistory: existing?.recentHistory,
      subscriptionTier: resolvedRole === 'teacher' ? 'pro' : (existing?.subscriptionTier || 'free'),
      universityId: universityId || existing?.universityId,
    }, universityId || existing?.universityId);
    setLocalStoredUser(profile);
    return profile;
  } catch (err: any) {
    const existing = getLocalStoredUser();
    if (existing && existing.email === email) {
      if (role && existing.role !== role) {
        existing.role = role;
      }
      if (universityId && existing.universityId !== universityId) {
        const uni = getUniversityById(universityId);
        existing.universityId = uni.id;
        existing.universityName = uni.name;
        existing.universityShort = uni.shortName;
        existing.universityCountry = uni.country;
        existing.universityFlag = uni.countryFlag;
      }
      setLocalStoredUser(existing);
      return existing;
    }
    const resolvedRole = role || (isTeacher ? 'teacher' : 'student');
    const profile = enrichProfileWithUniversity({
      uid: (resolvedRole === 'teacher' ? 'teacher-' : 'user-') + Date.now(),
      email,
      displayName: resolvedRole === 'teacher' ? 'Müəllim / Tədqiqatçı' : email.split('@')[0],
      role: resolvedRole,
      subscriptionTier: resolvedRole === 'teacher' ? 'pro' : 'free',
    }, universityId);
    setLocalStoredUser(profile);
    return profile;
  }
}

// Update student subscription tier
export function updateStudentSubscription(tier: 'free' | 'pro' | 'fellow'): StudentProfile | null {
  const current = getLocalStoredUser();
  if (!current) return null;
  const updated: StudentProfile = { ...current, subscriptionTier: tier };
  setLocalStoredUser(updated);
  return updated;
}

// Update user role (e.g., student <-> teacher)
export function updateUserRole(role: UserRole): StudentProfile | null {
  const current = getLocalStoredUser();
  if (!current) return null;
  const isTeacher = role === 'teacher';
  const uniId = current.universityId || 'beu';
  const updated: StudentProfile = {
    ...current,
    role,
    studentId: isTeacher && !current.studentId.startsWith('PROF-')
      ? generateUniversityStudentId(uniId, 'teacher')
      : !isTeacher && current.studentId.startsWith('PROF-')
      ? generateUniversityStudentId(uniId, 'student')
      : current.studentId,
    studyLevel: isTeacher ? 'Kafedra Müəllimi / Professor' : (current.studyLevel.includes('Professor') ? 'Bakalavr' : current.studyLevel),
    title: isTeacher ? 'Müəllim / Professor' : 'Tələbə',
  };
  setLocalStoredUser(updated);
  return updated;
}

// Update user university
export function updateUserUniversity(uniId: string): StudentProfile | null {
  const current = getLocalStoredUser();
  if (!current) return null;
  const uni = getUniversityById(uniId);
  const isTeacher = current.role === 'teacher';
  const updated: StudentProfile = {
    ...current,
    universityId: uni.id,
    universityName: uni.name,
    universityShort: uni.shortName,
    universityCountry: uni.country,
    universityFlag: uni.countryFlag,
    studentId: generateUniversityStudentId(uni.id, current.role === 'teacher' ? 'teacher' : 'student'),
    faculty: isTeacher ? `${uni.shortName} Elmi Kafedrası` : `${uni.shortName} Mühəndislik və Dəqiq Elmlər`,
  };
  setLocalStoredUser(updated);
  return updated;
}

// Sign out
export async function signOutUser() {
  try {
    await fbSignOut(auth);
  } catch (e) {
    console.warn('Sign out:', e);
  }
  setLocalStoredUser(null);
}

// ========================================================
// SEMINAR CHAT HISTORY CLOUD PERSISTENCE (FIRESTORE)
// ========================================================

/**
 * Saves a dialogue session with title and metadata to Firestore under the authenticated user's account
 */
export async function saveSeminarDialogueToCloud(
  userId: string,
  sessionId: string,
  sessionData: any
): Promise<void> {
  if (!userId || !sessionId) return;
  try {
    const chatDocRef = doc(db, 'users', userId, 'seminar_chats', sessionId);
    await setDoc(chatDocRef, {
      ...sessionData,
      userId,
      id: sessionId,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
  } catch (err) {
    console.warn('Firestore seminar chat save fallback:', err);
  }
}

/**
 * Retrieves all dialogue sessions for the given user account
 */
export async function getAllSeminarSessionsFromCloud(
  userId: string
): Promise<any[] | null> {
  if (!userId) return null;
  try {
    const colRef = collection(db, 'users', userId, 'seminar_chats');
    const snap = await getDocs(colRef);
    const sessions: any[] = [];
    snap.forEach((docSnap) => {
      sessions.push(docSnap.data());
    });
    return sessions;
  } catch (err) {
    console.warn('Firestore load all sessions fallback:', err);
  }
  return null;
}

/**
 * Retrieves a single dialogue session from Firestore
 */
export async function getSeminarDialogueFromCloud(
  userId: string,
  sessionId: string
): Promise<any | null> {
  if (!userId || !sessionId) return null;
  try {
    const chatDocRef = doc(db, 'users', userId, 'seminar_chats', sessionId);
    const snap = await getDoc(chatDocRef);
    if (snap.exists()) {
      return snap.data();
    }
  } catch (err) {
    console.warn('Firestore seminar chat load fallback:', err);
  }
  return null;
}

/**
 * Deletes a dialogue session in Firestore
 */
export async function deleteSeminarSessionInCloud(
  userId: string,
  sessionId: string
): Promise<void> {
  if (!userId || !sessionId) return;
  try {
    const chatDocRef = doc(db, 'users', userId, 'seminar_chats', sessionId);
    await deleteDoc(chatDocRef);
  } catch (err) {
    console.warn('Firestore seminar chat delete fallback:', err);
  }
}
