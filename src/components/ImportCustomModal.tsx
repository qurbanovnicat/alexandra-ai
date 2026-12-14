import React, { useState, useEffect } from 'react';
import { FileText, X, BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import { AcademicDocument, AcademicSubject, AcademicDifficulty } from '../types/academic';
import { StudentProfile } from '../lib/firebase';

interface ImportCustomModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDocumentImported: (doc: AcademicDocument) => void;
  language: 'az' | 'en' | 'tr' | 'ru';
  currentUser?: StudentProfile | null;
}

export const ImportCustomModal: React.FC<ImportCustomModalProps> = ({
  isOpen,
  onClose,
  onDocumentImported,
  language,
  currentUser,
}) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [subject, setSubject] = useState<AcademicSubject>('Quantum & Physics');
  const [difficulty, setDifficulty] = useState<AcademicDifficulty>('Undergraduate');
  const [text, setText] = useState('');
  const [courseName, setCourseName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (currentUser?.displayName) {
      setAuthor(currentUser.displayName);
    }
  }, [currentUser]);

  if (!isOpen) return null;

  const t = {
    az: {
      facultyBadge: 'Müəllim Heyəti tərəfindən Təsdiq Edilmiş Daxiletmə',
      title: 'Kafedra Mühazirəsi və ya Elmi Məqalə Daxil Et',
      subtitle: 'Universitet mühazirə konspektlərini, tədris proqramını və ya elmi risaləni akademik fonda əlavə edin.',
      docTitleLabel: 'Risalənin və ya Sənədin Başlığı',
      courseLabel: 'Fənn / Kurs Adı (İstəyə bağlı)',
      authorLabel: 'Müəllif / Kafedra Müəllimi',
      disciplineLabel: 'Fənn Sahəsi',
      levelLabel: 'Akademik Səviyyə',
      textLabel: 'Tam Mətn Məzmunu (Mühazirə, Tezis və ya Məqalə)',
      placeholderTitle: 'Məs: "Termodinamikada Maksvell Münasibətləri", "Neyroiqtisadiyyat Mühazirəsi"...',
      placeholderCourse: 'Məs: "Ali Riyaziyyat II", "Kvant Mexanikası I"',
      placeholderAuthor: 'Məs: "Prof. Dr. Hüseyn Hacıyev"',
      placeholderText: 'Məqalə mətnini, elmi tezisləri, riyazi düsturları və ya mühazirə qeydlərini bura daxil edin...',
      cancelBtn: 'Ləğv Et',
      submitBtn: 'Fonda Daxil Et & Analizə Başla',
    },
    en: {
      facultyBadge: 'Faculty Vetted Paper Ingestion',
      title: 'Import Academic Treatise or Lecture Notes',
      subtitle: 'Publish university lecture materials, coursework, or research papers directly to the scholarly stacks.',
      docTitleLabel: 'Treatise or Document Title',
      courseLabel: 'Course / Module Name (Optional)',
      authorLabel: 'Author / Lecturer',
      disciplineLabel: 'Discipline',
      levelLabel: 'Academic Level',
      textLabel: 'Full Academic Text Content',
      placeholderTitle: 'e.g. "Thermodynamic Maxwell Relations", "Econometrics Coursework"...',
      placeholderCourse: 'e.g. "Advanced Calculus II", "Quantum Mechanics"',
      placeholderAuthor: 'e.g. "Prof. Dr. Alan Miller"',
      placeholderText: 'Paste paper text, lecture transcript, derivations or formulas here...',
      cancelBtn: 'Cancel',
      submitBtn: 'Add to Library Stacks',
    },
    tr: {
      facultyBadge: 'Öğretim Üyesi Onaylı Materyal',
      title: 'Kürsü Dersi veya Bilimsel Makale Ekle',
      subtitle: 'Ders notlarınızı, müfredatınızı veya araştırma makalelerinizi kütüphaneye dahil edin.',
      docTitleLabel: 'Belge / Eser Başlığı',
      courseLabel: 'Ders Adı (İsteğe bağlı)',
      authorLabel: 'Yazar / Öğretim Üyesi',
      disciplineLabel: 'Disiplin',
      levelLabel: 'Akademik Seviye',
      textLabel: 'Metin İçeriği',
      placeholderTitle: 'Örn: "Termodinamik Maxwell Bağıntıları"...',
      placeholderCourse: 'Örn: "İleri Matematik II"',
      placeholderAuthor: 'Örn: "Prof. Dr. Ahmet Yılmaz"',
      placeholderText: 'Metni, formülleri veya ders özetini buraya yapıştırın...',
      cancelBtn: 'İptal',
      submitBtn: 'Kütüphaneye Ekle',
    },
    ru: {
      facultyBadge: 'Материал верифицирован кафедрой',
      title: 'Загрузить лекционный курс или научную статью',
      subtitle: 'Публикация университетских лекций, научных статей и методических пособий.',
      docTitleLabel: 'Название статьи или конспекта',
      courseLabel: 'Название курса (Необязательно)',
      authorLabel: 'Автор / Преподаватель',
      disciplineLabel: 'Дисциплина',
      levelLabel: 'Уровень',
      textLabel: 'Полный текст документа',
      placeholderTitle: 'Например: "Уравнения Максвелла в термодинамике"...',
      placeholderCourse: 'Например: "Высшая математика II"',
      placeholderAuthor: 'Например: "Проф. Смирнов А.В."',
      placeholderText: 'Вставьте текст статьи, формулы или конспект лекции...',
      cancelBtn: 'Отмена',
      submitBtn: 'Добавить в каталог',
    },
  }[language];

  const handleImport = async () => {
    if (!text.trim() || !title.trim()) return;
    setIsProcessing(true);

    try {
      const wordCount = text.trim().split(/\s+/).length;
      const readingTime = Math.max(3, Math.round(wordCount / 180));

      const newDoc: AcademicDocument = {
        id: `custom-${Date.now()}`,
        title: title.trim(),
        subtitle: courseName.trim() ? `${courseName.trim()} (${wordCount} söz)` : `Təsdiqlənmiş Tədris Risaləsi (${wordCount} söz)`,
        subject,
        difficulty,
        readingTime,
        author: author.trim() || currentUser?.displayName || 'Kafedra Müəllimi',
        institutionOrSource: currentUser?.faculty || 'Alexandria Elmi Kitabxana Arxivi',
        courseName: courseName.trim() || undefined,
        year: new Date().getFullYear().toString(),
        accentColor: 'border-amber-500',
        iconName: 'GraduationCap',
        abstract: text.slice(0, 240) + (text.length > 240 ? '...' : ''),
        fullText: text.trim(),
        isCustom: true,
      };

      onDocumentImported(newDoc);
      onClose();
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in text-[var(--text-primary)]">
      <div className="w-full max-w-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 shadow-2xl relative text-[var(--text-primary)] max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-sm">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 mb-1">
                <Sparkles className="w-3 h-3" />
                <span>{t.facultyBadge}</span>
              </div>
              <h3 className="font-serif-academic text-xl font-bold text-[var(--text-primary)]">
                {t.title}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] font-serif">
                {t.subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                {t.docTitleLabel}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.placeholderTitle}
                className="w-full px-3.5 py-2 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                {t.courseLabel}
              </label>
              <input
                type="text"
                value={courseName}
                onChange={(e) => setCourseName(e.target.value)}
                placeholder={t.placeholderCourse}
                className="w-full px-3.5 py-2 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                {t.authorLabel}
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder={t.placeholderAuthor}
                className="w-full px-3 py-2 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                {t.disciplineLabel}
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value as AcademicSubject)}
                className="w-full px-3 py-2 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg text-xs text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)]"
              >
                <option value="Quantum & Physics" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Kvant & Nəzəri Fizika</option>
                <option value="Pure & Applied Mathematics" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Xalis & Tətbiqi Riyaziyyat</option>
                <option value="AI & Computer Science" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Kompüter Elmləri & Alqoritmlər</option>
                <option value="Biomedical & Genetics" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Biomedikal & Genetika</option>
                <option value="Economics & Game Theory" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">İqtisadiyyat & Oyunlar Nəzəriyyəsi</option>
                <option value="Philosophy & Logic" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Fəlsəfə & Formal Məntiq</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                {t.levelLabel}
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as AcademicDifficulty)}
                className="w-full px-3 py-2 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg text-xs text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)]"
              >
                <option value="Introductory" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Giriş</option>
                <option value="Undergraduate" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Bakalavr</option>
                <option value="Graduate" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Magistratura</option>
                <option value="Advanced Research" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Elmi Tədqiqat</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
              {t.textLabel}
            </label>
            <textarea
              rows={8}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t.placeholderText}
              className="w-full p-4 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg text-xs sm:text-sm font-serif text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)] leading-relaxed"
            />
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors"
          >
            {t.cancelBtn}
          </button>

          <button
            onClick={handleImport}
            disabled={isProcessing || !text.trim() || !title.trim()}
            className="px-5 py-2.5 rounded-lg bg-[var(--text-primary)] hover:opacity-90 disabled:opacity-40 text-[var(--accent-contrast)] font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            <BookOpen className="w-4 h-4" />
            <span>{t.submitBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
