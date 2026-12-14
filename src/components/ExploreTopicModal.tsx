import React, { useState } from 'react';
import { Compass, X, ArrowRight, Check } from 'lucide-react';
import { AcademicDocument, AcademicSubject, AcademicDifficulty } from '../types/academic';

interface ExploreTopicModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTopicSynthesized: (doc: AcademicDocument) => void;
  language: 'az' | 'en' | 'tr' | 'ru';
}

const SAMPLE_PROMPTS = [
  'Kvant dolanıqlığı və Bell bərabərsizliyi',
  'Markov qərar qəbul etmə proseslərində Bellman tənliyi',
  'CRISPR Prime Editing və gen modifikasiyası',
  'Riman hipotezi və analitik ədədlər nəzəriyyəsi',
  'Keynsian likvidlik tələsi və pul siyasəti',
  'Neyron şəbəkələrində Transformer və Diqqət mexanizmi',
];

export const ExploreTopicModal: React.FC<ExploreTopicModalProps> = ({
  isOpen,
  onClose,
  onTopicSynthesized,
  language,
}) => {
  const [topicQuery, setTopicQuery] = useState('');
  const [subjectField, setSubjectField] = useState<AcademicSubject>('Quantum & Physics');
  const [difficulty, setDifficulty] = useState<AcademicDifficulty>('Undergraduate');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const t = {
    az: {
      title: 'Yeni Elmi Tədqiqat Mövzusu Əlavə Et',
      subtitle: 'İstənilən universitet fənni və ya seminar mövzusu üzrə akademik tədqiqat modulunu arxivi daxil edin.',
      inputLabel: 'Tədqiqat Mövzusu və ya Açar Teorem',
      fieldLabel: 'Elmi Sahə / Fakültə',
      levelLabel: 'Hədəf Akademik Dərəcə',
      popularTitle: 'Tələbələrin tez-tez araşdırdığı nümunəvi mövzular:',
      cancelBtn: 'Ləğv Et',
      submitBtn: 'Mövzunu Arxive Daxil Et',
      loadingBtn: 'Elmi Modul Tərtib Edilir...',
      placeholder: 'Məs: "Şredinger tənliyi", "Neş tarazlığı", "Qara dəliklərin termodinamikası"...',
    },
    en: {
      title: 'Synthesize Academic Research Module',
      subtitle: 'Generate a verified syllabus reading module for any university discipline or seminar topic.',
      inputLabel: 'Research Topic or Theorem',
      fieldLabel: 'Academic Discipline',
      levelLabel: 'Target Academic Level',
      popularTitle: 'Frequently explored research topics:',
      cancelBtn: 'Cancel',
      submitBtn: 'Synthesize & Catalog Treatise',
      loadingBtn: 'Compiling Scholarly Module...',
      placeholder: 'e.g. "Schrödinger Equation", "Nash Equilibrium", "Black Hole Thermodynamics"...',
    },
    tr: {
      title: 'Yeni Bilimsel Araştırma Konusu Ekle',
      subtitle: 'Herhangi bir üniversite konusu veya seminer için kapsamlı akademik inceleme oluşturun.',
      inputLabel: 'Araştırma Konusu / Teorem',
      fieldLabel: 'Akademik Alan',
      levelLabel: 'Hedef Düzey',
      popularTitle: 'Örnek araştırma konuları:',
      cancelBtn: 'İptal',
      submitBtn: 'Konuyu Arşive Ekle',
      loadingBtn: 'Modül Hazırlanıyor...',
      placeholder: 'Örn: "Schrödinger Denklemi", "Nash Dengesi"...',
    },
    ru: {
      title: 'Исследовать новую научную тему',
      subtitle: 'Сформируйте академический модуль для любой дисциплины или спецкурса.',
      inputLabel: 'Тема исследования или теорема',
      fieldLabel: 'Научная дисциплина',
      levelLabel: 'Академический уровень',
      popularTitle: 'Популярные темы для исследования:',
      cancelBtn: 'Отмена',
      submitBtn: 'Сформировать и добавить в фонд',
      loadingBtn: 'Формирование монографии...',
      placeholder: 'Например: "Уравнение Шрёдингера", "Равновесие Нэша"...',
    },
  }[language];

  const handleSynthesize = async (queryToUse = topicQuery) => {
    const query = queryToUse.trim();
    if (!query) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/explore-topic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          subjectField,
          targetLevel: difficulty,
          language,
        }),
      });

      if (!res.ok) throw new Error('Failed to synthesize academic treatise');
      const data = await res.json();

      const fullText = (data.sections || [])
        .map((s: { heading: string; content: string }) => `${s.heading}\n\n${s.content}`)
        .join('\n\n');

      const newDoc: AcademicDocument = {
        id: `synth-${Date.now()}`,
        title: data.title || query,
        subtitle: `${query} üzrə akademik tədqiqat risaləsi`,
        subject: subjectField,
        difficulty: (data.difficulty as AcademicDifficulty) || difficulty,
        readingTime: data.readingTimeMinutes || 10,
        author: data.authorOrSource || 'Alexandria Elmi Şurası',
        institutionOrSource: 'Alexandria Elmi Korpusu',
        year: '2026',
        accentColor: 'border-stone-400',
        iconName: 'Compass',
        abstract: data.abstract || `${query} mövzusunun hərtərəfli elmi təhlili.`,
        fullText: fullText || `Full analysis of ${query}.`,
        tableOfContents: (data.sections || []).map((s: { heading: string }, idx: number) => ({
          id: `sec-${idx}`,
          title: s.heading,
        })),
        isCustom: true,
      };

      onTopicSynthesized(newDoc);
      onClose();
    } catch {
      setError('Mövzu tərtib edilərkən xəta baş verdi. Zəhmət olmasa yenidən yoxlayın.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in text-[var(--text-primary)]">
      <div className="w-full max-w-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 shadow-2xl relative text-[var(--text-primary)]">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] flex items-center justify-center text-[var(--text-primary)] shadow-sm">
              <Compass className="w-5 h-5" />
            </div>
            <div>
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

        {/* Inputs */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
              {t.inputLabel}
            </label>
            <input
              type="text"
              value={topicQuery}
              onChange={(e) => setTopicQuery(e.target.value)}
              placeholder={t.placeholder}
              className="w-full px-4 py-2.5 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                {t.fieldLabel}
              </label>
              <select
                value={subjectField}
                onChange={(e) => setSubjectField(e.target.value as AcademicSubject)}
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
                <option value="Introductory" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Giriş / Introductory</option>
                <option value="Undergraduate" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Bakalavr / Undergraduate</option>
                <option value="Graduate" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Magistratura / Graduate</option>
                <option value="Advanced Research" className="bg-[var(--bg-surface)] text-[var(--text-primary)]">Elmi Tədqiqat / Research</option>
              </select>
            </div>
          </div>

          {/* Quick Inspiration */}
          <div>
            <label className="block text-xs text-[var(--text-muted)] font-medium mb-1.5">
              {t.popularTitle}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {SAMPLE_PROMPTS.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setTopicQuery(p);
                    handleSynthesize(p);
                  }}
                  className="px-2.5 py-1 rounded text-xs bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-rose-500">
              {error}
            </div>
          )}
        </div>

        {/* Modal Actions */}
        <div className="mt-8 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors"
          >
            {t.cancelBtn}
          </button>

          <button
            onClick={() => handleSynthesize()}
            disabled={loading || !topicQuery.trim()}
            className="px-5 py-2 rounded-lg bg-[var(--text-primary)] hover:opacity-90 disabled:opacity-40 text-[var(--accent-contrast)] font-semibold text-xs flex items-center gap-2 shadow-sm transition-all"
          >
            {loading ? (
              <>
                <span className="w-3.5 h-3.5 rounded-full border-2 border-[var(--border-subtle)] border-t-[var(--accent-contrast)] animate-spin" />
                <span>{t.loadingBtn}</span>
              </>
            ) : (
              <span>{t.submitBtn}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
