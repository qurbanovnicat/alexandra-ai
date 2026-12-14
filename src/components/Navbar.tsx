import React, { useState, useRef, useEffect } from 'react';
import {
  BookOpen,
  FileText,
  GraduationCap,
  BrainCircuit,
  Library,
  PlusCircle,
  Search,
  User,
  Globe,
  Check,
  ChevronDown,
  Moon,
  Sun,
  Sliders,
  Sparkles,
  Trophy,
  MoreHorizontal,
  Flame,
} from 'lucide-react';
import { AcademicDifficulty, ThemeId } from '../types/academic';
import { StudentProfile } from '../lib/firebase';
import { getUniversityById } from '../data/universities';

interface NavbarProps {
  activeTab: 'catalog' | 'reader' | 'summary' | 'tutor' | 'mastery';
  setActiveTab: (tab: 'catalog' | 'reader' | 'summary' | 'tutor' | 'mastery') => void;
  academicLevel: AcademicDifficulty;
  setAcademicLevel: (level: AcademicDifficulty) => void;
  onOpenImport: () => void;
  onOpenExplore: () => void;
  currentDocumentTitle?: string;
  language: 'az' | 'en' | 'tr' | 'ru';
  setLanguage: (lang: 'az' | 'en' | 'tr' | 'ru') => void;
  currentUser: StudentProfile | null;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
  onOpenLeague?: () => void;
  currentTheme: ThemeId;
  onToggleDarkMode: () => void;
  onOpenSettings: () => void;
  onOpenSubscription: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  academicLevel,
  setAcademicLevel,
  onOpenImport,
  onOpenExplore,
  currentDocumentTitle,
  language,
  setLanguage,
  currentUser,
  onOpenAuth,
  onOpenProfile,
  onOpenLeague,
  currentTheme,
  onToggleDarkMode,
  onOpenSettings,
  onOpenSubscription,
}) => {
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(e.target as Node)) {
        setMoreMenuOpen(false);
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLabels = {
    az: {
      brand: 'ALEXANDRIA',
      tagline: 'Elmi Korpus',
      catalog: 'Kataloq',
      reader: 'Mütaliə',
      summary: 'Sintez',
      tutor: 'Seminar',
      mastery: 'Kolokvium',
      exploreBtn: 'Mövzu Araşdır',
      importBtn: 'Məqalə Yüklə',
      signIn: 'Giriş',
      league: 'Liqa',
      pro: 'Pro Tələbə',
      settings: 'Ayarlar & Temalar',
      language: 'Dil Seçimi',
      nightMode: 'Qaranlıq Rejim',
      dayMode: 'Aydınlıq Rejim',
      moreOptions: 'Daha çox seçimlər',
      profileTooltip: 'Profil & Hesab',
      leagueTooltip: 'Universitetlər Arası Elmi Liqa',
    },
    en: {
      brand: 'ALEXANDRIA',
      tagline: 'Scholarly Corpus',
      catalog: 'Catalog',
      reader: 'Reader',
      summary: 'Synthesis',
      tutor: 'Seminar',
      mastery: 'Colloquium',
      exploreBtn: 'Research Topic',
      importBtn: 'Import Paper',
      signIn: 'Sign In',
      league: 'League',
      pro: 'Scholar Pro',
      settings: 'Settings',
      language: 'Language',
      nightMode: 'Dark Mode',
      dayMode: 'Light Mode',
      moreOptions: 'More options',
      profileTooltip: 'Profile & Account',
      leagueTooltip: 'Inter-University Scholarly League',
    },
    tr: {
      brand: 'ALEXANDRIA',
      tagline: 'Bilimsel Külliyat',
      catalog: 'Katalog',
      reader: 'Okuma',
      summary: 'Sentez',
      tutor: 'Seminer',
      mastery: 'Kolokyum',
      exploreBtn: 'Konu Araştır',
      importBtn: 'Makale Yükle',
      signIn: 'Giriş',
      league: 'Lig',
      pro: 'Öğrenci Pro',
      settings: 'Ayarlar',
      language: 'Dil',
      nightMode: 'Karanlık Mod',
      dayMode: 'Aydınlık Mod',
      moreOptions: 'Daha fazla seçenek',
      profileTooltip: 'Profil & Hesap',
      leagueTooltip: 'Üniversiteler Arası Bilim Ligi',
    },
    ru: {
      brand: 'ALEXANDRIA',
      tagline: 'Академический корпус',
      catalog: 'Каталог',
      reader: 'Чтение',
      summary: 'Синтез',
      tutor: 'Семинар',
      mastery: 'Коллоквиум',
      exploreBtn: 'Исследовать тему',
      importBtn: 'Загрузить статью',
      signIn: 'Войти',
      league: 'Лига',
      pro: 'Студент Pro',
      settings: 'Настройки',
      language: 'Язык',
      nightMode: 'Темная тема',
      dayMode: 'Светлая тема',
      moreOptions: 'Дополнительные параметры',
      profileTooltip: 'Профиль и аккаунт',
      leagueTooltip: 'Межуниверситетская академическая лига',
    },
  }[language];

  const languages = [
    { code: 'az', name: 'Azərbaycan', flag: '🇦🇿' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  ] as const;

  const isDarkMode = currentTheme === 'dark';
  const currentUni = getUniversityById(currentUser?.universityId || 'beu');

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 backdrop-blur-xl transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-3">
          
          {/* Left Zone: Brand Logo */}
          <div
            className="flex items-center gap-2.5 cursor-pointer select-none shrink-0 group"
            onClick={() => setActiveTab('catalog')}
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-[var(--border-subtle)] p-0.5 bg-[var(--bg-surface)] shadow-xs overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform">
              <img
                src="/library_insignia.jpg"
                alt="Alexandria Insignia"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-seal text-sm sm:text-base font-bold tracking-wider text-[var(--text-primary)] leading-none">
                {navLabels.brand}
              </span>
              <span className="text-[10px] text-[var(--text-muted)] font-mono tracking-widest uppercase mt-0.5 font-medium">
                {navLabels.tagline}
              </span>
            </div>
          </div>

          {/* Center Zone: Floating Segmented Pill Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-[var(--bg-surface-muted)] p-1 rounded-full border border-[var(--border-subtle)] shadow-xs text-xs font-medium">
            <button
              onClick={() => setActiveTab('catalog')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 ${
                activeTab === 'catalog'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-semibold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Library className="w-3.5 h-3.5" />
              <span>{navLabels.catalog}</span>
            </button>

            <button
              onClick={() => setActiveTab('reader')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 ${
                activeTab === 'reader'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-semibold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
              title={currentDocumentTitle ? `Mütaliə: ${currentDocumentTitle}` : navLabels.reader}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{navLabels.reader}</span>
              {currentDocumentTitle && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 ml-0.5 animate-pulse"></span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('summary')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 ${
                activeTab === 'summary'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-semibold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{navLabels.summary}</span>
            </button>

            <button
              onClick={() => setActiveTab('tutor')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 ${
                activeTab === 'tutor'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-semibold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{navLabels.tutor}</span>
            </button>

            <button
              onClick={() => setActiveTab('mastery')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 ${
                activeTab === 'mastery'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-semibold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <BrainCircuit className="w-3.5 h-3.5" />
              <span>{navLabels.mastery}</span>
            </button>
          </nav>

          {/* Right Zone: Actions & Profile */}
          <div className="flex items-center gap-2">
            
            {/* University League Trophy Pill */}
            {onOpenLeague && (
              <button
                onClick={onOpenLeague}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-xs font-semibold text-amber-700 dark:text-amber-400 transition-all active:scale-95 shadow-xs"
                title={navLabels.leagueTooltip}
              >
                <Trophy className="w-3.5 h-3.5 text-amber-500" />
                <span className="hidden sm:inline font-medium">{navLabels.league}</span>
              </button>
            )}

            {/* Quick Language Selector Pill */}
            <div className="flex items-center gap-1 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] p-0.5 rounded-xl">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  className={`px-2 py-1 rounded-lg text-xs font-medium transition-all ${
                    language === l.code
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                  title={l.name}
                >
                  <span>{l.flag}</span>
                  <span className="ml-1 uppercase text-[10px] font-mono">{l.code}</span>
                </button>
              ))}
            </div>

            {/* Quick Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors"
              title={isDarkMode ? navLabels.dayMode : navLabels.nightMode}
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-stone-600" />
              )}
            </button>

            {/* Consolidated More Menu (...) */}
            <div className="relative" ref={moreMenuRef}>
              <button
                onClick={() => setMoreMenuOpen(!moreMenuOpen)}
                className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors"
                title={navLabels.moreOptions}
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>

              {moreMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-xl py-1.5 z-50 animate-fade-in text-xs text-[var(--text-primary)] divide-y divide-[var(--border-subtle)]">
                  <div className="p-1 space-y-0.5">
                    <button
                      onClick={() => {
                        onOpenExplore();
                        setMoreMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left hover:bg-[var(--bg-surface-muted)] transition-colors text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <Search className="w-4 h-4" />
                      <span>{navLabels.exploreBtn}</span>
                    </button>

                    <button
                      onClick={() => {
                        onOpenImport();
                        setMoreMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left hover:bg-[var(--bg-surface-muted)] transition-colors text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>{navLabels.importBtn}</span>
                    </button>

                    <button
                      onClick={() => {
                        onOpenSubscription();
                        setMoreMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left hover:bg-amber-500/10 text-amber-700 dark:text-amber-400 transition-colors font-medium"
                    >
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <span>{navLabels.pro}</span>
                    </button>
                  </div>

                  <div className="p-1 space-y-0.5">
                    <button
                      onClick={() => {
                        onOpenSettings();
                        setMoreMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left hover:bg-[var(--bg-surface-muted)] transition-colors text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <Sliders className="w-4 h-4" />
                      <span>{navLabels.settings}</span>
                    </button>

                    {/* Language Switcher Nested */}
                    <div className="px-3 py-1.5 flex items-center justify-between text-[var(--text-secondary)]">
                      <span className="flex items-center gap-2">
                        <Globe className="w-4 h-4" />
                        <span>{navLabels.language}</span>
                      </span>
                      <div className="flex items-center gap-1">
                        {languages.map((l) => (
                          <button
                            key={l.code}
                            onClick={() => setLanguage(l.code)}
                            className={`px-1.5 py-0.5 rounded text-[11px] font-mono uppercase transition-colors ${
                              language === l.code
                                ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-bold'
                                : 'hover:bg-[var(--bg-surface-muted)] text-[var(--text-muted)]'
                            }`}
                          >
                            {l.code}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Student / Faculty Account Card */}
            {currentUser ? (
              <button
                onClick={onOpenProfile}
                className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] shadow-xs transition-all active:scale-95 text-xs"
                title={navLabels.profileTooltip}
              >
                <div className={`w-6 h-6 rounded-full font-serif font-bold text-xs flex items-center justify-center shrink-0 ${
                  currentUser.role === 'teacher'
                    ? 'bg-amber-600 text-white'
                    : 'bg-[var(--text-primary)] text-[var(--accent-contrast)]'
                }`}>
                  {(currentUser.displayName || currentUser.email || 'T')[0].toUpperCase()}
                </div>
                
                <div className="text-left hidden sm:flex items-center gap-1.5">
                  <span className="font-semibold text-[var(--text-primary)] truncate max-w-[90px]">
                    {currentUser.displayName?.split(' ')[0] || 'Tələbə'}
                  </span>
                  <span className="text-xs">{currentUni.countryFlag}</span>
                </div>
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--text-primary)] text-[var(--accent-contrast)] hover:opacity-90 text-xs font-medium shadow-xs transition-all active:scale-95"
              >
                <User className="w-3.5 h-3.5 opacity-80" />
                <span>{navLabels.signIn}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
