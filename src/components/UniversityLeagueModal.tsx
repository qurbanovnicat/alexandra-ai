import React, { useState, useEffect } from 'react';
import {
  X,
  Trophy,
  Flame,
  Award,
  TrendingUp,
  Users,
  GraduationCap,
  Sparkles,
  BookOpen,
  BrainCircuit,
  Search,
  CheckCircle2,
  ShieldAlert,
  ArrowUpRight,
  Crown,
  Medal,
} from 'lucide-react';
import {
  getUniversityLeaderboard,
  CURRENT_SEASON_INFO,
  getUserScholarXP,
  LeagueEntry,
  LEAGUE_UPDATED_EVENT,
} from '../data/universityLeague';
import { UNIVERSITIES, University } from '../data/universities';
import { StudentProfile } from '../lib/firebase';

interface UniversityLeagueModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: StudentProfile | null;
  onNavigateTab?: (tab: 'catalog' | 'reader' | 'mastery') => void;
  language: 'az' | 'en' | 'tr' | 'ru';
}

export const UniversityLeagueModal: React.FC<UniversityLeagueModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onNavigateTab,
  language,
}) => {
  const [regionFilter, setRegionFilter] = useState<'all' | 'az' | 'tr' | 'world'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [userXP, setUserXP] = useState(getUserScholarXP());

  const userUniId = currentUser?.universityId || 'beu';
  const [leaderboard, setLeaderboard] = useState<LeagueEntry[]>(() =>
    getUniversityLeaderboard(userUniId)
  );

  useEffect(() => {
    const handleUpdate = () => {
      setUserXP(getUserScholarXP());
      setLeaderboard(getUniversityLeaderboard(currentUser?.universityId || 'beu'));
    };
    window.addEventListener(LEAGUE_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(LEAGUE_UPDATED_EVENT, handleUpdate);
  }, [currentUser?.universityId]);

  if (!isOpen) return null;

  const t = {
    az: {
      title: 'Universitetlər Arası Elmi Liqa & Qran-Pri',
      subtitle: 'Tələbələrin və alimlərin mütaliə və tədqiqat fəallığı üzrə canlı qlobal reytinqi.',
      season: CURRENT_SEASON_INFO.seasonTitle,
      trophy: CURRENT_SEASON_INFO.trophyName,
      timeLeft: `${CURRENT_SEASON_INFO.daysRemaining} gün ${CURRENT_SEASON_INFO.hoursRemaining} saat qalıb`,
      allTab: 'Hamısı (Qlobal)',
      azTab: '🇦🇿 Azərbaycan',
      trTab: '🇹🇷 Türkiyə',
      worldTab: '🌐 Beynəlxalq',
      searchPlaceholder: 'Universitet və ya şəhər axtar...',
      rankCol: 'Sıra',
      uniCol: 'Universitet & Region',
      divisionCol: 'Liqa Qrupu',
      mvpCol: 'Top Tədqiqatçı',
      scholarsCol: 'Fəal Alimlər',
      xpCol: 'Elmi XP Xalı',
      yourUniTitle: 'Sizin Universitetiniz',
      yourContribution: 'Sizin töhfəniz:',
      boostAction: 'Elmi Xal Qazan & Universitetini Zirvəyə Qaldır',
      readBtn: 'Mütaliə Et (+10 XP/dəq)',
      quizBtn: 'Kolokvium Testi (+50 XP)',
      diamondDiv: '💎 Elit Qran-Pri',
      goldDiv: '🥇 Milli Çempionat',
      silverDiv: '🥈 Gümüş Liqa',
    },
    en: {
      title: 'Inter-University Scholarly League & Grand Prix',
      subtitle: 'Live global standing based on scholarly reading, quizzes, and research engagement.',
      season: CURRENT_SEASON_INFO.seasonTitle,
      trophy: CURRENT_SEASON_INFO.trophyName,
      timeLeft: `${CURRENT_SEASON_INFO.daysRemaining}d ${CURRENT_SEASON_INFO.hoursRemaining}h remaining`,
      allTab: 'All (Global)',
      azTab: '🇦🇿 Azerbaijan',
      trTab: '🇹🇷 Turkey',
      worldTab: '🌐 World',
      searchPlaceholder: 'Search university or city...',
      rankCol: 'Rank',
      uniCol: 'University & Campus',
      divisionCol: 'Division',
      mvpCol: 'Lead Scholar',
      scholarsCol: 'Active Scholars',
      xpCol: 'Scholar XP',
      yourUniTitle: 'Your University',
      yourContribution: 'Your contribution:',
      boostAction: 'Earn Research XP & Boost Your University',
      readBtn: 'Read Treatise (+10 XP/min)',
      quizBtn: 'Take Colloquium (+50 XP)',
      diamondDiv: '💎 Diamond Elite',
      goldDiv: '🥇 Gold Championship',
      silverDiv: '🥈 Silver Division',
    },
    tr: {
      title: 'Üniversiteler Arası Bilimsel Lig & Grand Prix',
      subtitle: 'Öğrenci ve akademisyenlerin okuma ve araştırma etkinliğine dayalı canlı küresel sıralama.',
      season: CURRENT_SEASON_INFO.seasonTitle,
      trophy: CURRENT_SEASON_INFO.trophyName,
      timeLeft: `${CURRENT_SEASON_INFO.daysRemaining} gün kaldı`,
      allTab: 'Tümü (Global)',
      azTab: '🇦🇿 Azerbaycan',
      trTab: '🇹🇷 Türkiye',
      worldTab: '🌐 Dünya',
      searchPlaceholder: 'Üniversite veya şehir ara...',
      rankCol: 'Sıra',
      uniCol: 'Üniversite',
      divisionCol: 'Lig Klasmanı',
      mvpCol: 'En Başarılı Araştırmacı',
      scholarsCol: 'Aktif Öğrenci',
      xpCol: 'Akademik XP',
      yourUniTitle: 'Üniversiteniz',
      yourContribution: 'Sizin katkınız:',
      boostAction: 'Puan Kazan & Üniversiteni Zirveye Taşı',
      readBtn: 'Eser Oku (+10 XP)',
      quizBtn: 'Kolokyum Testi (+50 XP)',
      diamondDiv: '💎 Elmas Elit',
      goldDiv: '🥇 Altın Şampiyona',
      silverDiv: '🥈 Gümüş Klasman',
    },
    ru: {
      title: 'Межуниверситетская академическая лига',
      subtitle: 'Глобальный рейтинг университетов по активности чтения и результатам коллоквиумов.',
      season: CURRENT_SEASON_INFO.seasonTitle,
      trophy: CURRENT_SEASON_INFO.trophyName,
      timeLeft: `Осталось: ${CURRENT_SEASON_INFO.daysRemaining} дн.`,
      allTab: 'Все (Глобальный)',
      azTab: '🇦🇿 Азербайджан',
      trTab: '🇹🇷 Турция',
      worldTab: '🌐 Международные',
      searchPlaceholder: 'Поиск университета...',
      rankCol: 'Ранг',
      uniCol: 'Университет',
      divisionCol: 'Дивизион',
      mvpCol: 'Ведущий исследователь',
      scholarsCol: 'Студентов',
      xpCol: 'Очки Scholar XP',
      yourUniTitle: 'Ваш Университет',
      yourContribution: 'Ваш вклад:',
      boostAction: 'Зарабатывайте XP и продвигайте свой университет',
      readBtn: 'Читать (+10 XP)',
      quizBtn: 'Коллоквиум (+50 XP)',
      diamondDiv: '💎 Бриллиантовая элита',
      goldDiv: '🥇 Золотой дивизион',
      silverDiv: '🥈 Серебряная лига',
    },
  }[language];

  const filteredEntries = leaderboard.filter((entry) => {
    if (regionFilter !== 'all' && entry.university.country !== regionFilter) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        entry.university.name.toLowerCase().includes(q) ||
        entry.university.shortName.toLowerCase().includes(q) ||
        entry.university.city.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const userEntry = leaderboard.find((e) => e.isUserUniversity);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in text-[var(--text-primary)]">
      <div className="relative w-full max-w-4xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-2xl overflow-hidden text-[var(--text-primary)] max-h-[90vh] flex flex-col">
        {/* Header Banner */}
        <div className="relative px-6 py-5 border-b border-[var(--border-subtle)] bg-gradient-to-r from-amber-500/10 via-[var(--bg-surface-muted)] to-sky-500/10 shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] transition-colors"
            title="Bağla"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-start gap-4 pr-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-white flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
              <Trophy className="w-6 h-6" />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-serif-academic text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {t.title}
                </h2>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500 text-stone-950 shadow-sm">
                  <Flame className="w-3 h-3 fill-current" />
                  MÖVSÜM #{CURRENT_SEASON_INFO.seasonNumber}
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                {t.subtitle}
              </p>
              <div className="flex items-center gap-3 mt-2 text-[11px] text-[var(--text-muted)] flex-wrap">
                <span className="font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  {t.trophy}
                </span>
                <span>•</span>
                <span className="font-mono bg-[var(--bg-canvas)] px-2 py-0.5 rounded border border-[var(--border-subtle)]">
                  ⏳ {t.timeLeft}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* User's University Spotlight Card */}
        {userEntry && (
          <div className="mx-6 mt-4 p-3.5 rounded-xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-[var(--bg-surface-muted)] to-amber-500/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--bg-surface)] border border-amber-500/40 flex items-center justify-center text-xl shadow-inner shrink-0">
                {userEntry.university.countryFlag}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold tracking-wider text-amber-600 dark:text-amber-400 uppercase">
                    {t.yourUniTitle}
                  </span>
                  <span className="font-mono text-xs font-bold px-1.5 py-0.2 bg-amber-500/20 text-amber-700 dark:text-amber-300 rounded">
                    Sıra #{userEntry.rank}
                  </span>
                </div>
                <h4 className="font-serif-academic text-sm sm:text-base font-bold text-[var(--text-primary)]">
                  {userEntry.university.name} ({userEntry.university.shortName})
                </h4>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {t.yourContribution} <strong className="text-emerald-600 font-semibold font-mono">+{userXP.toLocaleString()} Scholar XP</strong> (Ümumi: {userEntry.totalScore.toLocaleString()} XP)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {onNavigateTab && (
                <>
                  <button
                    onClick={() => {
                      onClose();
                      onNavigateTab('reader');
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 bg-[var(--text-primary)] hover:opacity-90 text-[var(--accent-contrast)] text-xs font-medium rounded-lg shadow-sm transition-all"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{t.readBtn}</span>
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      onNavigateTab('mastery');
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 border border-[var(--border-subtle)] hover:bg-[var(--bg-canvas)] text-[var(--text-primary)] text-xs font-medium rounded-lg shadow-sm transition-all"
                  >
                    <BrainCircuit className="w-3.5 h-3.5 text-amber-500" />
                    <span>{t.quizBtn}</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {/* Filter Controls & Search */}
        <div className="px-6 py-3 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-1 bg-[var(--bg-surface-muted)] p-1 rounded-xl border border-[var(--border-subtle)] w-full sm:w-auto text-xs font-medium">
            <button
              onClick={() => setRegionFilter('all')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                regionFilter === 'all'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.allTab}
            </button>
            <button
              onClick={() => setRegionFilter('az')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                regionFilter === 'az'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.azTab}
            </button>
            <button
              onClick={() => setRegionFilter('tr')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                regionFilter === 'tr'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.trTab}
            </button>
            <button
              onClick={() => setRegionFilter('world')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                regionFilter === 'world'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.worldTab}
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-amber-500"
            />
          </div>
        </div>

        {/* Leaderboard Table List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-2.5">
          {filteredEntries.map((entry) => {
            const isTop1 = entry.rank === 1;
            const isTop2 = entry.rank === 2;
            const isTop3 = entry.rank === 3;

            return (
              <div
                key={entry.university.id}
                className={`flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl border transition-all ${
                  entry.isUserUniversity
                    ? 'bg-amber-500/10 border-amber-500/50 shadow-md ring-1 ring-amber-500/30'
                    : isTop1
                    ? 'bg-amber-500/5 border-amber-400/30'
                    : isTop2
                    ? 'bg-slate-500/5 border-slate-300/30'
                    : isTop3
                    ? 'bg-orange-500/5 border-orange-400/30'
                    : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] hover:border-[var(--text-muted)]'
                }`}
              >
                {/* Left: Rank & Uni Details */}
                <div className="flex items-center gap-3 min-w-0">
                  {/* Rank Badge */}
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm font-mono shrink-0">
                    {isTop1 ? (
                      <span className="text-xl">🥇</span>
                    ) : isTop2 ? (
                      <span className="text-xl">🥈</span>
                    ) : isTop3 ? (
                      <span className="text-xl">🥉</span>
                    ) : (
                      <span className="text-[var(--text-muted)]">#{entry.rank}</span>
                    )}
                  </div>

                  {/* Flag / Logo Icon */}
                  <div className="w-10 h-10 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-lg shadow-sm shrink-0">
                    {entry.university.countryFlag}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-serif-academic text-sm font-bold text-[var(--text-primary)] truncate">
                        {entry.university.name}
                      </h4>
                      <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] font-semibold">
                        {entry.university.shortName}
                      </span>
                      {entry.isUserUniversity && (
                        <span className="text-[10px] bg-amber-500 text-stone-950 font-bold px-1.5 py-0.5 rounded">
                          SİZİN UNİ
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)] truncate mt-0.5">
                      <span>{entry.university.city}</span>
                      <span>·</span>
                      <span>{t.mvpCol}: <strong className="text-[var(--text-secondary)]">{entry.mvpStudent}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Right: Division & XP Score */}
                <div className="flex items-center justify-between sm:justify-end gap-4 mt-2 sm:mt-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[var(--border-subtle)] shrink-0">
                  <div className="text-left sm:text-right">
                    <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded border mb-0.5 ${
                      entry.division === 'diamond'
                        ? 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/30'
                        : entry.division === 'gold'
                        ? 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/30'
                        : 'text-slate-600 dark:text-slate-400 bg-slate-500/10 border-slate-500/30'
                    }`}>
                      {entry.division === 'diamond'
                        ? t.diamondDiv
                        : entry.division === 'gold'
                        ? t.goldDiv
                        : t.silverDiv}
                    </span>
                    <div className="text-[11px] text-[var(--text-muted)] flex items-center sm:justify-end gap-1">
                      <Users className="w-3 h-3" />
                      <span>{entry.activeScholarsCount.toLocaleString()} {t.scholarsCol}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-serif-academic text-base font-bold text-amber-600 dark:text-amber-400 font-mono">
                      {entry.totalScore.toLocaleString()} <span className="text-xs font-sans">XP</span>
                    </div>
                    <div className="text-[10px] text-emerald-600 font-semibold flex items-center justify-end gap-0.5 font-mono">
                      <TrendingUp className="w-3 h-3" />
                      +{entry.weeklyGrowthPercent}%
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="px-6 py-3.5 bg-[var(--bg-surface-muted)] border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--text-muted)] shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Xallar hər oxunmuş səhifə, test və elmi konspektlə avtomatik artır.</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[var(--text-primary)] text-[var(--accent-contrast)] rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Tamam
          </button>
        </div>
      </div>
    </div>
  );
};
