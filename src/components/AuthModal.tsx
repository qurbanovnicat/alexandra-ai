import React, { useState, useEffect } from 'react';
import {
  X,
  Mail,
  Lock,
  User,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  Building2,
  Sparkles,
  ChevronDown,
  Search,
  Check,
  Globe,
  Trophy,
} from 'lucide-react';
import {
  signInWithGoogle,
  loginWithEmail,
  registerWithEmail,
  StudentProfile,
  UserRole,
} from '../lib/firebase';
import {
  UNIVERSITIES,
  University,
  detectUniversityFromEmail,
  getUniversityById,
  generateUniversityStudentId,
} from '../data/universities';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (profile: StudentProfile) => void;
  language: 'az' | 'en' | 'tr' | 'ru';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  language,
}) => {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [role, setRole] = useState<UserRole>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [faculty, setFaculty] = useState('');
  const [selectedUniversityId, setSelectedUniversityId] = useState<string>('beu');
  const [isUniSelectorOpen, setIsUniSelectorOpen] = useState(false);
  const [uniRegionTab, setUniRegionTab] = useState<'all' | 'az' | 'tr' | 'world'>('all');
  const [uniSearchQuery, setUniSearchQuery] = useState('');
  const [autoDetectedUni, setAutoDetectedUni] = useState<University | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Handle live smart email detection
  useEffect(() => {
    if (email.includes('@')) {
      const res = detectUniversityFromEmail(email);
      if (res.university) {
        setAutoDetectedUni(res.university);
        setSelectedUniversityId(res.university.id);
      } else {
        setAutoDetectedUni(null);
      }
    } else {
      setAutoDetectedUni(null);
    }
  }, [email]);

  if (!isOpen) return null;

  const currentUni = getUniversityById(selectedUniversityId);

  const t = {
    az: {
      title: 'Akademik Portal & Arxiv Girişi',
      subtitle: 'Elmi araşdırmalarınızı, tədris materiallarınızı və mütaliə tarixçənizi sinxronlaşdırın.',
      loginTab: 'Portala Giriş',
      registerTab: 'Yeni Qeydiyyat',
      roleLabel: 'Akademik Statusunuz:',
      roleStudent: 'Tələbə',
      roleTeacher: 'Müəllim / Professor',
      googleBtn: 'Google Hesabı ilə Daxil Ol',
      orDivider: 'və ya universitet / korporativ poçtu ilə',
      uniLabel: 'Universitet & Akademik Qurum:',
      uniPlaceholder: 'Universitet seçin və ya axtarın',
      detectedUniBadge: '✨ Rəsmi Universitet Domeni Təsdiqləndi',
      nameLabel: role === 'teacher' ? 'Müəllim Adı və Elmi Dərəcəsi' : 'Ad və Soyad',
      namePlaceholder: role === 'teacher' ? 'Məs: Prof. Dr. Hüseyn Hacıyev' : 'Məs: Hüseyn Hacıyev',
      facultyLabel: role === 'teacher' ? 'Kafedra və Fakültə' : 'Fakültə / İxtisas',
      facultyPlaceholder: role === 'teacher' ? 'Məs: Kompüter Elmləri və Riyaziyyat Kafedrası' : 'Məs: İnformasiya Texnologiyaları',
      emailLabel: role === 'teacher' ? 'Kafedra / Universitet Poçtu' : 'Tələbə E-poçtu / Universitet Domeni',
      emailPlaceholder: role === 'teacher' ? 'prof.ad@beu.edu.az' : 'ad.soyad@std.beu.edu.az',
      passLabel: 'Məxfilik Şifrəsi',
      loginBtn: 'Portala Daxil Ol',
      registerBtn: role === 'teacher' ? 'Müəllim Hesabı Yarat' : 'Tələbə Kartı Aç',
      demoHeader: 'Sınaq Rejimi (Şifrəsiz Sürətli Giriş)',
      demoStudentBtn: 'Tələbə Sınaq Girişi (BEU)',
      demoTeacherBtn: 'Müəllim / Professor Sınaq Girişi',
      demoNotice: 'Sistemi dərhal yoxlamaq üçün bir toxunuş kifayətdir.',
      terms: 'Giriş etməklə Alexandria Elmi Kitabxanasının akademik etik kodeksini qəbul edirsiniz.',
      allTab: 'Hamısı',
      azTab: '🇦🇿 Azərbaycan',
      trTab: '🇹🇷 Türkiyə',
      worldTab: '🌐 Qlobal',
      searchUniPlaceholder: 'Universitet və ya şəhər axtar...',
      changeUni: 'Dəyiş',
    },
    en: {
      title: 'Academic Portal & Library Gateway',
      subtitle: 'Synchronize research materials, lecture curricula, annotations, and study history.',
      loginTab: 'Sign In',
      registerTab: 'Register',
      roleLabel: 'Academic Role:',
      roleStudent: 'Student Scholar',
      roleTeacher: 'Faculty / Professor',
      googleBtn: 'Continue with Google',
      orDivider: 'or with institutional credentials',
      uniLabel: 'University & Academic Institution:',
      uniPlaceholder: 'Select or search university',
      detectedUniBadge: '✨ Institutional Domain Verified',
      nameLabel: role === 'teacher' ? 'Lecturer / Professor Name' : 'Full Name',
      namePlaceholder: role === 'teacher' ? 'e.g. Prof. Alan Miller' : 'e.g. John Doe',
      facultyLabel: role === 'teacher' ? 'Academic Department / Faculty' : 'Faculty / Major',
      facultyPlaceholder: role === 'teacher' ? 'e.g. Dept of Computer Science' : 'e.g. Computer Engineering',
      emailLabel: role === 'teacher' ? 'Faculty / Institutional Email' : 'Student / Institutional Email',
      emailPlaceholder: role === 'teacher' ? 'prof.name@university.edu' : 'student.id@std.university.edu',
      passLabel: 'Password',
      loginBtn: 'Sign In to Portal',
      registerBtn: role === 'teacher' ? 'Create Faculty Account' : 'Create Student Record',
      demoHeader: 'Quick Sandbox Access',
      demoStudentBtn: 'Demo Student Access (BEU)',
      demoTeacherBtn: 'Demo Faculty / Professor',
      demoNotice: 'Explore library stacks and teacher tools with one click.',
      terms: 'By continuing, you agree to the Academic Library Charter and Research Ethics.',
      allTab: 'All',
      azTab: '🇦🇿 Azerbaijan',
      trTab: '🇹🇷 Turkey',
      worldTab: '🌐 Global',
      searchUniPlaceholder: 'Search university or city...',
      changeUni: 'Change',
    },
    tr: {
      title: 'Akademik Portal & Kütüphane Girişi',
      subtitle: 'Ders materyallerinizi, tezlerinizi ve okuma geçmişinizi senkronize edin.',
      loginTab: 'Giriş Yap',
      registerTab: 'Kayıt Ol',
      roleLabel: 'Akademik Rolünüz:',
      roleStudent: 'Öğrenci',
      roleTeacher: 'Öğretim Üyesi / Prof.',
      googleBtn: 'Google ile Devam Et',
      orDivider: 'veya kurumsal üniversite e-postası ile',
      uniLabel: 'Üniversite & Kurum:',
      uniPlaceholder: 'Üniversite seçiniz veya arayınız',
      detectedUniBadge: '✨ Kurumsal E-posta Alanı Doğrulandı',
      nameLabel: role === 'teacher' ? 'Akademisyen Adı & Unvanı' : 'Ad Soyad',
      namePlaceholder: role === 'teacher' ? 'Örn: Prof. Dr. Ahmet Yılmaz' : 'Örn: Ali Kaya',
      facultyLabel: role === 'teacher' ? 'Kürsü / Bölüm' : 'Fakülte',
      facultyPlaceholder: role === 'teacher' ? 'Örn: Bilgisayar Mühendisliği Bölümü' : 'Örn: Mühendislik Fakültesi',
      emailLabel: role === 'teacher' ? 'Kurumsal Akademik E-posta' : 'Öğrenci E-postası',
      emailPlaceholder: role === 'teacher' ? 'prof.ad@universite.edu.tr' : 'ogrenci@std.universite.edu.tr',
      passLabel: 'Şifre',
      loginBtn: 'Giriş Yap',
      registerBtn: role === 'teacher' ? 'Öğretim Üyesi Kaydı Aç' : 'Öğrenci Kartı Oluştur',
      demoHeader: 'Hızlı Deneme Erişimi',
      demoStudentBtn: 'Deneme Öğrenci Girişi (BEU)',
      demoTeacherBtn: 'Deneme Öğretim Üyesi Girişi',
      demoNotice: 'Sistemi şifresiz test etmek için bir tıklama yeterlidir.',
      terms: 'Devam ederek akademik etik kurallarını onaylamış olursunuz.',
      allTab: 'Tümü',
      azTab: '🇦🇿 Azerbaycan',
      trTab: '🇹🇷 Türkiye',
      worldTab: '🌐 Global',
      searchUniPlaceholder: 'Üniversite ara...',
      changeUni: 'Değiştir',
    },
    ru: {
      title: 'Академический портал библиотеки',
      subtitle: 'Синхронизируйте лекционные материалы, историю чтения и исследовательские заметки.',
      loginTab: 'Вход',
      registerTab: 'Регистрация',
      roleLabel: 'Академический статус:',
      roleStudent: 'Студент',
      roleTeacher: 'Преподаватель / Профессор',
      googleBtn: 'Войти через Google',
      orDivider: 'или через университетскую почту',
      uniLabel: 'Университет:',
      uniPlaceholder: 'Выберите университет',
      detectedUniBadge: '✨ Верифицированный университетский домен',
      nameLabel: role === 'teacher' ? 'ФИО и учёная степень' : 'ФИО',
      namePlaceholder: role === 'teacher' ? 'Напр: Проф. Смирнов А.В.' : 'Напр: Алексей Иванов',
      facultyLabel: role === 'teacher' ? 'Кафедра / Факультет' : 'Факультет',
      facultyPlaceholder: role === 'teacher' ? 'Напр: Кафедра прикладной математики' : 'Напр: ФКН',
      emailLabel: role === 'teacher' ? 'Корпоративная почта преподавателя' : 'Студенческая почта',
      emailPlaceholder: role === 'teacher' ? 'prof.smirnov@univ.edu' : 'student@std.univ.edu',
      passLabel: 'Пароль',
      loginBtn: 'Войти в портал',
      registerBtn: role === 'teacher' ? 'Создать кабинет преподавателя' : 'Создать билет студента',
      demoHeader: 'Быстрый ознакомительный вход',
      demoStudentBtn: 'Вход: Студент (BEU)',
      demoTeacherBtn: 'Вход: Преподаватель (Профессор)',
      demoNotice: 'Ознакомление с возможностями без ввода пароля.',
      terms: 'Входя в систему, вы соглашаетесь с академическим регламентом библиотеки.',
      allTab: 'Все',
      azTab: '🇦🇿 Азербайджан',
      trTab: '🇹🇷 Турция',
      worldTab: '🌐 Мировые',
      searchUniPlaceholder: 'Поиск университета...',
      changeUni: 'Сменить',
    },
  }[language];

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const profile = await signInWithGoogle(role, selectedUniversityId);
      onSuccess(profile);
      onClose();
    } catch (e: any) {
      setErrorMsg(e.message || 'Google girişi zamanı xəta baş verdi');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoStudent = () => {
    setLoading(true);
    try {
      const uni = getUniversityById(selectedUniversityId || 'beu');
      const demoProfile: StudentProfile = {
        uid: 'demo-student-' + uni.id + '-2026',
        email: `hhaciyev4@std.${uni.domains[0] || 'beu.edu.az'}`,
        displayName: 'Hüseyn Hacıyev',
        photoURL: null,
        studentId: generateUniversityStudentId(uni.id, 'student'),
        faculty: `${uni.shortName} Kompüter və İnformasiya Texnologiyaları`,
        studyLevel: 'Bakalavr / Tədqiqatçı',
        role: 'student',
        department: 'Bakalavr Heyəti',
        title: 'Tələbə',
        bookmarks: ['math-functions-limits', 'quantum-superposition'],
        recentHistory: ['math-functions-limits'],
        joinedAt: new Date().toLocaleDateString(),
        subscriptionTier: 'free',
        themePreference: 'parchment',
        universityId: uni.id,
        universityName: uni.name,
        universityShort: uni.shortName,
        universityCountry: uni.country,
        universityFlag: uni.countryFlag,
        scholarXP: 1450,
      };
      onSuccess(demoProfile);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const handleDemoTeacher = () => {
    setLoading(true);
    try {
      const uni = getUniversityById(selectedUniversityId || 'beu');
      const demoProfile: StudentProfile = {
        uid: 'demo-teacher-' + uni.id + '-2026',
        email: `prof.haciyev@${uni.domains[0] || 'beu.edu.az'}`,
        displayName: 'Prof. Dr. Hüseyn Hacıyev',
        photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
        studentId: generateUniversityStudentId(uni.id, 'teacher'),
        faculty: `${uni.shortName} İnformasiya Texnologiyaları və Riyaziyyat Kafedrası`,
        studyLevel: 'Kafedra Müdiri / Professor',
        role: 'teacher',
        department: 'Tətbiqi Riyaziyyat və Süni İntellekt Kafedrası',
        title: 'Professor & Kafedra Müdiri',
        bookmarks: ['math-functions-limits', 'cs-dsa-trees-graphs'],
        recentHistory: ['math-functions-limits'],
        joinedAt: new Date().toLocaleDateString(),
        subscriptionTier: 'fellow',
        themePreference: 'parchment',
        universityId: uni.id,
        universityName: uni.name,
        universityShort: uni.shortName,
        universityCountry: uni.country,
        universityFlag: uni.countryFlag,
        scholarXP: 3800,
      };
      onSuccess(demoProfile);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Zəhmət olmasa e-poçt və şifrənizi daxil edin');
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      if (tab === 'login') {
        const profile = await loginWithEmail(email, password, role, selectedUniversityId);
        onSuccess(profile);
      } else {
        const defaultName = role === 'teacher' ? 'Müəllim / Professor' : 'Tələbə';
        const profile = await registerWithEmail(
          email,
          password,
          displayName || defaultName,
          role,
          faculty,
          selectedUniversityId
        );
        onSuccess(profile);
      }
      onClose();
    } catch (e: any) {
      setErrorMsg(e.message || 'Giriş icra olunmadı');
    } finally {
      setLoading(false);
    }
  };

  const filteredUniversities = UNIVERSITIES.filter((uni) => {
    if (uniRegionTab !== 'all' && uni.country !== uniRegionTab) {
      return false;
    }
    if (uniSearchQuery.trim()) {
      const q = uniSearchQuery.toLowerCase();
      return (
        uni.name.toLowerCase().includes(q) ||
        uni.shortName.toLowerCase().includes(q) ||
        uni.city.toLowerCase().includes(q) ||
        uni.domains.some((d) => d.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-fade-in text-[var(--text-primary)]">
      <div className="relative w-full max-w-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl overflow-hidden text-[var(--text-primary)] max-h-[92vh] flex flex-col">
        {/* Header with University Seal & Close Button */}
        <div className="relative px-6 pt-5 pb-3.5 border-b border-[var(--border-subtle)] text-center bg-[var(--bg-surface-muted)] shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] transition-colors"
            title="Bağla"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="mx-auto w-12 h-12 rounded-full border border-[var(--border-subtle)] p-1 mb-2 bg-[var(--bg-surface)] shadow-sm overflow-hidden flex items-center justify-center">
            <img
              src="/library_insignia.jpg"
              alt="Alexandria University Insignia"
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          <h3 className="font-serif-academic text-xl font-bold text-[var(--text-primary)] tracking-tight">
            {t.title}
          </h3>
          <p className="mt-0.5 text-xs text-[var(--text-secondary)] mx-auto max-w-md">
            {t.subtitle}
          </p>
        </div>

        {/* Tab Switcher: Login / Register */}
        <div className="flex border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-xs font-medium shrink-0">
          <button
            onClick={() => {
              setTab('login');
              setErrorMsg('');
            }}
            className={`flex-1 py-2.5 text-center transition-colors border-b-2 ${
              tab === 'login'
                ? 'border-[var(--text-primary)] text-[var(--text-primary)] font-bold bg-[var(--bg-surface)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t.loginTab}
          </button>
          <button
            onClick={() => {
              setTab('register');
              setErrorMsg('');
            }}
            className={`flex-1 py-2.5 text-center transition-colors border-b-2 ${
              tab === 'register'
                ? 'border-[var(--text-primary)] text-[var(--text-primary)] font-bold bg-[var(--bg-surface)]'
                : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t.registerTab}
          </button>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto flex-1">
          {/* Role Switcher Pill (Student vs Teacher) */}
          <div>
            <span className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1.5 uppercase tracking-wider">
              {t.roleLabel}
            </span>
            <div className="grid grid-cols-2 gap-2 bg-[var(--bg-surface-muted)] p-1 rounded-xl border border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`py-1.5 px-3 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
                  role === 'student'
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-sm border border-[var(--border-subtle)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>{t.roleStudent}</span>
              </button>

              <button
                type="button"
                onClick={() => setRole('teacher')}
                className={`py-1.5 px-3 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
                  role === 'teacher'
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-sm border border-[var(--border-subtle)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>{t.roleTeacher}</span>
              </button>
            </div>
          </div>

          {/* Smart Auto-Detected University Badge when typing university email */}
          {autoDetectedUni && (
            <div className="flex items-center gap-2 p-2.5 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-600 dark:text-emerald-400 text-xs font-medium animate-fade-in">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="truncate">
                {t.detectedUniBadge}: <strong>{autoDetectedUni.name}</strong> ({autoDetectedUni.countryFlag})
              </span>
            </div>
          )}

          {errorMsg && (
            <div className="flex items-center gap-2 p-3 text-xs bg-red-500/10 border border-red-500/30 text-rose-500 rounded-lg">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Google Sign In Button */}
          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 px-4 py-2.5 bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl shadow-sm text-xs sm:text-sm font-medium text-[var(--text-primary)] transition-all active:scale-[0.99]"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>{t.googleBtn}</span>
          </button>

          <div className="relative flex items-center justify-center my-2">
            <div className="border-t border-[var(--border-subtle)] w-full"></div>
            <span className="bg-[var(--bg-surface)] px-3 text-[10px] sm:text-[11px] text-[var(--text-muted)] uppercase tracking-wider font-medium text-center">
              {t.orDivider}
            </span>
          </div>

          {/* Credentials Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {tab === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    {t.nameLabel}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="w-full pl-9 pr-3 py-2 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    {t.facultyLabel}
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={faculty}
                      onChange={(e) => setFaculty(e.target.value)}
                      placeholder={t.facultyPlaceholder}
                      className="w-full pl-9 pr-3 py-2 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)]"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                {t.emailLabel}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-2.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={
                    role === 'teacher'
                      ? `prof.ad@${currentUni.domains[0] || 'beu.edu.az'}`
                      : `ad.soyad@std.${currentUni.domains[0] || 'beu.edu.az'}`
                  }
                  className="w-full pl-9 pr-3 py-2 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                {t.passLabel}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-2.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-2.5 px-4 bg-[var(--text-primary)] hover:opacity-90 text-[var(--accent-contrast)] font-medium text-xs sm:text-sm rounded-xl shadow transition-opacity flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-[var(--border-subtle)] border-t-[var(--accent-contrast)] rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>{tab === 'login' ? t.loginBtn : t.registerBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Access for Testing */}
          <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
            <span className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-semibold block text-center">
              {t.demoHeader}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={handleDemoStudent}
                type="button"
                className="w-full py-2 px-2.5 border border-stone-400/30 hover:border-stone-400/50 bg-[var(--bg-surface-muted)] rounded-xl text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors flex items-center justify-center gap-1.5"
              >
                <User className="w-3.5 h-3.5" />
                <span>{t.demoStudentBtn}</span>
              </button>

              <button
                onClick={handleDemoTeacher}
                type="button"
                className="w-full py-2 px-2.5 border border-amber-500/40 hover:border-amber-500/70 bg-amber-500/10 hover:bg-amber-500/20 rounded-xl text-xs font-semibold text-amber-600 dark:text-amber-400 transition-colors flex items-center justify-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>{t.demoTeacherBtn}</span>
              </button>
            </div>
            <p className="text-[10px] text-[var(--text-muted)] text-center">
              {t.demoNotice}
            </p>
          </div>
        </div>

        <div className="px-6 py-2.5 bg-[var(--bg-surface-muted)] border-t border-[var(--border-subtle)] text-center shrink-0">
          <p className="text-[10px] text-[var(--text-muted)]">
            {t.terms}
          </p>
        </div>
      </div>
    </div>
  );
};
