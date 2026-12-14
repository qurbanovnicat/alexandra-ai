import React, { useState } from 'react';
import {
  Sparkles,
  X,
  Send,
  ExternalLink,
  BookOpen,
  Trash2,
  Copy,
  Check,
  Lightbulb,
  Maximize2,
  Minimize2,
  Layers,
  ArrowRight,
  BrainCircuit,
  MessageSquare,
} from 'lucide-react';
import { SynthesisCard, AcademicDocument } from '../types/academic';

interface SynthesisSplitPaneProps {
  isOpen: boolean;
  onClose: () => void;
  cards: SynthesisCard[];
  onRemoveCard: (id: string) => void;
  onUpdateCardCommentary: (id: string, commentary: string) => void;
  onNavigateToFullSynthesis: () => void;
  onOpenSourceDocument?: (docId: string) => void;
  currentDocument: AcademicDocument;
  language: 'az' | 'en' | 'tr' | 'ru';
}

export const SynthesisSplitPane: React.FC<SynthesisSplitPaneProps> = ({
  isOpen,
  onClose,
  cards,
  onRemoveCard,
  onUpdateCardCommentary,
  onNavigateToFullSynthesis,
  onOpenSourceDocument,
  currentDocument,
  language,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeDraftIdea, setActiveDraftIdea] = useState('');
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const t = {
    az: {
      title: 'Sintez Masası & İki Pəncərə',
      subtitle: 'Mütaliədən toplanan ideyalar və çarpaz əlaqələr',
      emptyTitle: 'Hələlik sintez kartı yoxdur',
      emptySub: 'Mətndə istənilən fikri seçib "Sintezə Göndər" düyməsinə klikləyin. O dərhal bura kart kimi düşəcək.',
      fullSynthesisBtn: 'Tam Sintez Laboratoriyasına Keç',
      sourceDocLabel: 'Mənbə Mütaliə:',
      quickReflect: 'Şəxsi sintez şərhi / əlaqə qeydi yaz...',
      generateAiLink: '✨ Kartları Bir-biri ilə Əlaqələndir (AI Sintez)',
      analyzing: 'Əlaqələr və sintez modeli qurulur...',
      copied: 'Kopyalandı',
      copySnippet: 'Kartı kopyala',
      removeCard: 'Kartı sil',
      cardCount: (cnt: number) => `${cnt} Sintez Kartı`,
      crossLinkNote: (docTitle: string) => `Bu sintez «${docTitle}» məqaləsindən ilhamlanaraq yaradılmışdır.`,
      viewOriginal: 'Məqaləyə bax',
    },
    en: {
      title: 'Synthesis Workspace (Split-View)',
      subtitle: 'Curated ideas & cross-article connections',
      emptyTitle: 'No synthesis cards added yet',
      emptySub: 'Highlight any passage in the reading text and click "Send to Synthesis" to pin it here.',
      fullSynthesisBtn: 'Open Full Synthesis View',
      sourceDocLabel: 'Source Treatise:',
      quickReflect: 'Write synthesis reflection or cross-connection...',
      generateAiLink: '✨ Synthesize & Connect Cards (AI)',
      analyzing: 'Synthesizing conceptual connections...',
      copied: 'Copied',
      copySnippet: 'Copy card',
      removeCard: 'Remove card',
      cardCount: (cnt: number) => `${cnt} Synthesis Cards`,
      crossLinkNote: (docTitle: string) => `This synthesis is derived from the treatise "${docTitle}".`,
      viewOriginal: 'View article',
    },
    tr: {
      title: 'Sentez Masası (İki Pencereli)',
      subtitle: 'Okumadan toplanan fikirler ve çapraz bağlantılar',
      emptyTitle: 'Henüz sentez kartı yok',
      emptySub: 'Metinde bir kısmı seçip "Senteze Gönder"e tıklayın. Hemen buraya kart olarak eklenecektir.',
      fullSynthesisBtn: 'Tam Sentez Görünümüne Geç',
      sourceDocLabel: 'Kaynak Makale:',
      quickReflect: 'Kişisel sentez notu veya ilişki yaz...',
      generateAiLink: '✨ Kartları İlişkilendir (AI Sentez)',
      analyzing: 'Kavramsal köprü kuruluyor...',
      copied: 'Kopyalandı',
      copySnippet: 'Kartı kopyala',
      removeCard: 'Kartı sil',
      cardCount: (cnt: number) => `${cnt} Sentez Kartı`,
      crossLinkNote: (docTitle: string) => `Bu sentez «${docTitle}» makalesinden ilham alınarak oluşturulmuştur.`,
      viewOriginal: 'Makaleyi aç',
    },
    ru: {
      title: 'Панель синтеза (Split-View)',
      subtitle: 'Собранные идеи и перекрестные связи',
      emptyTitle: 'Карточек синтеза пока нет',
      emptySub: 'Выделите фрагмент текста и нажмите «В синтез». Он сразу появится здесь.',
      fullSynthesisBtn: 'Открыть полный раздел синтеза',
      sourceDocLabel: 'Исходная статья:',
      quickReflect: 'Личный комментарий / связь с другими идеями...',
      generateAiLink: '✨ Связать карточки (AI Синтез)',
      analyzing: 'Построение междисциплинарных связей...',
      copied: 'Скопировано',
      copySnippet: 'Копировать',
      removeCard: 'Удалить',
      cardCount: (cnt: number) => `${cnt} карт синтеза`,
      crossLinkNote: (docTitle: string) => `Этот синтез создан на основе статьи «${docTitle}».`,
      viewOriginal: 'К статье',
    },
  }[language];

  if (!isOpen) return null;

  const handleCopy = (card: SynthesisCard) => {
    const text = `"${card.snippet}"\n— Mənbə: ${card.sourceDocTitle}${card.commentary ? `\nQeyd: ${card.commentary}` : ''}`;
    navigator.clipboard.writeText(text);
    setCopiedId(card.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSynthesizeTogether = async () => {
    if (cards.length === 0) return;
    setIsAnalyzing(true);
    setAiInsight(null);

    try {
      const snippets = cards.map((c, i) => `${i + 1}. [${c.sourceDocTitle}]: "${c.snippet}"`).join('\n\n');
      const res = await fetch('/api/explain-passage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passage: `Aşağıdakı fərqli elmi parçaları sintez et, onların kəsişmə nöqtələrini və yeni ümumi ideyanı çıxar:\n\n${snippets}`,
          contextTitle: currentDocument.title,
          mode: 'intuitive',
          language,
        }),
      });

      if (!res.ok) throw new Error('Failed to synthesize');
      const data = await res.json();
      setAiInsight(data.explanation || 'Sintez tamamlandı.');
    } catch (e) {
      console.error(e);
      setAiInsight('Sintez zamanı xəta baş verdi. Zəhmət olmasa internet bağlantınızı yoxlayın.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <aside
      className={`fixed top-16 right-0 bottom-0 z-40 bg-[var(--bg-surface)] border-l border-[var(--border-subtle)] shadow-2xl flex flex-col transition-all duration-300 ${
        isExpanded ? 'w-full md:w-[650px] lg:w-[720px]' : 'w-full sm:w-[420px] md:w-[460px]'
      }`}
    >
      {/* Top Header */}
      <div className="p-4 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 backdrop-blur-md flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-serif-academic font-bold text-sm text-[var(--text-primary)]">
                {t.title}
              </h3>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                {t.cardCount(cards.length)}
              </span>
            </div>
            <p className="text-[11px] text-[var(--text-muted)] line-clamp-1">
              {t.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors"
            title={isExpanded ? 'Daralt' : 'Genişləndir'}
          >
            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors"
            title="Bağla"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cross-Link Banner referencing the currently read article */}
      <div className="px-4 py-2.5 bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-transparent border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-[var(--text-secondary)] truncate">
          <BookOpen className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
          <span className="truncate italic">
            {t.crossLinkNote(currentDocument.title)}
          </span>
        </div>
        <button
          onClick={onNavigateToFullSynthesis}
          className="shrink-0 flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          <span>{t.fullSynthesisBtn}</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Cards Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
        {cards.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[var(--text-muted)] space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif-academic font-bold text-sm text-[var(--text-primary)]">
                {t.emptyTitle}
              </h4>
              <p className="text-xs text-[var(--text-muted)] mt-1 max-w-xs leading-relaxed">
                {t.emptySub}
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Quick Action: Synthesize All Cards */}
            {cards.length >= 2 && (
              <button
                onClick={handleSynthesizeTogether}
                disabled={isAnalyzing}
                className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    <span>{t.analyzing}</span>
                  </>
                ) : (
                  <>
                    <BrainCircuit className="w-3.5 h-3.5" />
                    <span>{t.generateAiLink}</span>
                  </>
                )}
              </button>
            )}

            {/* AI Synthesized Bridge Output */}
            {aiInsight && (
              <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-xs text-[var(--text-primary)] space-y-2">
                <div className="flex items-center justify-between font-bold text-indigo-600 dark:text-indigo-400">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    AI Sintez & Çarpaz Əlaqə
                  </span>
                  <button
                    onClick={() => setAiInsight(null)}
                    className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="leading-relaxed font-serif whitespace-pre-line text-xs">
                  {aiInsight}
                </p>
              </div>
            )}

            {/* Card List */}
            {cards.map((card, idx) => (
              <div
                key={card.id}
                className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-indigo-500/40 transition-all shadow-sm space-y-2.5 group"
              >
                {/* Source Badge with Cross-Link */}
                <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] gap-2">
                  <div className="flex items-center gap-1.5 truncate">
                    <span className="w-4 h-4 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <button
                      onClick={() => onOpenSourceDocument && onOpenSourceDocument(card.sourceDocId)}
                      className="truncate font-semibold text-[var(--text-primary)] hover:underline flex items-center gap-1 text-left"
                      title={card.sourceDocTitle}
                    >
                      <span className="truncate">{card.sourceDocTitle}</span>
                      <ExternalLink className="w-2.5 h-2.5 shrink-0 opacity-60" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1 shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleCopy(card)}
                      className="p-1 rounded text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      title={t.copySnippet}
                    >
                      {copiedId === card.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => onRemoveCard(card.id)}
                      className="p-1 rounded text-[var(--text-muted)] hover:text-red-500 transition-colors"
                      title={t.removeCard}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Snippet Block */}
                <div className="p-2.5 rounded-lg bg-[var(--bg-surface-muted)] border-l-2 border-indigo-500 font-serif text-xs leading-relaxed text-[var(--text-primary)] italic">
                  "{card.snippet}"
                </div>

                {/* Personal Reflection / Commentary */}
                <div>
                  <textarea
                    value={card.commentary || ''}
                    onChange={(e) => onUpdateCardCommentary(card.id, e.target.value)}
                    placeholder={t.quickReflect}
                    rows={2}
                    className="w-full p-2 bg-[var(--bg-canvas)] border border-[var(--border-subtle)] rounded-lg text-xs text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none font-sans"
                  />
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Footer Controls */}
      <div className="p-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <button
          onClick={onNavigateToFullSynthesis}
          className="w-full py-2.5 px-3 rounded-xl bg-[var(--text-primary)] hover:opacity-90 text-[var(--accent-contrast)] text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-sm"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{t.fullSynthesisBtn}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
