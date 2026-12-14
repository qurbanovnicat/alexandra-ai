import React, { useState } from 'react';
import {
  Search,
  BookOpen,
  FileText,
  GraduationCap,
  BrainCircuit,
  Bookmark,
  Layers,
  ArrowRight,
  PlusCircle,
  Clock,
  Check,
  Sparkles,
  ChevronDown,
  Building2,
  Compass,
} from 'lucide-react';
import { AcademicDocument, AcademicSubject } from '../types/academic';
import { StudentProfile } from '../lib/firebase';
import { getUniversityById } from '../data/universities';

interface LibraryCatalogViewProps {
  documents: AcademicDocument[];
  onSelectDocument: (doc: AcademicDocument, destinationTab?: 'reader' | 'summary' | 'tutor' | 'mastery') => void;
  currentDocumentId: string;
  onOpenExplore: () => void;
  onOpenImport: () => void;
  language: 'az' | 'en' | 'tr' | 'ru';
  currentUser: StudentProfile | null;
  onToggleBookmark: (docId: string) => void;
}

const SUBJECT_LIST: AcademicSubject[] = [
  'All Disciplines',
  'Pure & Applied Mathematics',
  'AI & Computer Science',
  'Quantum & Physics',
  'Biomedical & Genetics',
  'Economics & Game Theory',
  'Philosophy & Logic',
  'Technical English & Languages',
];

export const LibraryCatalogView: React.FC<LibraryCatalogViewProps> = ({
  documents,
  onSelectDocument,
  currentDocumentId,
  onOpenExplore,
  onOpenImport,
  language,
  currentUser,
  onToggleBookmark,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<AcademicSubject>('All Disciplines');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');

  const currentUni = getUniversityById(currentUser?.universityId || 'beu');

  const t = {
    az: {
      heroBadge: '✦ Rəqəmsal Elmi Arxiv & Universitet Fondu',
      heroHeading: 'Klassik və Müasir Elmi Risalələr',
      heroParagraph:
        'Tələbələr və tədqiqatçılar üçün rəqəmsal mütaliə korpusu. Peer-reviewed məqalələri oxuyun, icraçı elmi sintezləri araşdırın və kafedra seminarlarında nəzəri məsələləri dərindən təhlil edin.',
      exploreCta: 'Yeni Tədqiqat Mövzusu Əlavə Et',
      exploreSub: 'Syllabus və ya dərslik modulunu açın',
      searchPlaceholder: 'Mövzu, teorem, müəllif və ya termin axtarın (məs: Şredinger, Matrislər, Alqoritmlər)...',
      allSubjects: 'Bütün Fənlər',
      difficultyAll: 'Bütün Səviyyələr',
      levelIntroductory: 'Təməl (Giriş)',
      levelUndergraduate: 'Bakalavr',
      levelGraduate: 'Magistr',
      levelAdvancedResearch: 'Dərin Tədqiqat',
      allCourses: 'Bütün Kurslar',
      courseYearPrefix: 'Kurs',
      catalogTitle: 'Kataloq Fondu',
      bookmarkAdd: 'Əsəri yaddaşa əlavə et',
      bookmarkRemove: 'Əsəri yaddaşdan sil',
      catalogCount: 'qeydiyyatda olan risalə',
      readAction: 'Oxu',
      summaryAction: 'Sintez',
      tutorAction: 'Seminar',
      quizAction: 'Kolokvium',
      noResultsTitle: 'Axtarışa uyğun risalə tapılmadı',
      noResultsText: 'Alexandria Elmi Mərkəzi vasitəsilə bu mövzu üzrə dərhal yeni akademik modul sintez edə bilərsiniz.',
      synthesizeBtn: 'Mövzunu Sintez Et',
      minRead: 'dəq mütaliə',
    },
    en: {
      heroBadge: '✦ Digital Scholarly Archive & University Corpus',
      heroHeading: 'Curated Treatises & Monographs',
      heroParagraph:
        'A dedicated digital reading hall for university scholars and students. Examine peer-reviewed research, study structured executive syntheses, and engage with faculty seminars.',
      exploreCta: 'Synthesize Research Topic',
      exploreSub: 'Generate a verified syllabus module',
      searchPlaceholder: 'Search topic, theorem, author, or keyword (e.g., Schrödinger, Matrices, Algorithms)...',
      allSubjects: 'All Disciplines',
      difficultyAll: 'All Levels',
      levelIntroductory: 'Foundational (Introductory)',
      levelUndergraduate: 'Undergraduate',
      levelGraduate: 'Graduate',
      levelAdvancedResearch: 'Advanced Research',
      allCourses: 'All Academic Years',
      courseYearPrefix: 'Year',
      catalogTitle: 'Catalog Archive',
      bookmarkAdd: 'Bookmark treatise',
      bookmarkRemove: 'Remove bookmark',
      catalogCount: 'treatises cataloged',
      readAction: 'Read',
      summaryAction: 'Synthesis',
      tutorAction: 'Seminar',
      quizAction: 'Colloquium',
      noResultsTitle: 'No treatises found matching your query',
      noResultsText: 'You can immediately synthesize a complete university-grade module on this topic.',
      synthesizeBtn: 'Synthesize Topic Now',
      minRead: 'min read',
    },
    tr: {
      heroBadge: '✦ Dijital Bilimsel Arşiv & Külliyat',
      heroHeading: 'Klasik ve Çağdaş Bilimsel Risaleler',
      heroParagraph:
        'Üniversite öğrencileri ve araştırmacılar için tasarlanmış dijital okuma salonu. Hakemli makaleleri okuyun, akademik sentezleri inceleyin ve kürsü seminerlerinde tartışın.',
      exploreCta: 'Yeni Araştırma Konusu Ekle',
      exploreSub: 'Müfredat veya ders modülü oluşturun',
      searchPlaceholder: 'Konu, teorem, yazar veya terim arayın (örn: Schrödinger, Matrisler)...',
      allSubjects: 'Tüm Alanlar',
      difficultyAll: 'Tüm Düzeyler',
      levelIntroductory: 'Temel (Giriş)',
      levelUndergraduate: 'Lisans',
      levelGraduate: 'Yüksek Lisans',
      levelAdvancedResearch: 'İleri Araştırma',
      allCourses: 'Tüm Sınıflar',
      courseYearPrefix: 'Sınıf',
      catalogTitle: 'Katalog Arşivi',
      bookmarkAdd: 'Yer işaretlerine ekle',
      bookmarkRemove: 'Yer işaretlerinden kaldır',
      catalogCount: 'kayıtlı risale',
      readAction: 'Oku',
      summaryAction: 'Sentez',
      tutorAction: 'Seminer',
      quizAction: 'Kolokyum',
      noResultsTitle: 'Eser bulunamadı',
      noResultsText: 'Alexandria Bilim Merkezi ile bu konuda anında yeni akademik modül hazırlayabilirsiniz.',
      synthesizeBtn: 'Konuyu Hazırla',
      minRead: 'dk okuma',
    },
    ru: {
      heroBadge: '✦ Академический фонд и исследовательский корпус',
      heroHeading: 'Фундаментальные научные трактаты',
      heroParagraph:
        'Читальный зал для студентов и исследователей. Читайте рецензируемые монографии, изучайте структурированные академические синтезы и разбирайте теории на семинарах.',
      exploreCta: 'Исследовать новую тему',
      exploreSub: 'Сформировать учебный модуль',
      searchPlaceholder: 'Поиск по теме, автору, теореме (напр: Шрёдингер, Матрицы, Внимание)...',
      allSubjects: 'Все дисциплины',
      difficultyAll: 'Все уровни',
      levelIntroductory: 'Базовый (Вводный)',
      levelUndergraduate: 'Бакалавриат',
      levelGraduate: 'Магистратура',
      levelAdvancedResearch: 'Научные исследования',
      allCourses: 'Все курсы',
      courseYearPrefix: 'Курс',
      catalogTitle: 'Каталожный фонд',
      bookmarkAdd: 'Добавить в закладки',
      bookmarkRemove: 'Удалить из закладок',
      catalogCount: 'трактатов в каталоге',
      readAction: 'Читать',
      summaryAction: 'Синтез',
      tutorAction: 'Семинар',
      quizAction: 'Коллоквиум',
      noResultsTitle: 'Ничего не найдено',
      noResultsText: 'Вы можете синтезировать новый академический модуль по этой теме.',
      synthesizeBtn: 'Синтезировать тему',
      minRead: 'мин чтения',
    },
  }[language];

  // Subject label translation mapper for all supported languages
  const getSubjectLabel = (subj: AcademicSubject) => {
    if (subj === 'All Disciplines') return t.allSubjects;
    const subjectMap: Record<'az' | 'en' | 'tr' | 'ru', Record<string, string>> = {
      az: {
        'Pure & Applied Mathematics': 'Xalis & Tətbiqi Riyaziyyat',
        'AI & Computer Science': 'Süni İntellekt & Kompüter Elmləri',
        'Quantum & Physics': 'Kvant & Nəzəri Fizika',
        'Biomedical & Genetics': 'Biomedikal & Genetika',
        'Economics & Game Theory': 'İqtisadiyyat & Oyunlar Nəzəriyyəsi',
        'Philosophy & Logic': 'Fəlsəfə & Formal Məntiq',
        'Technical English & Languages': 'Texniki İngilis Dili & Dillər',
      },
      en: {
        'Pure & Applied Mathematics': 'Pure & Applied Mathematics',
        'AI & Computer Science': 'AI & Computer Science',
        'Quantum & Physics': 'Quantum & Theoretical Physics',
        'Biomedical & Genetics': 'Biomedical & Genetics',
        'Economics & Game Theory': 'Economics & Game Theory',
        'Philosophy & Logic': 'Philosophy & Formal Logic',
        'Technical English & Languages': 'Technical English & Languages',
      },
      tr: {
        'Pure & Applied Mathematics': 'Saf ve Uygulamalı Matematik',
        'AI & Computer Science': 'Yapay Zeka ve Bilgisayar Bilimleri',
        'Quantum & Physics': 'Kuantum ve Teorik Fizik',
        'Biomedical & Genetics': 'Biyotıp ve Genetik',
        'Economics & Game Theory': 'Ekonomi ve Oyun Teorisi',
        'Philosophy & Logic': 'Felsefe ve Mantık',
        'Technical English & Languages': 'Teknik İngilizce ve Diller',
      },
      ru: {
        'Pure & Applied Mathematics': 'Чистая и прикладная математика',
        'AI & Computer Science': 'ИИ и компьютерные науки',
        'Quantum & Physics': 'Квантовая и теоретическая физика',
        'Biomedical & Genetics': 'Биомедицина и генетика',
        'Economics & Game Theory': 'Экономика и теория игр',
        'Philosophy & Logic': 'Философия и логика',
        'Technical English & Languages': 'Технический английский и языки',
      },
    };
    return subjectMap[language]?.[subj] || subj;
  };

  const [selectedCourseYear, setSelectedCourseYear] = useState<string>('All');

  const COURSE_YEARS = ['All', '1-ci Kurs', '2-ci Kurs', '3-cü Kurs', '4-cü Kurs'];

  const getCourseYearLabel = (yr: string) => {
    if (yr === 'All') return t.allCourses;
    const num = yr.charAt(0);
    if (language === 'en') return `Year ${num}`;
    if (language === 'tr') return `${num}. Sınıf`;
    if (language === 'ru') return `${num}-й Курс`;
    return yr;
  };

  const filteredDocuments = documents.filter((doc) => {
    // Course Year filter
    if (selectedCourseYear !== 'All' && doc.courseYear !== selectedCourseYear) {
      return false;
    }
    // Subject filter
    if (selectedSubject !== 'All Disciplines' && doc.subject !== selectedSubject) {
      return false;
    }
    // Difficulty filter
    if (selectedDifficulty !== 'All' && doc.difficulty !== selectedDifficulty) {
      return false;
    }
    // Text search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const inTitle = doc.title.toLowerCase().includes(q);
      const inSubtitle = doc.subtitle?.toLowerCase().includes(q);
      const inAuthor = doc.author.toLowerCase().includes(q);
      const inCourse = doc.courseName?.toLowerCase().includes(q);
      const inAbstract = doc.abstract.toLowerCase().includes(q);
      return inTitle || inSubtitle || inAuthor || inCourse || inAbstract;
    }
    return true;
  });

  return (
    <div className="relative min-h-[calc(100vh-4rem)] pb-20">
      
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-amber-500/5 via-sky-500/3 to-transparent pointer-events-none blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 space-y-6">
        
        {/* Spotlight Search & Filter Bar */}
        <div className="p-2.5 sm:p-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm space-y-2.5">
          <div className="flex flex-col sm:flex-row items-center gap-2">
            
            {/* Search Input */}
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-10 pr-4 py-2 bg-[var(--bg-surface-muted)] border border-transparent hover:border-[var(--border-subtle)] focus:border-[var(--text-primary)] rounded-xl text-xs sm:text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Course Year Selector */}
            <div className="relative w-full sm:w-auto shrink-0">
              <select
                value={selectedCourseYear}
                onChange={(e) => setSelectedCourseYear(e.target.value)}
                className="w-full sm:w-auto appearance-none pl-3 pr-8 py-2 bg-[var(--bg-surface-muted)] border border-transparent hover:border-[var(--border-subtle)] rounded-xl text-xs font-medium text-[var(--text-primary)] focus:outline-none cursor-pointer"
              >
                {COURSE_YEARS.map((yr) => (
                  <option key={yr} value={yr}>
                    {getCourseYearLabel(yr)}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Difficulty Selector */}
            <div className="relative w-full sm:w-auto shrink-0">
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full sm:w-auto appearance-none pl-3 pr-8 py-2 bg-[var(--bg-surface-muted)] border border-transparent hover:border-[var(--border-subtle)] rounded-xl text-xs font-medium text-[var(--text-primary)] focus:outline-none cursor-pointer"
              >
                <option value="All">{t.difficultyAll}</option>
                <option value="Introductory">{t.levelIntroductory}</option>
                <option value="Undergraduate">{t.levelUndergraduate}</option>
                <option value="Graduate">{t.levelGraduate}</option>
                <option value="Advanced Research">{t.levelAdvancedResearch}</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Discipline Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-0.5 no-scrollbar text-xs font-medium">
            {SUBJECT_LIST.map((subj) => {
              const isSelected = selectedSubject === subj;
              return (
                <button
                  key={subj}
                  onClick={() => setSelectedSubject(subj)}
                  className={`px-3 py-1.5 rounded-full transition-all duration-150 shrink-0 select-none ${
                    isSelected
                      ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-semibold shadow-xs'
                      : 'bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]'
                  }`}
                >
                  {getSubjectLabel(subj)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section Header */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <h3 className="font-serif-academic text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              {t.catalogTitle}
            </h3>
            <span className="text-xs font-mono text-[var(--text-muted)]">
              ({filteredDocuments.length} {t.catalogCount})
            </span>
          </div>
        </div>

        {/* Treatise Cards Grid */}
        {filteredDocuments.length === 0 ? (
          <div className="text-center py-16 px-4 modern-card space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mx-auto">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif-academic text-lg font-bold text-[var(--text-primary)]">
                {t.noResultsTitle}
              </h4>
              <p className="text-xs text-[var(--text-muted)] max-w-md mx-auto mt-1">
                {t.noResultsText}
              </p>
            </div>
            <button
              onClick={onOpenExplore}
              className="px-4 py-2 bg-[var(--text-primary)] text-[var(--accent-contrast)] text-xs font-medium rounded-xl hover:opacity-90 transition-opacity shadow-sm"
            >
              {t.synthesizeBtn}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredDocuments.map((doc) => {
              const isBookmarked = currentUser?.bookmarks?.includes(doc.id);
              const isCurrent = doc.id === currentDocumentId;

              return (
                <div
                  key={doc.id}
                  className={`modern-card p-5 flex flex-col justify-between group relative transition-all duration-300 ${
                    isCurrent ? 'ring-1 ring-amber-500/50' : ''
                  }`}
                >
                  {/* Card Header Metadata */}
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2 flex-wrap min-w-0">
                        {/* Course & Semester Badge */}
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold font-mono px-2 py-0.5 rounded-md bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                          <span>{doc.courseYear ? getCourseYearLabel(doc.courseYear) : getCourseYearLabel('1-ci Kurs')}</span>
                          <span>·</span>
                          <span>{doc.semester || 'I Semestr'}</span>
                        </span>

                        <span className="text-[11px] text-[var(--text-muted)] truncate flex items-center gap-1 font-medium">
                          <Clock className="w-3 h-3" />
                          <span>{doc.readingTime} {t.minRead}</span>
                        </span>
                      </div>

                      {/* Bookmark Toggle Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleBookmark(doc.id);
                        }}
                        className={`p-1.5 rounded-lg transition-colors ${
                          isBookmarked
                            ? 'text-amber-500 bg-amber-500/10'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]'
                        }`}
                        title={isBookmarked ? t.bookmarkRemove : t.bookmarkAdd}
                      >
                        <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {/* Title */}
                    <h4
                      onClick={() => onSelectDocument(doc, 'reader')}
                      className="font-serif-academic text-base sm:text-lg font-bold text-[var(--text-primary)] group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors cursor-pointer leading-snug line-clamp-2"
                    >
                      {doc.localizedContent?.[language]?.title || doc.title}
                    </h4>

                    {/* Department / Author & Subtitle */}
                    <p className="text-xs text-[var(--text-muted)] mt-1.5 line-clamp-1">
                      {doc.localizedContent?.[language]?.subtitle || doc.subtitle || `${doc.author} · ${doc.institutionOrSource}`}
                    </p>

                    {/* Abstract / Snippet */}
                    <p className="text-xs text-[var(--text-secondary)] mt-2.5 line-clamp-3 leading-relaxed">
                      {doc.localizedContent?.[language]?.abstract || doc.abstract}
                    </p>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="pt-4 mt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-1.5">
                    <button
                      onClick={() => onSelectDocument(doc, 'reader')}
                      className="flex-1 flex items-center justify-center gap-1 py-1.5 px-2 bg-[var(--text-primary)] hover:opacity-90 text-[var(--accent-contrast)] text-xs font-medium rounded-lg shadow-xs transition-opacity"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{t.readAction}</span>
                    </button>

                    <button
                      onClick={() => onSelectDocument(doc, 'summary')}
                      className="p-1.5 sm:px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                      title={t.summaryAction}
                    >
                      <FileText className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onSelectDocument(doc, 'tutor')}
                      className="p-1.5 sm:px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                      title={t.tutorAction}
                    >
                      <GraduationCap className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onSelectDocument(doc, 'mastery')}
                      className="p-1.5 sm:px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)] text-xs font-medium text-amber-600 dark:text-amber-400 hover:text-amber-700 transition-colors"
                      title={t.quizAction}
                    >
                      <BrainCircuit className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
