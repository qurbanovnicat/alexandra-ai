import React, { useState } from 'react';
import {
  X,
  LogOut,
  Bookmark,
  BookOpen,
  GraduationCap,
  Calendar,
  Award,
  Check,
  UserCheck,
  Shield,
  Sparkles,
  Building2,
  Trophy,
  Flame,
  ChevronRight,
  Search,
  CheckCircle2,
  TrendingUp,
  Globe,
} from 'lucide-react';
import {
  StudentProfile,
  signOutUser,
  updateUserRole,
  updateUserUniversity,
  UserRole,
} from '../lib/firebase';
import { AcademicDocument } from '../types/academic';
import {
  UNIVERSITIES,
  University,
  getUniversityById,
} from '../data/universities';
import {
  getUniversityLeaderboard,
  getUserScholarXP,
} from '../data/universityLeague';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: StudentProfile;
  onSignOut: () => void;
  onRoleChanged?: (updatedUser: StudentProfile) => void;
  onUniversityChanged?: (updatedUser: StudentProfile) => void;
  onOpenLeague?: () => void;
  documents: AcademicDocument[];
  onSelectDocument: (doc: AcademicDocument) => void;
  language: 'az' | 'en' | 'tr' | 'ru';
  onOpenSubscription?: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  onSignOut,
  onRoleChanged,
  onUniversityChanged,
  onOpenLeague,
  documents,
  onSelectDocument,
  language,
  onOpenSubscription,
}) => {
  const [activeTab, setActiveTab] = useState<'card' | 'league' | 'bookmarks'>('card');
  const [isUniPickerOpen, setIsUniPickerOpen] = useState(false);
  const [uniRegionTab, setUniRegionTab] = useState<'all' | 'az' | 'tr' | 'world'>('all');
  const [uniSearchQuery, setUniSearchQuery] = useState('');

  if (!isOpen) return null;

  const isTeacher = user.role === 'teacher';
  const currentUni = getUniversityById(user.universityId || 'beu');
  const userXP = getUserScholarXP();
  const leaderboard = getUniversityLeaderboard(currentUni.id);
  const userUniRank = leaderboard.find((e) => e.isUserUniversity);

  const t = {
    az: {
      title: isTeacher ? 'Akademik Kafedra & Professor Vəsiqəsi' : 'Tələbə Araşdırma Kartı',
      idLabel: isTeacher ? 'Kafedra Şəhadətnaməsi' : 'Matrikul Nömrəsi',
      faculty: isTeacher ? 'Akademik Kafedra / Fakültə' : 'Fakültə & İxtisas',
      level: isTeacher ? 'Elmi Dərəcə / Vəzifə' : 'Tədqiqat Dərəcəsi',
      joined: 'Qeydiyyat Tarixi',
      roleBadge: isTeacher ? 'Müəllim & Professor Heyəti' : 'Təsdiqlənmiş Tələbə',
      roleToggleLabel: 'Akademik Rol Səlahiyyəti (Sınaq Keçidi):',
      switchToTeacher: 'Müəllim Statusuna Keç',
      switchToStudent: 'Tələbə Statusuna Keç',
      subscriptionLabel: 'Abunəlik Statusu',
      freeTier: 'Standart Tələbə (Pulsuz)',
      proTier: isTeacher ? 'Akademik Müəllim Pro (Aktiv)' : 'Pro Tələbə (Aktiv)',
      fellowTier: 'Elmi Tədqiqatçı & Fellow (Aktiv)',
      upgradeBtn: 'Planı Dəyiş / Yüksəlt',
      bookmarksHeader: 'Saxlanılmış Elmi Əsərlər (Bookmarks)',
      noBookmarks: 'Hələ heç bir əsər saxlanılmayıb. Kataloqdan əsərləri işarələyə bilərsiniz.',
      recentHistory: 'Son Oxunmuş Risalələr',
      logout: 'Hesabdan Çıxış',
      openDoc: 'Oxumağa Başla',
      verifiedScholar: isTeacher ? 'Təsdiqlənmiş Kafedra Müəllimi' : 'Təsdiqlənmiş Tələbə Tədqiqatçı',
      uniLabel: 'Universitet / Ali Məktəb',
      changeUni: 'Universiteti Dəyiş',
      leagueBadge: 'Universitet Liqası',
      viewLeagueBtn: 'Qlobal Elmi Liqanı Aç 🏆',
      scholarContribution: 'Universitetə Elmi Töhfəniz',
      cardTab: 'Vəsiqə & Profil',
      leagueTab: 'Elmi Liqa & Yarış 🏆',
      bookmarksTab: 'Əsərlər 📚',
    },
    en: {
      title: isTeacher ? 'Faculty & Professor Credential Card' : 'Scholar Matriculation Card',
      idLabel: isTeacher ? 'Faculty ID' : 'Matriculation ID',
      faculty: isTeacher ? 'Department & Faculty' : 'Faculty / Major',
      level: isTeacher ? 'Academic Rank' : 'Scholarly Level',
      joined: 'Registered Since',
      roleBadge: isTeacher ? 'Faculty / Professor' : 'Student Scholar',
      roleToggleLabel: 'Role Sandbox Switcher:',
      switchToTeacher: 'Switch to Faculty Role',
      switchToStudent: 'Switch to Student Role',
      subscriptionLabel: 'Membership Status',
      freeTier: 'Standard (Free)',
      proTier: isTeacher ? 'Faculty Pro (Active)' : 'Scholar Pro (Active)',
      fellowTier: 'Research Fellow (Active)',
      upgradeBtn: 'Upgrade / Change Plan',
      bookmarksHeader: 'Saved Treatises & Bookmarks',
      noBookmarks: 'No saved treatises yet. Bookmark items from the Library Catalog.',
      recentHistory: 'Recently Read Treatises',
      logout: 'Sign Out',
      openDoc: 'Open in Reader',
      verifiedScholar: isTeacher ? 'Verified Faculty Professor' : 'Verified Academic Scholar',
      uniLabel: 'University / Institution',
      changeUni: 'Change University',
      leagueBadge: 'University League',
      viewLeagueBtn: 'Open Global League 🏆',
      scholarContribution: 'Your Scholarly Contribution',
      cardTab: 'Card & Profile',
      leagueTab: 'University League 🏆',
      bookmarksTab: 'Bookmarks 📚',
    },
    tr: {
      title: isTeacher ? 'Öğretim Üyesi & Profesör Kimlik Kartı' : 'Öğrenci Araştırma Kartı',
      idLabel: isTeacher ? 'Öğretim Üyesi Sicil No' : 'Öğrenci Numarası',
      faculty: isTeacher ? 'Kürsü ve Bölüm' : 'Fakülte',
      level: isTeacher ? 'Akademik Unvan' : 'Araştırma Seviyesi',
      joined: 'Kayıt Tarihi',
      roleBadge: isTeacher ? 'Öğretim Üyesi' : 'Öğrenci',
      roleToggleLabel: 'Rol Değiştirme (Test):',
      switchToTeacher: 'Öğretmen Rolüne Geç',
      switchToStudent: 'Öğrenci Rolüne Geç',
      subscriptionLabel: 'Üyelik Statüsü',
      freeTier: 'Standart (Ücretsiz)',
      proTier: isTeacher ? 'Akademisyen Pro (Aktif)' : 'Öğrenci Pro (Aktif)',
      fellowTier: 'Araştırmacı & Fellow (Aktif)',
      upgradeBtn: 'Planı Değiştir / Yükselt',
      bookmarksHeader: 'Kaydedilen Eserler',
      noBookmarks: 'Henüz kaydedilmiş eser yok. Katalogdan eserleri kaydedebilirsiniz.',
      recentHistory: 'Son Okunan Risaleler',
      logout: 'Çıkış Yap',
      openDoc: 'Okumaya Başla',
      verifiedScholar: isTeacher ? 'Doğrulanmış Öğretim Üyesi' : 'Doğrulanmış Öğrenci Araştırmacı',
      uniLabel: 'Üniversite',
      changeUni: 'Üniversiteyi Değiştir',
      leagueBadge: 'Üniversite Ligi',
      viewLeagueBtn: 'Lig Sıralamasını Aç 🏆',
      scholarContribution: 'Üniversitenize Katkınız',
      cardTab: 'Kimlik Kartı',
      leagueTab: 'Üniversite Ligi 🏆',
      bookmarksTab: 'Kayıtlar 📚',
    },
    ru: {
      title: isTeacher ? 'Удостоверение преподавателя кафедры' : 'Карточка исследователя',
      idLabel: isTeacher ? 'Табельный номер' : 'Студенческий билет',
      faculty: isTeacher ? 'Кафедра / Факультет' : 'Факультет',
      level: isTeacher ? 'Учёная степень / Должность' : 'Академический уровень',
      joined: 'Дата регистрации',
      roleBadge: isTeacher ? 'Преподаватель / Профессор' : 'Студент',
      roleToggleLabel: 'Переключение роли (Тест):',
      switchToTeacher: 'Переключить на преподавателя',
      switchToStudent: 'Переключить на студента',
      subscriptionLabel: 'Статус подписки',
      freeTier: 'Стандартный (Бесплатно)',
      proTier: isTeacher ? 'Преподаватель Pro (Активен)' : 'Студент Pro (Активен)',
      fellowTier: 'Научный исследователь (Активен)',
      upgradeBtn: 'Улучшить тариф',
      bookmarksHeader: 'Сохраненные трактаты',
      noBookmarks: 'Нет сохраненных материалов.',
      recentHistory: 'Недавно прочитанные',
      logout: 'Выйти из профиля',
      openDoc: 'Открыть для чтения',
      verifiedScholar: isTeacher ? 'Верифицированный преподаватель' : 'Верифицированный исследователь',
      uniLabel: 'Университет',
      changeUni: 'Сменить университет',
      leagueBadge: 'Лига Университетов',
      viewLeagueBtn: 'Открыть Лигу 🏆',
      scholarContribution: 'Ваш вклад в рейтинг',
      cardTab: 'Карточка',
      leagueTab: 'Лига 🏆',
      bookmarksTab: 'Закладки 📚',
    },
  }[language];

  const handleToggleRole = (newRole: UserRole) => {
    const updated = updateUserRole(newRole);
    if (updated && onRoleChanged) {
      onRoleChanged(updated);
    }
  };

  const handleSelectUni = (uniId: string) => {
    const updated = updateUserUniversity(uniId);
    if (updated) {
      if (onUniversityChanged) onUniversityChanged(updated);
      if (onRoleChanged) onRoleChanged(updated);
    }
    setIsUniPickerOpen(false);
  };

  const bookmarkedDocs = documents.filter((d) => user.bookmarks.includes(d.id));

  const filteredUniversities = UNIVERSITIES.filter((uni) => {
    if (uniRegionTab !== 'all' && uni.country !== uniRegionTab) return false;
    if (uniSearchQuery.trim()) {
      const q = uniSearchQuery.toLowerCase();
      return (
        uni.name.toLowerCase().includes(q) ||
        uni.shortName.toLowerCase().includes(q) ||
        uni.city.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-fade-in text-[var(--text-primary)]">
      <div className="relative w-full max-w-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl overflow-hidden text-[var(--text-primary)] max-h-[92vh] flex flex-col">
        {/* Top Header Card mimicking university ID credential */}
        <div className="relative px-6 pt-6 pb-5 border-b border-[var(--border-subtle)] bg-gradient-to-r from-[var(--bg-surface-muted)] via-[var(--bg-surface)] to-[var(--bg-surface-muted)] shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] transition-colors"
            title="Bağla"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-start gap-4 pr-6">
            <div className="relative w-16 h-16 rounded-2xl border-2 border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-surface)] shadow-md shrink-0 flex items-center justify-center">
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || ''} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-stone-800 to-stone-950 text-white flex items-center justify-center font-serif text-2xl font-bold">
                  {(user.displayName || user.email || 'A')[0].toUpperCase()}
                </div>
              )}
              <span className="absolute bottom-0 right-0 text-xs px-1 py-0.2 bg-black/80 text-white rounded-tl-md">
                {currentUni.countryFlag}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-serif-academic text-xl sm:text-2xl font-bold text-[var(--text-primary)] truncate">
                  {user.displayName || (isTeacher ? 'Müəllim / Professor' : 'Tələbə Tədqiqatçı')}
                </h3>
                <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                  isTeacher
                    ? 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/30'
                    : 'text-emerald-600 font-medium bg-emerald-500/10 border-emerald-500/30'
                }`}>
                  {isTeacher ? <GraduationCap className="w-3.5 h-3.5" /> : <Check className="w-3 h-3" />}
                  <span>{t.verifiedScholar}</span>
                </span>
              </div>

              <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                {user.email}
              </p>

              <div className="flex items-center gap-2 mt-2 text-xs text-[var(--text-secondary)] flex-wrap">
                <span className="font-mono font-semibold bg-[var(--bg-surface-muted)] px-2 py-0.5 rounded border border-[var(--border-subtle)]">
                  {user.studentId}
                </span>
                <span>·</span>
                <span className="truncate font-medium">{currentUni.name} ({currentUni.shortName})</span>
              </div>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex items-center gap-1 mt-4 pt-3 border-t border-[var(--border-subtle)] text-xs font-medium">
            <button
              onClick={() => setActiveTab('card')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeTab === 'card'
                  ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-bold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.cardTab}
            </button>
            <button
              onClick={() => setActiveTab('league')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 ${
                activeTab === 'league'
                  ? 'bg-amber-500 text-stone-950 font-bold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>{t.leagueTab}</span>
            </button>
            <button
              onClick={() => setActiveTab('bookmarks')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeTab === 'bookmarks'
                  ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-bold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.bookmarksTab} ({bookmarkedDocs.length})
            </button>
          </div>
        </div>

        {/* Tab 1: Card & Profile */}
        {activeTab === 'card' && (
          <div className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
            {/* University Card & Switcher */}
            <div className="p-4 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-wider flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>{t.uniLabel}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setIsUniPickerOpen(!isUniPickerOpen)}
                  className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
                >
                  {t.changeUni}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-2xl shrink-0">{currentUni.countryFlag}</span>
                  <div className="min-w-0">
                    <h4 className="font-serif-academic text-sm font-bold text-[var(--text-primary)] truncate">
                      {currentUni.name}
                    </h4>
                    <p className="text-xs text-[var(--text-muted)] truncate">
                      {currentUni.city} · {currentUni.motto}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400 block">
                    #{userUniRank?.rank || currentUni.initialRank} Sıra
                  </span>
                  <span className="text-[10px] text-emerald-600 font-semibold font-mono">
                    +{userXP} XP Töhfə
                  </span>
                </div>
              </div>

              {/* Collapsible University Selector Dropdown */}
              {isUniPickerOpen && (
                <div className="p-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl space-y-2.5 animate-fade-in shadow-md">
                  <div className="flex items-center gap-1 bg-[var(--bg-surface-muted)] p-1 rounded-lg text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => setUniRegionTab('all')}
                      className={`flex-1 py-1 rounded-md transition-colors ${
                        uniRegionTab === 'all'
                          ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      Hamısı
                    </button>
                    <button
                      type="button"
                      onClick={() => setUniRegionTab('az')}
                      className={`flex-1 py-1 rounded-md transition-colors ${
                        uniRegionTab === 'az'
                          ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      🇦🇿 Azərbaycan
                    </button>
                    <button
                      type="button"
                      onClick={() => setUniRegionTab('tr')}
                      className={`flex-1 py-1 rounded-md transition-colors ${
                        uniRegionTab === 'tr'
                          ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      🇹🇷 Türkiyə
                    </button>
                    <button
                      type="button"
                      onClick={() => setUniRegionTab('world')}
                      className={`flex-1 py-1 rounded-md transition-colors ${
                        uniRegionTab === 'world'
                          ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      🌐 Qlobal
                    </button>
                  </div>

                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                    <input
                      type="text"
                      value={uniSearchQuery}
                      onChange={(e) => setUniSearchQuery(e.target.value)}
                      placeholder="Universitet axtar..."
                      className="w-full pl-8 pr-3 py-1.5 text-xs bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="max-h-44 overflow-y-auto space-y-1 pr-1">
                    {filteredUniversities.map((uni) => (
                      <button
                        key={uni.id}
                        type="button"
                        onClick={() => handleSelectUni(uni.id)}
                        className={`w-full flex items-center justify-between p-2 rounded-lg text-left text-xs transition-colors border ${
                          currentUni.id === uni.id
                            ? 'bg-amber-500/10 border-amber-500/40 text-[var(--text-primary)] font-bold'
                            : 'bg-[var(--bg-surface-muted)] border-transparent hover:border-[var(--border-subtle)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0 pr-2">
                          <span>{uni.countryFlag}</span>
                          <span className="truncate font-medium">{uni.name} ({uni.shortName})</span>
                        </div>
                        {currentUni.id === uni.id && (
                          <Check className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl">
                <span className="text-[var(--text-muted)] block mb-1">{t.level}</span>
                <strong className="text-[var(--text-primary)] font-semibold">{user.studyLevel}</strong>
              </div>
              <div className="p-3 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl">
                <span className="text-[var(--text-muted)] block mb-1">{t.faculty}</span>
                <strong className="text-[var(--text-primary)] font-semibold truncate block">{user.faculty}</strong>
              </div>
            </div>

            {/* Role Switcher Sandbox */}
            <div className="p-3.5 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span className="text-[var(--text-secondary)] font-medium">{t.roleToggleLabel}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleToggleRole('student')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                    !isTeacher
                      ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] shadow-sm'
                      : 'border border-[var(--border-subtle)] hover:bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                  }`}
                >
                  Tələbə
                </button>
                <button
                  onClick={() => handleToggleRole('teacher')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                    isTeacher
                      ? 'bg-amber-600 text-white shadow-sm'
                      : 'border border-[var(--border-subtle)] hover:bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                  }`}
                >
                  Müəllim / Professor
                </button>
              </div>
            </div>

            {/* Subscription Tier Card */}
            <div className="p-4 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase block mb-0.5">
                  {t.subscriptionLabel}
                </span>
                <div className="flex items-center gap-2">
                  <span className="font-serif-academic text-base font-bold text-[var(--text-primary)]">
                    {user.subscriptionTier === 'pro'
                      ? t.proTier
                      : user.subscriptionTier === 'fellow'
                      ? t.fellowTier
                      : t.freeTier}
                  </span>
                  {user.subscriptionTier === 'pro' && (
                    <span className="text-[10px] bg-amber-500 text-stone-950 font-bold px-2 py-0.5 rounded-full">
                      PRO
                    </span>
                  )}
                  {user.subscriptionTier === 'fellow' && (
                    <span className="text-[10px] bg-[var(--text-primary)] text-[var(--accent-contrast)] font-bold px-2 py-0.5 rounded-full">
                      FELLOW
                    </span>
                  )}
                </div>
              </div>

              {onOpenSubscription && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenSubscription();
                  }}
                  className="px-3.5 py-1.5 bg-[var(--text-primary)] hover:opacity-90 text-[var(--accent-contrast)] text-xs font-medium rounded-lg shadow-sm transition-colors shrink-0"
                >
                  {t.upgradeBtn}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: University League & Competition */}
        {activeTab === 'league' && (
          <div className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
            {/* Top Score Spotlight */}
            <div className="p-4 bg-gradient-to-br from-amber-500/15 via-[var(--bg-surface-muted)] to-amber-500/5 border border-amber-500/30 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-500 text-stone-950 flex items-center justify-center font-bold">
                    <Trophy className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-serif-academic text-base font-bold text-[var(--text-primary)]">
                      {currentUni.name} ({currentUni.shortName})
                    </h4>
                    <span className="text-[11px] text-[var(--text-muted)]">
                      Liqa Sırası: <strong className="text-amber-600 dark:text-amber-400 font-mono">#{userUniRank?.rank || 3}</strong> · {currentUni.city}
                    </span>
                  </div>
                </div>

                <span className="text-2xl">{currentUni.countryFlag}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border-subtle)] text-xs">
                <div className="p-2.5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg">
                  <span className="text-[var(--text-muted)] block text-[10px]">SİZİN TÖHFƏNİZ</span>
                  <strong className="text-emerald-600 font-bold font-mono text-sm">+{userXP.toLocaleString()} XP</strong>
                </div>
                <div className="p-2.5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg">
                  <span className="text-[var(--text-muted)] block text-[10px]">UNİ ÜMUMİ XAL</span>
                  <strong className="text-amber-600 dark:text-amber-400 font-bold font-mono text-sm">
                    {(userUniRank?.totalScore || currentUni.baseScore).toLocaleString()} XP
                  </strong>
                </div>
              </div>

              {onOpenLeague && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenLeague();
                  }}
                  className="w-full py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-stone-950 font-bold text-xs rounded-xl shadow transition-all flex items-center justify-center gap-1.5"
                >
                  <Trophy className="w-4 h-4" />
                  <span>{t.viewLeagueBtn}</span>
                </button>
              )}
            </div>

            {/* Mini Top 5 Leaderboard Preview */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider block">
                Top 5 Universitet Liderləri
              </span>
              <div className="space-y-1.5">
                {leaderboard.slice(0, 5).map((entry) => (
                  <div
                    key={entry.university.id}
                    className={`flex items-center justify-between p-2.5 rounded-xl border text-xs ${
                      entry.isUserUniversity
                        ? 'bg-amber-500/10 border-amber-500/40 font-bold'
                        : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0 pr-2">
                      <span className="font-mono font-bold text-[var(--text-muted)] w-5">
                        #{entry.rank}
                      </span>
                      <span>{entry.university.countryFlag}</span>
                      <span className="truncate text-[var(--text-primary)]">{entry.university.name}</span>
                    </div>
                    <span className="font-mono text-amber-600 dark:text-amber-400 font-bold shrink-0">
                      {entry.totalScore.toLocaleString()} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Bookmarks */}
        {activeTab === 'bookmarks' && (
          <div className="p-5 sm:p-6 space-y-4 overflow-y-auto flex-1">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
              <h4 className="font-serif-academic text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-[var(--text-secondary)]" />
                <span>{t.bookmarksHeader}</span>
              </h4>
              <span className="text-xs font-mono text-[var(--text-muted)]">
                {bookmarkedDocs.length} əsər
              </span>
            </div>

            {bookmarkedDocs.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)] italic py-6 text-center">
                {t.noBookmarks}
              </p>
            ) : (
              <div className="space-y-2">
                {bookmarkedDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-3 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl hover:border-[var(--text-muted)] transition-colors"
                  >
                    <div className="min-w-0 pr-3">
                      <h5 className="font-serif-academic text-sm font-semibold text-[var(--text-primary)] truncate">
                        {doc.title}
                      </h5>
                      <p className="text-xs text-[var(--text-muted)] truncate">
                        {doc.author} · {doc.subject}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        onSelectDocument(doc);
                        onClose();
                      }}
                      className="px-2.5 py-1 text-xs bg-[var(--text-primary)] hover:opacity-90 text-[var(--accent-contrast)] rounded-lg font-medium transition-opacity shrink-0 shadow-sm"
                    >
                      {t.openDoc}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Footer with Sign Out */}
        <div className="px-6 py-4 bg-[var(--bg-surface-muted)] border-t border-[var(--border-subtle)] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <GraduationCap className="w-4 h-4 text-[var(--text-secondary)]" />
            <span>Alexandria Elmi Kitabxana Şəbəkəsi</span>
          </div>

          <button
            onClick={() => {
              signOutUser();
              onSignOut();
              onClose();
            }}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-rose-500 hover:text-rose-400 hover:bg-rose-500/10 border border-rose-500/30 rounded-lg transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t.logout}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
