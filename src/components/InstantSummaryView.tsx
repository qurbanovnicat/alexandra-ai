import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  GraduationCap,
  BrainCircuit,
  Volume2,
  VolumeX,
  RefreshCw,
  Lightbulb,
  AlertTriangle,
  FileCode,
  CheckCircle2,
  ArrowRight,
  Sliders,
  Copy,
  Check,
  Layers,
  ExternalLink,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { AcademicDocument, AcademicSummary, AcademicDifficulty, SynthesisCard } from '../types/academic';

interface InstantSummaryViewProps {
  document: AcademicDocument;
  academicLevel: AcademicDifficulty;
  onNavigateToTutor: (initialPrompt?: string) => void;
  onNavigateToReader: () => void;
  onNavigateToMastery: () => void;
  language: 'az' | 'en' | 'tr' | 'ru';
  synthesisCards?: SynthesisCard[];
  onRemoveSynthesisCard?: (id: string) => void;
  onOpenSourceDocument?: (docId: string) => void;
}

export const InstantSummaryView: React.FC<InstantSummaryViewProps> = ({
  document,
  academicLevel,
  onNavigateToTutor,
  onNavigateToReader,
  onNavigateToMastery,
  language,
  synthesisCards = [],
  onRemoveSynthesisCard,
  onOpenSourceDocument,
}) => {
  const [summary, setSummary] = useState<AcademicSummary | null>(document.preloadedSummary || null);
  const [loading, setLoading] = useState<boolean>(!document.preloadedSummary);
  const [copied, setCopied] = useState<boolean>(false);
  const [selectedLevel, setSelectedLevel] = useState<AcademicDifficulty>(academicLevel);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [audioLoading, setAudioLoading] = useState<boolean>(false);

  const t = {
    az: {
      titlePrefix: 'Akademik Sintez & İcraçı Sinopsis:',
      audioBtn: 'Mühazirə Sintezini Dinlə',
      audioStop: 'Audionu Dayandır',
      copyBtn: 'Kopyala',
      copiedBtn: 'Kopyalandı',
      readFull: 'Tam Risaləni Oxu',
      levelLabel: 'Dərəcə:',
      regenerate: 'Sintezi Yenilə',
      abstractTitle: 'İcraçı Elmi Sinopsis',
      discussQuestion: 'Bu tezis haqqında kafedra ilə müzakirə aparmaq istəyirsiniz?',
      discussBtn: 'Kafedra Müzakirəsi Aç',
      takeawaysTitle: 'Yüksək Ballı İmtahan Nəticələri',
      testRecall: 'Kolokvium Sınağı ilə Yoxla',
      analogyTitle: 'İntuitiv Mental Model və Fiziki Bənzətmə',
      pillarsTitle: 'Əsas Konseptual Dayaqlar & Dinamik Mexanizmlər',
      pillarsCount: 'fundamental prinsip',
      whyMatters: 'Əhəmiyyəti:',
      misconceptionsTitle: 'Tələbələrin Ən Çox Etdiyi Səhvlər və İmtahan Tələləri',
      myth: 'Yalnış Təsəvvür:',
      truth: 'Elmi Həqiqət:',
      formulasTitle: 'Formal Təriflər və İdarəedici Tənliklər',
      bottomBannerTitle: 'Kafedra professorları ilə mövzunu dərindən araşdırmağa hazırsınız?',
      bottomBannerSub: 'Prof. Eleanor Vance (Sokratik metod), Dr. Marcus Sterling (İntuitiv analoqlar) və ya Prof. Sarah Chen ilə akademik dialoq başladın.',
      enterFaculty: 'Kafedra Seminarına Keç',
      loadingTitle: 'Akademik Sintez Tərtib Edilir...',
      loadingSub: 'Əsas teoremlər çıxarılır, konseptual modellər və imtahan tələləri təhlil olunur.',
      crossLinkBadge: (title: string) => `Bu sintez «${title}» məqaləsindən ilhamlanaraq yaradılmışdır`,
      returnToReader: 'Mütaliəyə qayıt',
      curatedCardsTitle: 'Mütaliədən Çıxarılmış Sintez Kartları & Şərhlər',
      curatedCardsSub: 'Məqaləni oxuyarkən seçib topladığınız əsas tezislər və qeydlər',
    },
    en: {
      titlePrefix: 'Executive Scholarly Synthesis:',
      audioBtn: 'Listen to Synthesis',
      audioStop: 'Stop Audio',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      readFull: 'Read Full Treatise',
      levelLabel: 'Level:',
      regenerate: 'Re-Synthesize',
      abstractTitle: 'Executive Scholarly Synopsis',
      discussQuestion: 'Have questions regarding this overarching thesis?',
      discussBtn: 'Discuss in Seminar',
      takeawaysTitle: 'High-Yield Examination Takeaways',
      testRecall: 'Test Recall with Colloquium Quiz',
      analogyTitle: 'Intuitive Mental Model & Physical Analogy',
      pillarsTitle: 'Core Conceptual Pillars & Dynamic Mechanisms',
      pillarsCount: 'foundational principles',
      whyMatters: 'Scholarly significance:',
      misconceptionsTitle: 'Common Student Misconceptions & Examination Traps',
      myth: 'Common Myth:',
      truth: 'Scientific Reality:',
      formulasTitle: 'Formal Postulates & Governing Equations',
      bottomBannerTitle: 'Ready to examine this treatise with the faculty?',
      bottomBannerSub: 'Consult with Prof. Eleanor Vance (Socratic), Dr. Marcus Sterling (Intuition), or Prof. Sarah Chen.',
      enterFaculty: 'Enter Faculty Seminar',
      loadingTitle: 'Synthesizing Academic Framework...',
      loadingSub: 'Extracting primary theorems and formulating high-yield examination notes.',
      crossLinkBadge: (title: string) => `This synthesis was derived from the treatise "${title}"`,
      returnToReader: 'Return to Reader',
      curatedCardsTitle: 'Curated Synthesis Cards & Marginal Reflections',
      curatedCardsSub: 'Key passages and thoughts highlighted during your active reading',
    },
    tr: {
      titlePrefix: 'Akademik Sentez & Yönetici Özeti:',
      audioBtn: 'Sentezi Dinle',
      audioStop: 'Durdur',
      copyBtn: 'Kopyala',
      copiedBtn: 'Kopyalandı',
      readFull: 'Tam Metni Oku',
      levelLabel: 'Düzey:',
      regenerate: 'Sentezi Yenile',
      abstractTitle: 'Akademik Yönetici Özeti',
      discussQuestion: 'Bu tezle ilgili kürsüyle görüşmek ister misiniz?',
      discussBtn: 'Kürsüde Tartış',
      takeawaysTitle: 'Yüksek Puanlı Sınav Çıkarımları',
      testRecall: 'Sınavla Kendini Dene',
      analogyTitle: 'Sezgisel Zihinsel Model',
      pillarsTitle: 'Temel Kavramsal Dayanaklar',
      pillarsCount: 'temel ilke',
      whyMatters: 'Önemi:',
      misconceptionsTitle: 'Öğrenci Yanılgıları ve Sınav Tuzakları',
      myth: 'Yaygın Yanılgı:',
      truth: 'Bilimsel Gerçek:',
      formulasTitle: 'Tanımlar ve Denklemler',
      bottomBannerTitle: 'Kürsü hocalarıyla derinlemesine çalışmaya hazır mısınız?',
      bottomBannerSub: 'Sokratik yöntem, sezgisel benzetmeler veya analitik ispatlarla konuyu pekiştirin.',
      enterFaculty: 'Kürsü Seminerine Katıl',
      loadingTitle: 'Akademik Sentez Hazırlanıyor...',
      loadingSub: 'Temel ilkeler ve kavramsal mekanizmalar taranıyor.',
      crossLinkBadge: (title: string) => `Bu sentez «${title}» makalesinden ilham alınarak oluşturulmuştur`,
      returnToReader: 'Okumaya dön',
      curatedCardsTitle: 'Okumadan Alınan Sentez Kartları ve Yorumlar',
      curatedCardsSub: 'Makaleyi okurken derlediğiniz temel tezler ve notlar',
    },
    ru: {
      titlePrefix: 'Академический синтез и синопсис:',
      audioBtn: 'Слушать синтез',
      audioStop: 'Остановить аудио',
      copyBtn: 'Копировать',
      copiedBtn: 'Скопировано',
      readFull: 'Читать монографию',
      levelLabel: 'Уровень:',
      regenerate: 'Обновить синтез',
      abstractTitle: 'Академический синопсис',
      discussQuestion: 'Хотите обсудить тезисы с профессором кафедры?',
      discussBtn: 'Обсудить на семинаре',
      takeawaysTitle: 'Ключевые экзаменационные выводы',
      testRecall: 'Контрольный коллоквиум',
      analogyTitle: 'Интуитивная физическая модель',
      pillarsTitle: 'Фундаментальные концептуальные механизмы',
      pillarsCount: 'основных принципов',
      whyMatters: 'Значение:',
      misconceptionsTitle: 'Типичные ошибки студентов и ловушки на экзамене',
      myth: 'Заблуждение:',
      truth: 'Научный факт:',
      formulasTitle: 'Формальные определения и определяющие уравнения',
      bottomBannerTitle: 'Готовы разобрать трактат на семинаре?',
      bottomBannerSub: 'Начните сократический диалог с профессором Элеонор Вэнс или математический разбор с Сарой Чен.',
      enterFaculty: 'Войти на семинар кафедры',
      loadingTitle: 'Формирование академического синтеза...',
      loadingSub: 'Анализ базовых теорем и выделение понятийных опор.',
      crossLinkBadge: (title: string) => `Этот синтез создан на основе статьи «${title}»`,
      returnToReader: 'Вернуться к чтению',
      curatedCardsTitle: 'Карточки синтеза из чтения и заметки',
      curatedCardsSub: 'Ключевые фрагменты, выделенные в процессе вдумчивого чтения',
    },
  }[language];

  const fetchSummary = async (levelToUse = selectedLevel) => {
    setLoading(true);
    try {
      const res = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: document.title,
          subject: document.subject,
          text: document.fullText,
          level: levelToUse,
          language,
        }),
      });

      if (!res.ok) throw new Error('Summary generation failed');
      const data = await res.json();
      setSummary(data);
    } catch (err) {
      console.error(err);
      if (document.preloadedSummary) {
        setSummary(document.preloadedSummary);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!summary) {
      fetchSummary();
    }
  }, [document.id]);

  const handleToggleAudio = async () => {
    if (isPlayingAudio) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlayingAudio(false);
      return;
    }

    if (!summary) return;
    setAudioLoading(true);

    const speechScript = `${t.titlePrefix} ${document.title}. ${summary.executiveSummary}. ${summary.intuitiveAnalogy}`;

    try {
      const res = await fetch('/api/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: speechScript, voiceName: 'Kore' }),
      });
      const data = await res.json();

      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(speechScript);
        utterance.onend = () => setIsPlayingAudio(false);
        utterance.onerror = () => setIsPlayingAudio(false);
        window.speechSynthesis.speak(utterance);
        setIsPlayingAudio(true);
      }
    } catch (err) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(summary.executiveSummary);
        utterance.onend = () => setIsPlayingAudio(false);
        window.speechSynthesis.speak(utterance);
        setIsPlayingAudio(true);
      }
    } finally {
      setAudioLoading(false);
    }
  };

  const handleCopySummary = () => {
    if (!summary) return;
    const textToCopy = `=== ${document.title} ===\n\n${summary.executiveSummary}\n\n${summary.intuitiveAnalogy}\n\n${summary.highYieldTakeaways.map((takeaway) => `- ${takeaway}`).join('\n')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen pb-24 bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors">
      {/* Editorial Header Bar */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] pt-8 pb-8 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-2 font-mono">
                <span className="font-semibold text-[var(--text-primary)]">
                  {document.subject}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedLevel}</span>
              </div>
              <h1 className="font-serif-academic text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--text-primary)] tracking-tight leading-snug">
                {t.titlePrefix} {document.localizedContent?.[language]?.title || document.title}
              </h1>
              <p className="font-serif text-sm text-[var(--text-secondary)] italic mt-1">
                {document.author} · {document.institutionOrSource}
              </p>
            </div>

            {/* Top Toolbar Actions */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleToggleAudio}
                disabled={audioLoading}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-colors shadow-sm ${
                  isPlayingAudio
                    ? 'bg-amber-500/20 text-amber-500 border-amber-500/40 animate-pulse'
                    : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                }`}
              >
                {audioLoading ? (
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-[var(--text-primary)] border-t-transparent animate-spin" />
                ) : isPlayingAudio ? (
                  <VolumeX className="w-3.5 h-3.5" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
                <span>{isPlayingAudio ? t.audioStop : t.audioBtn}</span>
              </button>

              <button
                onClick={handleCopySummary}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] font-medium transition-colors shadow-sm"
                title="Sintezi kopyala"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? t.copiedBtn : t.copyBtn}</span>
              </button>

              {/* Adjust Level */}
              <div className="flex items-center bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg px-2 py-1 text-xs shadow-sm">
                <Sliders className="w-3.5 h-3.5 text-[var(--text-secondary)] mr-1.5" />
                <span className="text-[var(--text-muted)] mr-1 hidden sm:inline">{t.levelLabel}</span>
                <select
                  value={selectedLevel}
                  onChange={(e) => {
                    const newLevel = e.target.value as AcademicDifficulty;
                    setSelectedLevel(newLevel);
                    fetchSummary(newLevel);
                  }}
                  className="bg-transparent text-xs text-[var(--text-primary)] font-semibold outline-none cursor-pointer"
                >
                  <option value="Introductory" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Introductory</option>
                  <option value="Undergraduate" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Undergraduate</option>
                  <option value="Graduate" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Graduate</option>
                  <option value="Advanced Research" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Research</option>
                </select>
                <button
                  onClick={() => fetchSummary()}
                  disabled={loading}
                  title={t.regenerate}
                  className="ml-2 p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[var(--text-primary)]' : ''}`} />
                </button>
              </div>

              <button
                onClick={onNavigateToReader}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--text-primary)] hover:opacity-90 text-[var(--accent-contrast)] text-xs font-semibold transition-all shadow-sm"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{t.readFull}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {loading ? (
          <div className="py-24 text-center">
            <div className="w-10 h-10 rounded-full border-2 border-[var(--text-primary)] border-t-transparent animate-spin mx-auto mb-4" />
            <h3 className="font-serif-academic text-xl font-bold text-[var(--text-primary)]">
              {t.loadingTitle}
            </h3>
            <p className="text-xs text-[var(--text-muted)] mt-1 max-w-md mx-auto">
              {t.loadingSub}
            </p>
          </div>
        ) : summary ? (
          <div className="space-y-8">
            {/* Automatic Cross-Link Banner ("Bu sintez filan məqalədən ilhamlanaraq yaradılmışdır") */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-transparent border border-indigo-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-0.5">
                    <Sparkles className="w-3 h-3" />
                    <span>Bilik Şəbəkəsi Əlaqəsi</span>
                  </div>
                  <h4 className="text-sm font-semibold font-serif text-[var(--text-primary)]">
                    {t.crossLinkBadge(document.title)}
                  </h4>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    {document.author} · {document.subject} · {document.readingTime} dəq. mütaliə
                  </p>
                </div>
              </div>

              <button
                onClick={onNavigateToReader}
                className="shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)] text-[var(--text-primary)] text-xs font-semibold border border-[var(--border-subtle)] transition-all shadow-sm group"
              >
                <span>{t.returnToReader}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            {/* Curated Synthesis Cards Section (if user collected snippets from Reader) */}
            {synthesisCards.length > 0 && (
              <div className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-surface)] border border-indigo-500/30 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-indigo-500" />
                    <h3 className="font-serif-academic text-sm sm:text-base font-bold text-[var(--text-primary)]">
                      {t.curatedCardsTitle}
                    </h3>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                      {synthesisCards.length}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] hidden sm:block">
                    {t.curatedCardsSub}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {synthesisCards.map((card, idx) => (
                    <div
                      key={card.id}
                      className="p-3.5 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] hover:border-indigo-500/40 transition-all flex flex-col justify-between space-y-2 group"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] mb-1.5">
                          <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                            #{idx + 1} Tezis
                          </span>
                          {onRemoveSynthesisCard && (
                            <button
                              onClick={() => onRemoveSynthesisCard(card.id)}
                              className="opacity-0 group-hover:opacity-100 p-1 text-[var(--text-muted)] hover:text-red-500 transition-all"
                              title="Sil"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                        <p className="text-xs font-serif italic text-[var(--text-primary)] leading-relaxed border-l-2 border-indigo-500/50 pl-2">
                          "{card.snippet}"
                        </p>
                        {card.commentary && (
                          <p className="text-xs text-[var(--text-secondary)] mt-2 pt-2 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 rounded">
                            <strong className="text-[var(--text-primary)] font-medium">Qeyd: </strong>
                            {card.commentary}
                          </p>
                        )}
                      </div>

                      <div className="pt-2 text-[10px] text-[var(--text-muted)] flex items-center justify-between">
                        <span className="truncate max-w-[180px]">{card.sourceDocTitle}</span>
                        {onOpenSourceDocument && (
                          <button
                            onClick={() => onOpenSourceDocument(card.sourceDocId)}
                            className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-0.5"
                          >
                            <span>Aç</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 1. Executive Synopsis & High-Yield Takeaways */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Executive Abstract Card */}
              <div className="lg:col-span-2 p-6 sm:p-8 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm relative">
                <h2 className="font-serif-academic text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] mb-3">
                  {t.abstractTitle}
                </h2>
                <p className="font-serif text-base sm:text-lg leading-relaxed text-[var(--text-primary)]">
                  {summary.executiveSummary}
                </p>

                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                  <span className="text-xs text-[var(--text-muted)] italic font-serif">
                    {t.discussQuestion}
                  </span>
                  <button
                    onClick={() => onNavigateToTutor(`"${summary.executiveSummary}" fikrini kafedra kontekstində təhlil edək.`)}
                    className="text-xs font-semibold text-[var(--text-primary)] hover:opacity-80 flex items-center gap-1"
                  >
                    <span>{t.discussBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* High-Yield Takeaways */}
              <div className="p-6 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-academic text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] mb-3 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[var(--text-secondary)]" />
                    <span>{t.takeawaysTitle}</span>
                  </h3>
                  <ul className="space-y-3 mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {summary.highYieldTakeaways.map((takeaway, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-secondary)] mt-1.5 shrink-0" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
                  <button
                    onClick={onNavigateToMastery}
                    className="w-full py-2 px-3 rounded-lg bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] flex items-center justify-center gap-2 transition-colors"
                  >
                    <BrainCircuit className="w-4 h-4" />
                    <span>{t.testRecall}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 2. The Intuitive Mental Model */}
            <div className="p-6 sm:p-8 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)]">
              <div className="flex items-center gap-2.5 mb-2">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <h3 className="font-serif-academic text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  {t.analogyTitle}
                </h3>
              </div>
              <p className="font-serif text-base sm:text-lg leading-relaxed text-[var(--text-primary)] italic pl-3 border-l-2 border-[var(--text-muted)] my-2">
                "{summary.intuitiveAnalogy}"
              </p>
            </div>

            {/* 3. Core Conceptual Pillars */}
            <div>
              <div className="flex items-center justify-between mb-4 border-b border-[var(--border-subtle)] pb-2">
                <h3 className="font-serif-academic text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[var(--text-secondary)]" />
                  <span>{t.pillarsTitle}</span>
                </h3>
                <span className="text-xs text-[var(--text-muted)] font-mono">
                  {summary.corePillars.length} {t.pillarsCount}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {summary.corePillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-mono text-[var(--text-muted)] block mb-1">
                        Aksiom / Sütun 0{idx + 1}
                      </span>
                      <h4 className="font-serif-academic font-bold text-base text-[var(--text-primary)] mb-2">
                        {pillar.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)] font-serif mb-4">
                        {pillar.explanation}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)]">
                      <strong className="text-[var(--text-primary)] font-medium">{t.whyMatters}</strong> {pillar.significance}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Common Student Misconceptions */}
            <div className="p-6 sm:p-8 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm">
              <div className="flex items-center gap-2.5 mb-4">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <h3 className="font-serif-academic text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  {t.misconceptionsTitle}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                {summary.studentMisconceptions.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-xs space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-rose-500 shrink-0">{t.myth}</span>
                      <span className="text-[var(--text-secondary)] italic font-serif">{item.misconception}</span>
                    </div>
                    <div className="flex items-start gap-2 pt-2 border-t border-[var(--border-subtle)]">
                      <span className="font-bold text-emerald-500 shrink-0">{t.truth}</span>
                      <span className="text-[var(--text-primary)]">{item.correction}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Key Definitions & Postulates */}
            <div>
              <h3 className="font-serif-academic text-lg font-bold text-[var(--text-primary)] flex items-center gap-2 mb-4 border-b border-[var(--border-subtle)] pb-2">
                <FileCode className="w-4 h-4 text-[var(--text-secondary)]" />
                <span>{t.formulasTitle}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {summary.keyDefinitionsOrFormulas.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm text-xs">
                    <div className="font-mono font-semibold text-[var(--text-primary)] mb-1.5 break-all">
                      {item.term}
                    </div>
                    <div className="text-[var(--text-secondary)] leading-relaxed font-serif">
                      {item.definition}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Faculty Seminar CTA */}
            <div className="mt-12 p-8 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-serif-academic text-xl font-bold text-[var(--text-primary)]">
                  {t.bottomBannerTitle}
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-1 max-w-xl font-serif">
                  {t.bottomBannerSub}
                </p>
              </div>

              <button
                onClick={() => onNavigateToTutor()}
                className="px-5 py-2.5 rounded-lg bg-[var(--text-primary)] hover:opacity-90 text-[var(--accent-contrast)] font-medium text-xs flex items-center gap-2 transition-all shadow-sm shrink-0"
              >
                <GraduationCap className="w-4 h-4" />
                <span>{t.enterFaculty}</span>
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
