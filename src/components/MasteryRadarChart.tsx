import React, { useState, useId } from 'react';
import {
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  BookOpen,
  Award,
  Zap,
  ArrowRight,
  Filter,
  Sparkles,
  Info,
  RotateCcw,
  Target,
  BarChart3,
  HelpCircle,
  Eye,
} from 'lucide-react';
import { AcademicDocument, AcademicSubject } from '../types/academic';
import {
  SubjectRadarMetric,
  DocumentStudyRecord,
  formatStudyTime,
  logDocumentTime,
} from '../lib/learningTracker';

interface MasteryRadarChartProps {
  metrics: SubjectRadarMetric[];
  records: Record<string, DocumentStudyRecord>;
  allDocuments: AcademicDocument[];
  onSelectDocument: (doc: AcademicDocument, tab: 'reader' | 'summary' | 'tutor' | 'mastery') => void;
  language: 'az' | 'en' | 'tr' | 'ru';
}

export const MasteryRadarChart: React.FC<MasteryRadarChartProps> = ({
  metrics,
  records,
  allDocuments,
  onSelectDocument,
  language,
}) => {
  const chartId = useId();
  const [selectedSubject, setSelectedSubject] = useState<AcademicSubject | null>(null);
  const [layerFilter, setLayerFilter] = useState<'both' | 'mastery' | 'time'>('both');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeTabFilter, setActiveTabFilter] = useState<string>('all');

  const t = {
    az: {
      badge: 'Elmi Tərəqqi & Diaqnostika',
      title: 'Akademik Radar & Səriştə Profili',
      subtitle:
        'Sənədlər üzrə sərf olunan oxu vaxtı və kolokvium nəticələrinin çoxölçülü analitik təsviri',
      layerBoth: 'Zaman & Qavrama',
      layerMastery: 'Yalnız Qavrama (Mastery)',
      layerTime: 'Yalnız Vaxt (Time Spent)',
      legendTime: 'Sərf Olunan Vaxt (İnvestisiya)',
      legendMastery: 'Akademik Qavrama (Kolokvium)',
      strengthsTitle: 'Akademik Üstünlüklər (Strengths)',
      strengthsSubtitle: 'Yüksək mənimsəmə və dərin konseptual dərketmə nümayiş etdirilən sahələr',
      weaknessesTitle: 'İnkişaf Sahələri & Boşluqlar (Weaknesses & Gaps)',
      weaknessesSubtitle: 'Diaqnostik sınaqlarda xəta müşahidə edilən və ya tədqiqat tələb olunan mövzular',
      actionStudy: 'Traktatı Tədqiq Et',
      actionQuiz: 'Sınaqdan Keç',
      tableTitle: 'Sənədlər üzrə Mütaliə Jurnalı',
      tableSubtitle: 'Hər bir elmi əsər üzrə real vaxtda qeydə alınmış oxu müddəti və kolokvium göstəricisi',
      colDoc: 'Elmi Traktat',
      colSubject: 'Fənn',
      colTime: 'Oxu Vaxtı',
      colScore: 'Kolokvium Nəticəsi',
      colStatus: 'Status',
      colAction: 'Əməliyyat',
      totalStudyTime: 'Ümumi Tədqiqat Müddəti:',
      activeDocs: 'Öyrənilən Sənədlər:',
      highestMastery: 'Ən Yüksək Səriştə:',
      simulateSprint: '+5 Dəqiqə Tədqiqat Əlavə Et',
      sprintNotice: 'Canlı vaxt sayğacı arxa planda oxu zalında aktiv işləyir.',
      statusStrength: 'Güclü Səriştə',
      statusDeveloping: 'İnkişafda',
      statusWeakness: 'Diqqət Tələb Edir',
      statusUnexplored: 'Tədqiq Edilməyib',
      notTestedYet: 'Sınaq verilməyib',
    },
    en: {
      badge: 'Academic Progress & Diagnostics',
      title: 'Academic Radar & Competency Profile',
      subtitle:
        'Multi-dimensional analytical visualization of reading time invested and colloquium comprehension scores',
      layerBoth: 'Time & Mastery',
      layerMastery: 'Mastery Only',
      layerTime: 'Time Spent Only',
      legendTime: 'Time Invested (Dedication)',
      legendMastery: 'Scholarly Mastery (Quiz)',
      strengthsTitle: 'Academic Strengths',
      strengthsSubtitle: 'Disciplines with superior conceptual retention and verified mastery',
      weaknessesTitle: 'Areas for Growth & Gaps',
      weaknessesSubtitle: 'Concepts with diagnostic pitfalls or insufficient dedicated reading',
      actionStudy: 'Study Treatise',
      actionQuiz: 'Take Quiz',
      tableTitle: 'Document Learning Log',
      tableSubtitle: 'Detailed time invested and comprehension diagnostic per treatise',
      colDoc: 'Scholarly Treatise',
      colSubject: 'Discipline',
      colTime: 'Time Spent',
      colScore: 'Colloquium Score',
      colStatus: 'Status',
      colAction: 'Action',
      totalStudyTime: 'Total Study Time:',
      activeDocs: 'Studied Documents:',
      highestMastery: 'Top Competency:',
      simulateSprint: '+5 Min Quick Study Sprint',
      sprintNotice: 'Active reading time is continuously tracked while studying in the Reader.',
      statusStrength: 'Mastered',
      statusDeveloping: 'Developing',
      statusWeakness: 'Needs Review',
      statusUnexplored: 'Unexplored',
      notTestedYet: 'Not assessed yet',
    },
    tr: {
      badge: 'Akademik İlerleme & Tanı',
      title: 'Akademik Radar & Yetkinlik Profili',
      subtitle:
        'Okuma süresi ve kolokyum kavrama puanlarının çok boyutlu analitik görselleştirmesi',
      layerBoth: 'Zaman & Kavrama',
      layerMastery: 'Yalnız Kavrama',
      layerTime: 'Yalnız Zaman',
      legendTime: 'Harcanan Zaman (Emek)',
      legendMastery: 'Akademik Kavrama (Sınav)',
      strengthsTitle: 'Akademik Güçlü Yönler',
      strengthsSubtitle: 'Yüksek kavrama ve sağlam kavramsal temele sahip alanlar',
      weaknessesTitle: 'Gelişim Alanları ve Boşluklar',
      weaknessesSubtitle: 'Daha fazla okuma veya tekrar gerektiren eksik konular',
      actionStudy: 'Risaleyi İncele',
      actionQuiz: 'Sınava Başla',
      tableTitle: 'Belge Okuma Günlüğü',
      tableSubtitle: 'Her bir bilimsel metin için kaydedilmiş okuma süreleri ve sınav sonuçları',
      colDoc: 'Bilimsel Risale',
      colSubject: 'Disiplin',
      colTime: 'Çalışma Süresi',
      colScore: 'Sınav Puanı',
      colStatus: 'Durum',
      colAction: 'İşlem',
      totalStudyTime: 'Toplam Çalışma Süresi:',
      activeDocs: 'İncelenen Metinler:',
      highestMastery: 'En Yüksek Başarı:',
      simulateSprint: '+5 Dk Hızlı Çalışma Ekle',
      sprintNotice: 'Okuma salonunda geçirilen süre arka planda otomatik kaydedilir.',
      statusStrength: 'Kavranmış',
      statusDeveloping: 'Gelişiyor',
      statusWeakness: 'Tekrar Gerekli',
      statusUnexplored: 'İncelenmedi',
      notTestedYet: 'Henüz sınanmadı',
    },
    ru: {
      badge: 'Академический прогресс и диагностика',
      title: 'Академический радар и профиль компетенций',
      subtitle:
        'Многомерная аналитическая визуализация времени чтения и результатов коллоквиумов',
      layerBoth: 'Время и усвоение',
      layerMastery: 'Только усвоение',
      layerTime: 'Только время',
      legendTime: 'Вложенное время',
      legendMastery: 'Академическое усвоение',
      strengthsTitle: 'Академические сильные стороны',
      strengthsSubtitle: 'Дисциплины с наивысшим уровнем понимания и проверенных знаний',
      weaknessesTitle: 'Области для развития и пробелы',
      weaknessesSubtitle: 'Темы, требующие повторного разбора и дополнительного времени',
      actionStudy: 'Изучить монографию',
      actionQuiz: 'Пройти тест',
      tableTitle: 'Журнал изучения документов',
      tableSubtitle: 'Детализированное время чтения и баллы тестирования по каждой работе',
      colDoc: 'Академический труд',
      colSubject: 'Дисциплина',
      colTime: 'Время чтения',
      colScore: 'Результат теста',
      colStatus: 'Статус',
      colAction: 'Действие',
      totalStudyTime: 'Общее время учебы:',
      activeDocs: 'Изучено работ:',
      highestMastery: 'Высшая компетенция:',
      simulateSprint: '+5 мин. к изучению',
      sprintNotice: 'Время автоматически учитывается при открытии читального зала.',
      statusStrength: 'Отлично усвоено',
      statusDeveloping: 'В процессе',
      statusWeakness: 'Требует внимания',
      statusUnexplored: 'Не изучено',
      notTestedYet: 'Тест не сдан',
    },
  }[language];

  // SVG Geometry Constants
  const size = 460;
  const center = size / 2;
  const radius = 155;
  const totalAxes = metrics.length || 6;
  const angleStep = (2 * Math.PI) / totalAxes;

  // Convert polar coordinates to Cartesian
  const polarToCartesian = (angle: number, distance: number) => {
    // Start from top (- PI / 2)
    const offsetAngle = angle - Math.PI / 2;
    return {
      x: center + distance * Math.cos(offsetAngle),
      y: center + distance * Math.sin(offsetAngle),
    };
  };

  // Generate web concentric rings (20%, 40%, 60%, 80%, 100%)
  const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];

  const getPolygonPoints = (dataValues: number[]) => {
    return dataValues
      .map((val, idx) => {
        const clamped = Math.max(5, Math.min(100, val));
        const dist = (clamped / 100) * radius;
        const pt = polarToCartesian(idx * angleStep, dist);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(' ');
  };

  const timeValues = metrics.map((m) => m.timeScore);
  const masteryValues = metrics.map((m) => m.masteryScore);

  const timePolygonPoints = getPolygonPoints(timeValues);
  const masteryPolygonPoints = getPolygonPoints(masteryValues);

  // Categorize strengths and weaknesses
  const strengths = metrics.filter((m) => m.status === 'strength');
  const weaknesses = metrics.filter((m) => m.status === 'weakness' || m.status === 'unexplored');
  const developing = metrics.filter((m) => m.status === 'developing');

  // Overall totals
  const totalTimeSeconds = Object.values(records).reduce(
    (acc, cur) => acc + (cur.secondsSpent || 0),
    0
  );
  const studiedDocsCount = Object.values(records).filter((r) => r.secondsSpent > 60).length;
  const bestMetric = [...metrics].sort((a, b) => b.masteryScore - a.masteryScore)[0];

  const handleSimulateSprint = (docId: string, title: string, subject: AcademicSubject) => {
    logDocumentTime(docId, title, subject, 300); // add 5 minutes (300s)
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Summary Banner Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-[var(--text-muted)] font-mono block">
              {t.totalStudyTime}
            </span>
            <span className="font-serif-academic text-lg font-bold text-[var(--text-primary)]">
              {formatStudyTime(totalTimeSeconds, language)}
            </span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-[var(--text-muted)] font-mono block">
              {t.activeDocs}
            </span>
            <span className="font-serif-academic text-lg font-bold text-[var(--text-primary)]">
              {studiedDocsCount} / {allDocuments.length} Traktat
            </span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-[var(--text-muted)] font-mono block">
              {t.highestMastery}
            </span>
            <span className="font-serif-academic text-lg font-bold text-[var(--text-primary)] truncate block max-w-[180px]">
              {bestMetric ? `${bestMetric.shortLabel} (${bestMetric.masteryScore}%)` : '—'}
            </span>
          </div>
        </div>
      </div>

      {/* Main Radar Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
          <div>
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-1 font-mono">
              <span className="px-2 py-0.5 rounded bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] font-semibold">
                {t.badge}
              </span>
              <span>·</span>
              <span className="text-emerald-500 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Tracker
              </span>
            </div>
            <h2 className="font-serif-academic text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              {t.title}
            </h2>
            <p className="font-serif text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
              {t.subtitle}
            </p>
          </div>

          {/* Layer Filter Controls */}
          <div className="flex items-center bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg p-1 text-xs self-start md:self-center">
            <button
              onClick={() => setLayerFilter('both')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-colors ${
                layerFilter === 'both'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.layerBoth}
            </button>
            <button
              onClick={() => setLayerFilter('mastery')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-colors ${
                layerFilter === 'mastery'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.layerMastery}
            </button>
            <button
              onClick={() => setLayerFilter('time')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-colors ${
                layerFilter === 'time'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.layerTime}
            </button>
          </div>
        </div>

        {/* Radar Graphic & Subject Inspector Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6">
          {/* Radar SVG Visualizer */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center relative">
            <div className="w-full max-w-[420px] aspect-square relative select-none">
              <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full overflow-visible">
                <defs>
                  {/* Gradients */}
                  <linearGradient id={`${chartId}-mastery-grad`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#059669" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient id={`${chartId}-time-grad`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.15" />
                  </linearGradient>
                  <filter id={`${chartId}-glow`} x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Concentric Web Rings */}
                {gridLevels.map((lvl, lvlIdx) => {
                  const ringRadius = lvl * radius;
                  const pts = Array.from({ length: totalAxes }, (_, i) => {
                    const pt = polarToCartesian(i * angleStep, ringRadius);
                    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
                  }).join(' ');

                  return (
                    <g key={lvlIdx}>
                      <polygon
                        points={pts}
                        fill="none"
                        stroke="currentColor"
                        className="text-[var(--border-subtle)]"
                        strokeWidth={lvlIdx === gridLevels.length - 1 ? '1.5' : '1'}
                        strokeDasharray={lvlIdx < gridLevels.length - 1 ? '3 3' : undefined}
                      />
                      {/* Label percentage on top axis */}
                      <text
                        x={center + 6}
                        y={center - ringRadius + 4}
                        className="fill-[var(--text-muted)] text-[9px] font-mono select-none"
                      >
                        {Math.round(lvl * 100)}%
                      </text>
                    </g>
                  );
                })}

                {/* Radial Ray Lines */}
                {metrics.map((_, i) => {
                  const rayEnd = polarToCartesian(i * angleStep, radius);
                  return (
                    <line
                      key={i}
                      x1={center}
                      y1={center}
                      x2={rayEnd.x}
                      y2={rayEnd.y}
                      stroke="currentColor"
                      className="text-[var(--border-subtle)]"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Layer 1: Time Dedication Polygon */}
                {(layerFilter === 'both' || layerFilter === 'time') && (
                  <g className="transition-all duration-500">
                    <polygon
                      points={timePolygonPoints}
                      fill={`url(#${chartId}-time-grad)`}
                      stroke="#6366f1"
                      strokeWidth="2"
                      strokeLinejoin="round"
                      className="transition-all duration-300"
                    />
                    {timeValues.map((val, i) => {
                      const dist = (Math.max(5, Math.min(100, val)) / 100) * radius;
                      const pt = polarToCartesian(i * angleStep, dist);
                      return (
                        <circle
                          key={`time-pt-${i}`}
                          cx={pt.x}
                          cy={pt.y}
                          r={hoveredIndex === i ? 6 : 4}
                          className="fill-indigo-500 stroke-[var(--bg-surface)] stroke-2 cursor-pointer transition-all"
                          onMouseEnter={() => setHoveredIndex(i)}
                          onMouseLeave={() => setHoveredIndex(null)}
                          onClick={() => setSelectedSubject(metrics[i].subject)}
                        />
                      );
                    })}
                  </g>
                )}

                {/* Layer 2: Scholarly Mastery Polygon */}
                {(layerFilter === 'both' || layerFilter === 'mastery') && (
                  <g className="transition-all duration-500">
                    <polygon
                      points={masteryPolygonPoints}
                      fill={`url(#${chartId}-mastery-grad)`}
                      stroke="#10b981"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      filter={`url(#${chartId}-glow)`}
                      className="transition-all duration-300"
                    />
                    {masteryValues.map((val, i) => {
                      const dist = (Math.max(5, Math.min(100, val)) / 100) * radius;
                      const pt = polarToCartesian(i * angleStep, dist);
                      return (
                        <circle
                          key={`mastery-pt-${i}`}
                          cx={pt.x}
                          cy={pt.y}
                          r={hoveredIndex === i ? 6.5 : 4.5}
                          className="fill-emerald-500 stroke-[var(--bg-surface)] stroke-2 cursor-pointer transition-all"
                          onMouseEnter={() => setHoveredIndex(i)}
                          onMouseLeave={() => setHoveredIndex(null)}
                          onClick={() => setSelectedSubject(metrics[i].subject)}
                        />
                      );
                    })}
                  </g>
                )}

                {/* Axis Labels Around Perimeter */}
                {metrics.map((m, i) => {
                  const labelDist = radius + 32;
                  const pt = polarToCartesian(i * angleStep, labelDist);
                  const isHovered = hoveredIndex === i || selectedSubject === m.subject;

                  // Text anchor based on x position
                  let textAnchor: 'middle' | 'start' | 'end' = 'middle';
                  if (pt.x < center - 20) textAnchor = 'end';
                  else if (pt.x > center + 20) textAnchor = 'start';

                  return (
                    <g
                      key={`lbl-${i}`}
                      className="cursor-pointer transition-all select-none"
                      onMouseEnter={() => setHoveredIndex(i)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onClick={() => setSelectedSubject(m.subject)}
                    >
                      <text
                        x={pt.x}
                        y={pt.y}
                        textAnchor={textAnchor}
                        className={`text-[11px] font-sans font-semibold transition-colors ${
                          isHovered
                            ? 'fill-[var(--text-primary)] font-bold'
                            : 'fill-[var(--text-secondary)]'
                        }`}
                      >
                        {m.shortLabel}
                      </text>
                      <text
                        x={pt.x}
                        y={pt.y + 13}
                        textAnchor={textAnchor}
                        className="text-[9px] font-mono fill-[var(--text-muted)]"
                      >
                        {m.masteryScore}% · {m.formattedTime}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Radar Legend */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-4 pt-4 border-t border-[var(--border-subtle)] text-xs">
              {(layerFilter === 'both' || layerFilter === 'mastery') && (
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 shadow-sm border border-emerald-400" />
                  <span className="font-medium text-[var(--text-primary)]">{t.legendMastery}</span>
                </div>
              )}
              {(layerFilter === 'both' || layerFilter === 'time') && (
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full bg-indigo-500 shadow-sm border border-indigo-400" />
                  <span className="font-medium text-[var(--text-primary)]">{t.legendTime}</span>
                </div>
              )}
            </div>
          </div>

          {/* Interactive Subject Deep-Dive / Inspector Panel */}
          <div className="lg:col-span-5 bg-[var(--bg-surface-muted)] rounded-xl p-5 border border-[var(--border-subtle)]">
            {(() => {
              const activeMetric =
                metrics.find((m) => m.subject === selectedSubject) ||
                (hoveredIndex !== null ? metrics[hoveredIndex] : metrics[0]);

              if (!activeMetric) return null;

              const statusColor =
                activeMetric.status === 'strength'
                  ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20'
                  : activeMetric.status === 'weakness'
                  ? 'text-rose-500 bg-rose-500/10 border-rose-500/20'
                  : activeMetric.status === 'developing'
                  ? 'text-amber-500 bg-amber-500/10 border-amber-500/20'
                  : 'text-zinc-500 bg-zinc-500/10 border-zinc-500/20';

              const statusLabel =
                activeMetric.status === 'strength'
                  ? t.statusStrength
                  : activeMetric.status === 'weakness'
                  ? t.statusWeakness
                  : activeMetric.status === 'developing'
                  ? t.statusDeveloping
                  : t.statusUnexplored;

              const recommendedDoc = allDocuments.find((d) => d.id === activeMetric.recommendedDocId);

              return (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider block">
                        Fənn Diaqnostikası
                      </span>
                      <h3 className="font-serif-academic text-lg font-bold text-[var(--text-primary)]">
                        {activeMetric.subject}
                      </h3>
                    </div>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${statusColor} shrink-0`}
                    >
                      {statusLabel}
                    </span>
                  </div>

                  {/* Dual Meters */}
                  <div className="space-y-2.5 pt-2">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[var(--text-secondary)] font-medium">
                          {t.legendMastery}:
                        </span>
                        <span className="font-mono font-bold text-emerald-500">
                          {activeMetric.masteryScore}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[var(--bg-canvas)] overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                          style={{ width: `${activeMetric.masteryScore}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[var(--text-secondary)] font-medium">
                          {t.legendTime}:
                        </span>
                        <span className="font-mono font-bold text-indigo-500">
                          {activeMetric.formattedTime} ({activeMetric.timeScore}%)
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[var(--bg-canvas)] overflow-hidden">
                        <div
                          className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                          style={{ width: `${activeMetric.timeScore}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs space-y-2">
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[var(--text-primary)] block font-semibold">
                          Qavrama Statusu:
                        </strong>
                        <p className="text-[var(--text-secondary)] leading-relaxed">
                          {activeMetric.strengthHighlight}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 pt-1 border-t border-[var(--border-subtle)]">
                      <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[var(--text-primary)] block font-semibold">
                          Diaqnostik Tövsiyə:
                        </strong>
                        <p className="text-[var(--text-secondary)] leading-relaxed">
                          {activeMetric.weaknessInsight}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action Link to Recommended Doc */}
                  {recommendedDoc && (
                    <div className="pt-2">
                      <button
                        onClick={() => onSelectDocument(recommendedDoc, 'reader')}
                        className="w-full py-2.5 px-3 rounded-lg bg-[var(--text-primary)] text-[var(--accent-contrast)] font-semibold text-xs flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>
                          {t.actionStudy}: {recommendedDoc.title.slice(0, 32)}...
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>
      </div>

      {/* Strengths & Weaknesses Detailed Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths Card */}
        <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif-academic text-lg font-bold text-[var(--text-primary)]">
                  {t.strengthsTitle}
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">{t.strengthsSubtitle}</p>
              </div>
            </div>

            <div className="space-y-3 mt-4">
              {strengths.length > 0 ? (
                strengths.map((s, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)]"
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-[var(--text-primary)]">{s.subject}</span>
                      <span className="font-mono font-bold text-emerald-500">
                        {s.masteryScore}% Qavrama · {s.formattedTime}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {s.strengthHighlight}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-[var(--text-muted)] italic py-4">
                  Daha çox kolokvium sınağı verərək güclü tərəflərinizi aşkarlayın.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Weaknesses & Gaps Card */}
        <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-500 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif-academic text-lg font-bold text-[var(--text-primary)]">
                  {t.weaknessesTitle}
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">{t.weaknessesSubtitle}</p>
              </div>
            </div>

            <div className="space-y-3 mt-4">
              {weaknesses.length > 0 ? (
                weaknesses.map((w, idx) => {
                  const targetDoc = allDocuments.find((d) => d.id === w.recommendedDocId);
                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)]"
                    >
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-semibold text-[var(--text-primary)]">{w.subject}</span>
                        <span className="font-mono text-xs px-2 py-0.5 rounded bg-rose-500/10 text-rose-500 font-bold border border-rose-500/20">
                          {w.status === 'unexplored' ? t.statusUnexplored : `${w.masteryScore}% Bal`}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-2.5">
                        {w.weaknessInsight}
                      </p>
                      {targetDoc && (
                        <button
                          onClick={() => onSelectDocument(targetDoc, 'reader')}
                          className="text-[11px] font-semibold text-indigo-500 hover:text-indigo-400 flex items-center gap-1"
                        >
                          <BookOpen className="w-3 h-3" />
                          <span>{t.actionStudy}: {targetDoc.title.slice(0, 30)}...</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  );
                })
              ) : (
                <p className="text-xs text-[var(--text-muted)] italic py-4">
                  Bütün fənlər üzrə yüksək qavrama səviyyəsi təmin edilib.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Document Learning Log Table */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
          <div>
            <h3 className="font-serif-academic text-xl font-bold text-[var(--text-primary)]">
              {t.tableTitle}
            </h3>
            <p className="font-serif text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
              {t.tableSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] font-mono">
            <Info className="w-3.5 h-3.5 text-indigo-500" />
            <span>{t.sprintNotice}</span>
          </div>
        </div>

        {/* Table List */}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)] font-mono text-[11px]">
                <th className="py-3 px-3">{t.colDoc}</th>
                <th className="py-3 px-3">{t.colSubject}</th>
                <th className="py-3 px-3">{t.colTime}</th>
                <th className="py-3 px-3">{t.colScore}</th>
                <th className="py-3 px-3 text-right">{t.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {allDocuments.map((doc) => {
                const rec = records[doc.id];
                const seconds = rec?.secondsSpent || 0;
                const bestScore = rec?.bestQuizScorePercent || 0;
                const hasScore = rec && rec.quizScores && rec.quizScores.length > 0;

                return (
                  <tr
                    key={doc.id}
                    className="hover:bg-[var(--bg-surface-muted)] transition-colors group"
                  >
                    <td className="py-3 px-3 max-w-xs">
                      <span className="font-serif-academic font-bold text-[var(--text-primary)] block truncate">
                        {doc.title}
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)] font-mono block">
                        {doc.author}
                      </span>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded bg-[var(--bg-canvas)] text-[var(--text-secondary)] font-medium border border-[var(--border-subtle)] text-[10px]">
                        {doc.subject}
                      </span>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap font-mono">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-indigo-500" />
                        <span className="font-bold text-[var(--text-primary)]">
                          {formatStudyTime(seconds, language)}
                        </span>
                      </div>
                      <span className="text-[10px] text-[var(--text-muted)]">
                        Hədəf: ~{doc.readingTime} dəq
                      </span>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap font-mono">
                      {hasScore ? (
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-bold ${
                              bestScore >= 80
                                ? 'text-emerald-500'
                                : bestScore >= 60
                                ? 'text-amber-500'
                                : 'text-rose-500'
                            }`}
                          >
                            {bestScore}%
                          </span>
                          <span className="text-[10px] text-[var(--text-muted)]">
                            ({rec.quizScores.length} cəhd)
                          </span>
                        </div>
                      ) : (
                        <span className="text-[var(--text-muted)] italic text-[11px]">
                          {t.notTestedYet}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleSimulateSprint(doc.id, doc.title, doc.subject)}
                          title={t.simulateSprint}
                          className="p-1.5 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-indigo-500 hover:border-indigo-500/40 transition-colors"
                        >
                          <Zap className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onSelectDocument(doc, 'reader')}
                          className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-surface-muted)] hover:bg-[var(--text-primary)] hover:text-[var(--accent-contrast)] border border-[var(--border-subtle)] font-medium text-xs transition-colors flex items-center gap-1"
                        >
                          <BookOpen className="w-3 h-3" />
                          <span>Oxu</span>
                        </button>
                        <button
                          onClick={() => onSelectDocument(doc, 'mastery')}
                          className="px-2.5 py-1.5 rounded-lg bg-[var(--text-primary)] text-[var(--accent-contrast)] font-medium text-xs hover:opacity-90 transition-opacity flex items-center gap-1"
                        >
                          <Target className="w-3 h-3" />
                          <span>Sınaq</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
