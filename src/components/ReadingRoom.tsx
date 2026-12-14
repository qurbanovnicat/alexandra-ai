import React, { useState, useRef, useEffect } from 'react';
import {
  BookOpen,
  FileText,
  GraduationCap,
  BrainCircuit,
  Volume2,
  VolumeX,
  ListOrdered,
  Bookmark,
  ArrowLeft,
  Lightbulb,
  Calculator,
  X,
  Play,
  Pause,
  MessageSquareQuote,
  Plus,
  Trash2,
  Check,
  ArrowRight,
  Layers,
  Sparkles,
} from 'lucide-react';
import { AcademicDocument, QuestionCategoryType, QuizConfig } from '../types/academic';
import { StudentProfile } from '../lib/firebase';
import { renderBionicText } from '../lib/bionicReader';
import { SETTINGS_UPDATED_EVENT } from './SettingsModal';

interface ReadingRoomProps {
  document: AcademicDocument;
  onNavigateToSummary: () => void;
  onNavigateToTutorWithSnippet: (snippet: string) => void;
  onNavigateToMastery: (config?: QuizConfig) => void;
  onBackToCatalog: () => void;
  language: 'az' | 'en' | 'tr' | 'ru';
  onSetLanguage?: (lang: 'az' | 'en' | 'tr' | 'ru') => void;
  currentUser: StudentProfile | null;
  onToggleBookmark: (docId: string) => void;
  onSendToSynthesis?: (snippet: string) => void;
  isSynthesisOpen?: boolean;
  onToggleSynthesis?: () => void;
  synthesisCardsCount?: number;
}

export const ReadingRoom: React.FC<ReadingRoomProps> = ({
  document,
  onNavigateToSummary,
  onNavigateToTutorWithSnippet,
  onNavigateToMastery,
  onBackToCatalog,
  language,
  onSetLanguage,
  currentUser,
  onToggleBookmark,
  onSendToSynthesis,
  isSynthesisOpen = false,
  onToggleSynthesis,
  synthesisCardsCount = 0,
}) => {
  const [testCount, setTestCount] = useState<number>(5);
  const [testDifficulty, setTestDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [testCategory, setTestCategory] = useState<QuestionCategoryType>('all');

  const [fontSize, setFontSize] = useState<number>(18);
  const [fontFamily, setFontFamily] = useState<'sans' | 'serif' | 'mono'>(() => {
    try {
      return (localStorage.getItem('alexandria_font_family') as 'sans' | 'serif' | 'mono') || 'serif';
    } catch {
      return 'serif';
    }
  });
  const [bionicReading, setBionicReading] = useState<boolean>(() => {
    try {
      return localStorage.getItem('alexandria_bionic_reading') === 'true';
    } catch {
      return false;
    }
  });
  const [lineSpacing, setLineSpacing] = useState<'compact' | 'normal' | 'relaxed'>(() => {
    try {
      return (localStorage.getItem('alexandria_line_spacing') as 'compact' | 'normal' | 'relaxed') || 'normal';
    } catch {
      return 'normal';
    }
  });

  // Listen to live settings changes
  useEffect(() => {
    const handleSettingsUpdate = (e: any) => {
      if (e.detail) {
        if (e.detail.fontFamily) setFontFamily(e.detail.fontFamily);
        if (e.detail.bionicReading !== undefined) setBionicReading(e.detail.bionicReading);
        if (e.detail.lineSpacing) setLineSpacing(e.detail.lineSpacing);
      }
    };
    window.addEventListener(SETTINGS_UPDATED_EVENT, handleSettingsUpdate);
    return () => window.removeEventListener(SETTINGS_UPDATED_EVENT, handleSettingsUpdate);
  }, []);
  const [selectedText, setSelectedText] = useState<string>('');
  const [popoverPosition, setPopoverPosition] = useState<{ top: number; left: number } | null>(null);
  const [tocOpen, setTocOpen] = useState<boolean>(true);
  const [marginNotesOpen, setMarginNotesOpen] = useState<boolean>(false);

  // Marginalia / Notes state
  const [notes, setNotes] = useState<{ id: string; text: string; date: string }[]>(() => {
    try {
      const saved = localStorage.getItem(`alexandria_notes_${document.id}`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [newNoteText, setNewNoteText] = useState('');

  // Audio Lecture state
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [audioLoading, setAudioLoading] = useState<boolean>(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);

  // Inline Quick Scholarly Commentary Drawer
  const [explainingSnippet, setExplainingSnippet] = useState<string | null>(null);
  const [explanationMode, setExplanationMode] = useState<'intuitive' | 'math-breakdown' | 'general'>('general');
  const [explanationResult, setExplanationResult] = useState<string | null>(null);
  const [isExplainingLoading, setIsExplainingLoading] = useState<boolean>(false);

  const isBookmarked = currentUser?.bookmarks?.includes(document.id);

  // Synchronize document contents with the selected UI language
  const localizedDoc = document.localizedContent?.[language];
  const docTitle = localizedDoc?.title || document.title;
  const docSubtitle = localizedDoc?.subtitle || document.subtitle;
  const docAbstract = localizedDoc?.abstract || document.abstract;
  const docFullText = localizedDoc?.fullText || document.fullText;
  const docRichHtml = localizedDoc?.richHtml || document.richHtml;
  const docTOC = localizedDoc?.tableOfContents || document.tableOfContents;

  const subjectTranslations: Record<'az' | 'en' | 'tr' | 'ru', Record<string, string>> = {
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

  const difficultyTranslations: Record<'az' | 'en' | 'tr' | 'ru', Record<string, string>> = {
    az: {
      Introductory: 'Təməl (Giriş)',
      Undergraduate: 'Bakalavr',
      Graduate: 'Magistr',
      'Advanced Research': 'Dərin Tədqiqat',
    },
    en: {
      Introductory: 'Introductory',
      Undergraduate: 'Undergraduate',
      Graduate: 'Graduate',
      'Advanced Research': 'Advanced Research',
    },
    tr: {
      Introductory: 'Temel (Giriş)',
      Undergraduate: 'Lisans',
      Graduate: 'Yüksek Lisans',
      'Advanced Research': 'İleri Araştırma',
    },
    ru: {
      Introductory: 'Базовый уровень',
      Undergraduate: 'Бакалавриат',
      Graduate: 'Магистратура',
      'Advanced Research': 'Продвинутое исследование',
    },
  };

  const localizedSubject = subjectTranslations[language]?.[document.subject] || document.subject;
  const localizedDifficulty = difficultyTranslations[language]?.[document.difficulty] || document.difficulty;

  const t = {
    az: {
      backBtn: 'Kataloqa Qayıt',
      tocTitle: 'Mündəricat & Bölmələr',
      studyTime: 'dəqiqəlik elmi mütaliə',
      minutesShort: 'dəqiqə',
      pubDateLabel: 'Nəşr tarixi:',
      citationTitle: 'Akademik Biblioqrafik İstinad',
      audioLecture: 'Mühazirə Dinlə',
      audioPause: 'Mühazirəni Dayandır',
      summaryBtn: 'Akademik Sintez',
      tutorBtn: 'Kafedra Seminarı',
      masteryBtn: 'Kolokvium Sınağı',
      abstractTitle: 'Müəllif Xülasəsi & İcraçı Giriş',
      finishTitle: 'Dərsi oxuyub bitirdin? İndi özünü sına!',
      finishSub: 'Mövzunu nə dərəcədə mənimsədiyini testlə yoxla. Səhv etdiyin hər bir sualı AI müəllim addım-addım sənə başa salacaq.',
      questionCountLabel: '1. Sual Sayı:',
      difficultyLevelLabel: '2. Çətinlik Səviyyəsi:',
      qCount5: '5 Sual',
      qCount10: '10 Sual',
      qCount15: '15 Sual',
      descExpress: 'Ekspress',
      descStandard: 'Standart',
      descComprehensive: 'Kollokvium',
      diffEasy: '🟢 Təməl',
      diffMedium: '🟡 Orta',
      diffHard: '🔴 Çətin',
      diffEasyDesc: 'Qaydalar',
      diffMediumDesc: 'Kollokvium',
      diffHardDesc: 'İmtahan',
      aiExamHint: 'AI sualları məhz bu mühazirə və seçdiyiniz çətinliyə uyğun hazırlayacaq.',
      startExamBtn: (cnt: number) => `İmtahana Başla (${cnt} Sual)`,
      askSnippet: 'Seminarda Müzakirə Et',
      analogySnippet: 'İntuitiv Bənzətmə',
      mathSnippet: 'Riyazi Çıxarış',
      marginNotes: 'Haşiyə Qeydləri (Marginalia)',
      addNote: 'Yeni elmi qeyd yaz...',
      saveNoteBtn: 'Qeydi Saxla',
      noNotes: 'Hələlik şəxsi haşiyə qeydi yazılmayıb.',
      analysisTitle: 'Akademik Mətn Təhlili',
      continueTutor: 'Kafedra Seminarına Göndər',
      bookmarkAdd: 'Saxlanılanlara əlavə et',
      bookmarkRemove: 'Saxlanılanlardan çıxar',
      questionCategoryLabel: '3. Sualın Pedaqoji Növü:',
      catAll: '✨ Qarışıq (Bütün Tiplər)',
      catConceptual: '🧠 Konseptual & Tərif',
      catTrueFalse: '⚖️ Doğru / Yanlış',
      catSpotMistake: '🔍 Səhv Tapma & Tələ',
      catCalculation: '🔢 Hesablama & Tətbiq',
      sendToSynthesisBtn: 'Sintezə Göndər',
      synthesisSplitPane: 'Sintez Masası (Split-View)',
      addedToSynthesis: 'Sintezə əlavə olundu!',
    },
    en: {
      backBtn: 'Back to Catalog',
      tocTitle: 'Contents & Sections',
      studyTime: 'min estimated study',
      minutesShort: 'min',
      pubDateLabel: 'Publication date:',
      citationTitle: 'Scholarly Citation',
      audioLecture: 'Listen to Lecture',
      audioPause: 'Pause Lecture',
      summaryBtn: 'Executive Synthesis',
      tutorBtn: 'Faculty Seminar',
      masteryBtn: 'Colloquium Quiz',
      abstractTitle: 'Author Abstract & Synopsis',
      finishTitle: 'Completed reading this treatise?',
      finishSub: 'Test your retention and comprehension with an AI-guided diagnostic colloquium.',
      questionCountLabel: '1. Number of Questions:',
      difficultyLevelLabel: '2. Difficulty Level:',
      qCount5: '5 Questions',
      qCount10: '10 Questions',
      qCount15: '15 Questions',
      descExpress: 'Express',
      descStandard: 'Standard',
      descComprehensive: 'Comprehensive',
      diffEasy: '🟢 Foundational',
      diffMedium: '🟡 Intermediate',
      diffHard: '🔴 Advanced',
      diffEasyDesc: 'Definitions',
      diffMediumDesc: 'Colloquium',
      diffHardDesc: 'Exam',
      aiExamHint: 'AI will tailor questions specifically to this lecture, chosen difficulty, and question type.',
      startExamBtn: (cnt: number) => `Start Examination (${cnt} Questions)`,
      askSnippet: 'Discuss in Seminar',
      analogySnippet: 'Physical Analogy',
      mathSnippet: 'Mathematical Derivation',
      marginNotes: 'Marginalia & Research Notes',
      addNote: 'Enter private scholarly note...',
      saveNoteBtn: 'Save Note',
      noNotes: 'No personal notes recorded yet.',
      analysisTitle: 'Scholarly Text Analysis',
      continueTutor: 'Send to Faculty Seminar',
      bookmarkAdd: 'Add to bookmarks',
      bookmarkRemove: 'Remove from bookmarks',
      questionCategoryLabel: '3. Pedagogical Question Type:',
      catAll: '✨ Mixed (All Types)',
      catConceptual: '🧠 Conceptual Recall',
      catTrueFalse: '⚖️ True / False',
      catSpotMistake: '🔍 Spot the Mistake',
      catCalculation: '🔢 Applied Calculation',
      sendToSynthesisBtn: 'Send to Synthesis',
      synthesisSplitPane: 'Synthesis Split-View',
      addedToSynthesis: 'Added to Synthesis!',
    },
    tr: {
      backBtn: 'Kataloğa Dön',
      tocTitle: 'İçindekiler & Bölümler',
      studyTime: 'dakika okuma süresi',
      minutesShort: 'dk',
      pubDateLabel: 'Yayın tarihi:',
      citationTitle: 'Akademik Kaynak Gösterimi',
      audioLecture: 'Dersi Dinle',
      audioPause: 'Dersi Durdur',
      summaryBtn: 'Akademik Sentez',
      tutorBtn: 'Kürsü Semineri',
      masteryBtn: 'Kolokyum Sınavı',
      abstractTitle: 'Yazar Özeti & Giriş',
      finishTitle: 'Bu risaleyi tamamladınız mı?',
      finishSub: 'Öğrendiklerinizi test edin. Yanlış yaptığınız her soruyu AI hoca adım adım açıklasın.',
      questionCountLabel: '1. Soru Sayısı:',
      difficultyLevelLabel: '2. Zorluk Seviyesi:',
      qCount5: '5 Soru',
      qCount10: '10 Soru',
      qCount15: '15 Soru',
      descExpress: 'Hızlı',
      descStandard: 'Standart',
      descComprehensive: 'Kolokyum',
      diffEasy: '🟢 Temel',
      diffMedium: '🟡 Orta',
      diffHard: '🔴 Zor',
      diffEasyDesc: 'Kurallar',
      diffMediumDesc: 'Kolokyum',
      diffHardDesc: 'Sınav',
      aiExamHint: 'AI soruları bu derse, seçilen zorluğa ve soru tipine göre üretecektir.',
      startExamBtn: (cnt: number) => `Sınava Başla (${cnt} Soru)`,
      askSnippet: 'Seminerde Tartış',
      analogySnippet: 'Sezgisel Analoji',
      mathSnippet: 'Matematiksel İspat',
      marginNotes: 'Kenar Notları (Marginalia)',
      addNote: 'Kişisel akademik not yazın...',
      saveNoteBtn: 'Notu Kaydet',
      noNotes: 'Henüz kenar notu eklenmedi.',
      analysisTitle: 'Akademik Metin Analizi',
      continueTutor: 'Kürsü Seminerinde Devam Et',
      bookmarkAdd: 'Yer işaretlerine ekle',
      bookmarkRemove: 'Yer işaretlerinden kaldır',
      questionCategoryLabel: '3. Pedagojik Soru Tipi:',
      catAll: '✨ Karma (Tüm Tipler)',
      catConceptual: '🧠 Kavramsal & Tanım',
      catTrueFalse: '⚖️ Doğru / Yanlış',
      catSpotMistake: '🔍 Hata Bulma & Tuzak',
      catCalculation: '🔢 Uygulamalı Problem',
      sendToSynthesisBtn: 'Senteze Gönder',
      synthesisSplitPane: 'Sentez Masası (Split-View)',
      addedToSynthesis: 'Senteze eklendi!',
    },
    ru: {
      backBtn: 'Назад в каталог',
      tocTitle: 'Оглавление трактата',
      studyTime: 'мин. академического чтения',
      minutesShort: 'мин.',
      pubDateLabel: 'Дата публикации:',
      citationTitle: 'Библиографическая ссылка',
      audioLecture: 'Слушать лекцию',
      audioPause: 'Пауза лекции',
      summaryBtn: 'Научный синтез',
      tutorBtn: 'Семинар кафедры',
      masteryBtn: 'Коллоквиум',
      abstractTitle: 'Аннотация автора',
      finishTitle: 'Завершили чтение трактата?',
      finishSub: 'Проверьте степень усвоения темы. AI-преподаватель разберет каждую ошибку.',
      questionCountLabel: '1. Количество вопросов:',
      difficultyLevelLabel: '2. Уровень сложности:',
      qCount5: '5 Вопросов',
      qCount10: '10 Вопросов',
      qCount15: '15 Вопросов',
      descExpress: 'Экспресс',
      descStandard: 'Стандарт',
      descComprehensive: 'Коллоквиум',
      diffEasy: '🟢 Базовый',
      diffMedium: '🟡 Средний',
      diffHard: '🔴 Сложный',
      diffEasyDesc: 'База',
      diffMediumDesc: 'Коллоквиум',
      diffHardDesc: 'Экзамен',
      aiExamHint: 'AI подготовит вопросы строго по этой лекции, выбранной сложности и типу.',
      startExamBtn: (cnt: number) => `Начать экзамен (${cnt} вопр.)`,
      askSnippet: 'Обсудить на семинаре',
      analogySnippet: 'Интуитивная модель',
      mathSnippet: 'Аналитический вывод',
      marginNotes: 'Заметки на полях (Marginalia)',
      addNote: 'Новая научная заметка...',
      saveNoteBtn: 'Сохранить',
      noNotes: 'Личных заметок пока нет.',
      analysisTitle: 'Анализ фрагмента текста',
      continueTutor: 'Перейти к семинару',
      bookmarkAdd: 'Добавить в закладки',
      bookmarkRemove: 'Удалить из закладок',
      questionCategoryLabel: '3. Педагогический тип вопроса:',
      catAll: '✨ Смешанный (Все типы)',
      catConceptual: '🧠 Концептуальный & Определения',
      catTrueFalse: '⚖️ Верно / Неверно',
      catSpotMistake: '🔍 Поиск ошибки & Ловушка',
      catCalculation: '🔢 Расчетные задачи',
      sendToSynthesisBtn: 'В синтез',
      synthesisSplitPane: 'Панель синтеза (Split-View)',
      addedToSynthesis: 'Добавлено в синтез!',
    },
  }[language];

  // Text selection handler
  const handleMouseUp = () => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) {
      setPopoverPosition(null);
      return;
    }

    const text = selection.toString().trim();
    if (text.length > 5) {
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      setSelectedText(text);
      setPopoverPosition({
        top: rect.top + window.scrollY - 44,
        left: Math.max(10, rect.left + rect.width / 2 - 140),
      });
    } else {
      setPopoverPosition(null);
    }
  };

  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('#selection-toolbar') && !window.getSelection()?.toString()) {
        setPopoverPosition(null);
      }
    };
    window.addEventListener('mousedown', handleDocumentClick);
    return () => window.removeEventListener('mousedown', handleDocumentClick);
  }, []);

  // Quick Explain Passage Handler
  const handleQuickExplain = async (mode: 'intuitive' | 'math-breakdown' | 'general') => {
    if (!selectedText) return;
    setExplainingSnippet(selectedText);
    setExplanationMode(mode);
    setIsExplainingLoading(true);
    setExplanationResult(null);
    setPopoverPosition(null);

    try {
      const res = await fetch('/api/explain-passage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passage: selectedText,
          contextTitle: document.title,
          mode,
          language,
        }),
      });

      if (!res.ok) throw new Error('Failed to explain passage');
      const data = await res.json();
      setExplanationResult(data.explanation || 'İzah hazırlana bilmədi.');
    } catch (err) {
      console.error(err);
      setExplanationResult('Elmi məsləhət xidməti ilə əlaqə qurulmadı. Zəhmət olmasa yenidən yoxlayın.');
    } finally {
      setIsExplainingLoading(false);
    }
  };

  // Add Note Handler
  const handleAddNote = () => {
    if (!newNoteText.trim()) return;
    const updated = [
      {
        id: 'note-' + Date.now(),
        text: newNoteText.trim(),
        date: new Date().toLocaleDateString(),
      },
      ...notes,
    ];
    setNotes(updated);
    setNewNoteText('');
    try {
      localStorage.setItem(`alexandria_notes_${document.id}`, JSON.stringify(updated));
    } catch (e) {
      console.warn(e);
    }
  };

  const handleDeleteNote = (id: string) => {
    const updated = notes.filter((n) => n.id !== id);
    setNotes(updated);
    try {
      localStorage.setItem(`alexandria_notes_${document.id}`, JSON.stringify(updated));
    } catch (e) {
      console.warn(e);
    }
  };

  // Audio Narration Handler
  const handleToggleAudio = async () => {
    if (isPlayingAudio) {
      if (audioSourceRef.current) {
        try { audioSourceRef.current.stop(); } catch (e) { /* ignore */ }
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlayingAudio(false);
      return;
    }

    setAudioLoading(true);
    try {
      const speechScript = `Mühazirə: ${document.title}. Müəllif: ${document.author}. ${document.abstract.slice(0, 300)}`;
      const res = await fetch('/api/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: speechScript, voiceName: 'Kore' }),
      });
      const data = await res.json();

      if (data.fallbackToWebSpeech || !data.audioBase64) {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(speechScript);
          utterance.onend = () => setIsPlayingAudio(false);
          utterance.onerror = () => setIsPlayingAudio(false);
          window.speechSynthesis.speak(utterance);
          setIsPlayingAudio(true);
        }
      } else {
        const rawBytes = atob(data.audioBase64);
        const len = rawBytes.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
          bytes[i] = rawBytes.charCodeAt(i);
        }

        const samples = new Float32Array(bytes.length / 2);
        const dataView = new DataView(bytes.buffer);
        for (let i = 0; i < samples.length; i++) {
          samples[i] = dataView.getInt16(i * 2, true) / 32768.0;
        }

        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        audioContextRef.current = ctx;

        const audioBuffer = ctx.createBuffer(1, samples.length, 24000);
        audioBuffer.copyToChannel(samples, 0);

        const source = ctx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(ctx.destination);
        source.onended = () => setIsPlayingAudio(false);
        audioSourceRef.current = source;
        source.start(0);
        setIsPlayingAudio(true);
      }
    } catch (err) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(document.abstract.slice(0, 200));
        utterance.onend = () => setIsPlayingAudio(false);
        window.speechSynthesis.speak(utterance);
        setIsPlayingAudio(true);
      }
    } finally {
      setAudioLoading(false);
    }
  };

  useEffect(() => {
    return () => {
      if (audioSourceRef.current) {
        try { audioSourceRef.current.stop(); } catch (e) { /* ignore */ }
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] pb-20 transition-colors">
      {/* Top Academic Reading Toolbar */}
      <div className="sticky top-16 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 backdrop-blur-md px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4 transition-colors">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToCatalog}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-medium hover:bg-[var(--bg-surface-muted)] transition-colors text-[var(--text-primary)] shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.backBtn}</span>
          </button>

          <button
            onClick={() => setTocOpen(!tocOpen)}
            className={`p-1.5 rounded-lg border transition-colors shadow-sm ${
              tocOpen
                ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] border-[var(--text-primary)]'
                : 'border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] bg-[var(--bg-surface)]'
            }`}
            title="Mündəricat"
          >
            <ListOrdered className="w-4 h-4" />
          </button>

          <div className="hidden md:block">
            <h2 className="text-xs font-semibold font-serif-academic text-[var(--text-primary)] truncate max-w-sm lg:max-w-md">
              {docTitle}
            </h2>
            <p className="text-[11px] text-[var(--text-muted)] truncate">
              {document.author} · {localizedSubject}
            </p>
          </div>
        </div>

        {/* Reader Action Controls */}
        <div className="flex items-center gap-2">
          {/* Audio Lecture Player */}
          <button
            onClick={handleToggleAudio}
            disabled={audioLoading}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors shadow-sm ${
              isPlayingAudio
                ? 'bg-amber-500/20 text-amber-500 border-amber-500/40 animate-pulse'
                : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)] text-[var(--text-primary)] border-[var(--border-subtle)]'
            }`}
            title="Mühazirə şərhini dinlə"
          >
            {audioLoading ? (
              <span className="w-3.5 h-3.5 rounded-full border-2 border-[var(--text-primary)] border-t-transparent animate-spin" />
            ) : isPlayingAudio ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">
              {isPlayingAudio ? t.audioPause : t.audioLecture}
            </span>
          </button>

          {/* Quick jump to Instant Summary */}
          <button
            onClick={onNavigateToSummary}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] font-medium transition-colors shadow-sm"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
            <span className="hidden sm:inline">{t.summaryBtn}</span>
          </button>

          {/* Quick jump to Socratic Faculty Tutor */}
          <button
            onClick={() => onNavigateToTutorWithSnippet('')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--text-primary)] hover:opacity-90 text-xs text-[var(--accent-contrast)] font-medium transition-all shadow-sm"
          >
            <GraduationCap className="w-3.5 h-3.5 text-[var(--accent-contrast)]/80" />
            <span className="hidden sm:inline">{t.tutorBtn}</span>
          </button>

          {/* Language Switcher for Article */}
          {onSetLanguage && (
            <div className="flex items-center border border-[var(--border-subtle)] rounded-lg p-0.5 text-xs bg-[var(--bg-surface)] shadow-sm">
              {(['az', 'en', 'tr', 'ru'] as const).map((lng) => (
                <button
                  key={lng}
                  onClick={() => onSetLanguage(lng)}
                  className={`px-2 py-1 rounded text-[11px] font-bold uppercase transition-all ${
                    language === lng
                      ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]'
                  }`}
                  title={`${lng.toUpperCase()} dilində oxu`}
                >
                  {lng}
                </button>
              ))}
            </div>
          )}

          {/* Font Resizer */}
          <div className="flex items-center border border-[var(--border-subtle)] rounded-lg px-1.5 py-0.5 text-xs bg-[var(--bg-surface)] shadow-sm">
            <button
              onClick={() => setFontSize(Math.max(14, fontSize - 2))}
              className="px-1.5 py-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              A-
            </button>
            <span className="text-[10px] text-[var(--text-muted)] font-mono px-1">{fontSize}px</span>
            <button
              onClick={() => setFontSize(Math.min(26, fontSize + 2))}
              className="px-1.5 py-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-bold"
            >
              A+
            </button>
          </div>

          {/* Bookmark Button */}
          <button
            onClick={() => onToggleBookmark(document.id)}
            className={`p-1.5 rounded-lg border transition-colors shadow-sm ${
              isBookmarked
                ? 'bg-amber-500/20 text-amber-500 border-amber-500/40'
                : 'border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)] text-[var(--text-muted)] bg-[var(--bg-surface)]'
            }`}
            title={isBookmarked ? t.bookmarkRemove : t.bookmarkAdd}
          >
            <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>

          {/* Toggle Synthesis Split-View */}
          {onToggleSynthesis && (
            <button
              onClick={onToggleSynthesis}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-colors shadow-sm text-xs font-semibold ${
                isSynthesisOpen
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-transparent shadow-indigo-500/20'
                  : 'border-indigo-500/30 hover:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 bg-[var(--bg-surface)]'
              }`}
              title={t.synthesisSplitPane}
            >
              <Layers className="w-4 h-4" />
              <span className="hidden sm:inline">{t.summaryBtn}</span>
              {synthesisCardsCount > 0 && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  isSynthesisOpen ? 'bg-white/20 text-white' : 'bg-indigo-500 text-white'
                }`}>
                  {synthesisCardsCount}
                </span>
              )}
            </button>
          )}

          {/* Toggle Marginalia Sidebar */}
          <button
            onClick={() => setMarginNotesOpen(!marginNotesOpen)}
            className={`p-1.5 rounded-lg border transition-colors shadow-sm ${
              marginNotesOpen
                ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] border-[var(--text-primary)]'
                : 'border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] bg-[var(--bg-surface)]'
            }`}
            title={t.marginNotes}
          >
            <MessageSquareQuote className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Asymmetric Reading Canvas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
        {/* Table of Contents Sidebar */}
        {tocOpen && (
          <aside className="hidden lg:block w-64 shrink-0 sticky top-36 h-[calc(100vh-10rem)] overflow-y-auto pr-3 border-r border-[var(--border-subtle)]">
            <div className="mb-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] font-serif-academic">
                {t.tocTitle}
              </h4>
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
                {document.readingTime} {t.studyTime}
              </p>
            </div>

            <nav className="space-y-1 text-xs">
              {docTOC && docTOC.length > 0 ? (
                docTOC.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block px-3 py-2 rounded-lg hover:bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium transition-colors"
                  >
                    {item.title}
                  </a>
                ))
              ) : (
                <div className="text-xs text-[var(--text-muted)] italic">Tam elmi mətn baxışı</div>
              )}
            </nav>

            <div className="mt-8 pt-6 border-t border-[var(--border-subtle)]">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] font-serif-academic mb-2">
                {t.citationTitle}
              </h4>
              <div className="p-3 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-[11px] font-mono leading-relaxed text-[var(--text-secondary)]">
                {document.author} ({document.year || '2024'}). <em>{docTitle}</em>. {document.institutionOrSource}.
              </div>
            </div>
          </aside>
        )}

        {/* Paper Document Body */}
        <main
          onMouseUp={handleMouseUp}
          className="flex-1 max-w-3xl mx-auto rounded-xl p-6 sm:p-12 border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm transition-colors"
        >
          {/* Header Metadata */}
          <div className="border-b border-[var(--border-subtle)] pb-8 mb-8">
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-3">
              <span className="font-semibold text-[var(--text-primary)]">{localizedSubject}</span>
              <span aria-hidden="true">·</span>
              <span>{localizedDifficulty}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{document.readingTime} {t.minutesShort}</span>
            </div>

            <h1 className="font-serif-academic text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
              {docTitle}
            </h1>
            <p className="font-serif italic text-base text-[var(--text-secondary)] mt-2">
              {docSubtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
              <div>
                <strong className="text-[var(--text-primary)] font-semibold">{document.author}</strong> · {document.institutionOrSource}
              </div>
              <div>{t.pubDateLabel} {document.year || '2024'}</div>
            </div>
          </div>

          {/* Abstract Block */}
          <div className="p-6 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] mb-10">
            <h3 className="font-serif-academic text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-2">
              {t.abstractTitle}
            </h3>
            <p className="font-serif text-sm sm:text-base leading-relaxed text-[var(--text-primary)] italic">
              {docAbstract}
            </p>
          </div>

          {/* Full Academic Text with Dynamic Typography and Bionic Reading or Rich Interactive HTML */}
          {docRichHtml ? (
            <article
              className="rich-article text-[var(--text-primary)] space-y-6"
              dangerouslySetInnerHTML={{ __html: docRichHtml }}
            />
          ) : (
            <article
              style={{
                fontSize: `${fontSize}px`,
                lineHeight: lineSpacing === 'compact' ? 1.6 : lineSpacing === 'relaxed' ? 2.1 : 1.85,
              }}
              className={`reading-column mx-auto text-[var(--text-primary)] space-y-6 selection:bg-[var(--accent-primary)] selection:text-[var(--accent-contrast)] ${
                fontFamily === 'sans' ? 'font-sans' : fontFamily === 'mono' ? 'font-mono' : 'font-serif-academic'
              }`}
            >
              {docFullText.split('\n\n').map((paragraph, index) => {
                if (/^[0-9]\.\s/.test(paragraph.trim()) || (paragraph.length < 80 && !paragraph.includes('.'))) {
                  return (
                    <h2
                      key={index}
                      id={`sec-${index}`}
                      className="font-serif-academic text-xl sm:text-2xl font-bold tracking-tight mt-10 pt-6 border-t border-[var(--border-subtle)] text-[var(--text-primary)]"
                    >
                      {paragraph}
                    </h2>
                  );
                }

                if (paragraph.includes('=') && (paragraph.includes('Σ') || paragraph.includes('∫') || paragraph.includes('∂') || paragraph.includes('lim_'))) {
                  return (
                    <div
                      key={index}
                      className="my-5 p-4 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-[var(--text-primary)]"
                    >
                      {paragraph}
                    </div>
                  );
                }

                return (
                  <p key={index} className={`leading-relaxed text-[var(--text-primary)] ${index === 0 && !bionicReading ? 'editorial-drop-cap' : ''}`}>
                    {bionicReading ? renderBionicText(paragraph) : paragraph}
                  </p>
                );
              })}
            </article>
          )}

          {/* Document Footer: Interactive "Özünü Test Et" Exam Launcher */}
          <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)] border-2 border-indigo-500/30 shadow-md space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[11px] font-mono font-bold uppercase tracking-wider mb-2">
                  <BrainCircuit className="w-3.5 h-3.5" />
                  <span>{t.finishTitle}</span>
                </div>
                <h3 className="font-serif-academic text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {t.finishTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                  {t.finishSub}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={onNavigateToSummary}
                  className="px-3 py-2 rounded-xl bg-[var(--bg-surface-muted)] hover:bg-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-semibold border border-[var(--border-subtle)] transition-colors"
                >
                  {t.summaryBtn}
                </button>
              </div>
            </div>

            {/* Quiz Configuration Controls */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Question Count Selector */}
                <div className="p-3.5 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] space-y-2">
                  <label className="text-xs font-bold text-[var(--text-primary)] block">
                    {t.questionCountLabel}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { count: 5, label: t.qCount5, desc: t.descExpress },
                      { count: 10, label: t.qCount10, desc: t.descStandard },
                      { count: 15, label: t.qCount15, desc: t.descComprehensive },
                    ].map((item) => (
                      <button
                        key={item.count}
                        onClick={() => setTestCount(item.count)}
                        className={`p-2 rounded-lg text-center transition-all ${
                          testCount === item.count
                            ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-bold shadow-sm ring-1 ring-[var(--text-primary)]'
                            : 'bg-[var(--bg-surface)] hover:bg-[var(--border-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                        }`}
                      >
                        <div className="text-xs font-bold">{item.label}</div>
                        <div className="text-[10px] opacity-75">{item.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Difficulty Selector */}
                <div className="p-3.5 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] space-y-2">
                  <label className="text-xs font-bold text-[var(--text-primary)] block">
                    {t.difficultyLevelLabel}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'easy' as const, label: t.diffEasy, desc: t.diffEasyDesc },
                      { id: 'medium' as const, label: t.diffMedium, desc: t.diffMediumDesc },
                      { id: 'hard' as const, label: t.diffHard, desc: t.diffHardDesc },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setTestDifficulty(item.id)}
                        className={`p-2 rounded-lg text-center transition-all ${
                          testDifficulty === item.id
                            ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-bold shadow-sm ring-1 ring-[var(--text-primary)]'
                            : 'bg-[var(--bg-surface)] hover:bg-[var(--border-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                        }`}
                      >
                        <div className="text-xs font-bold">{item.label}</div>
                        <div className="text-[10px] opacity-75">{item.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Pedagogical Question Category Selector */}
              <div className="p-3.5 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] space-y-2">
                <label className="text-xs font-bold text-[var(--text-primary)] block">
                  {t.questionCategoryLabel}
                </label>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {[
                    { id: 'all' as const, label: t.catAll },
                    { id: 'conceptual' as const, label: t.catConceptual },
                    { id: 'true_false' as const, label: t.catTrueFalse },
                    { id: 'spot_mistake' as const, label: t.catSpotMistake },
                    { id: 'calculation' as const, label: t.catCalculation },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setTestCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                        testCategory === cat.id
                          ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-bold shadow-xs'
                          : 'bg-[var(--bg-surface)] hover:bg-[var(--border-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Launch Exam Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-xs text-[var(--text-muted)] flex items-center gap-1.5 font-medium">
                <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{t.aiExamHint}</span>
              </div>

              <button
                onClick={() =>
                  onNavigateToMastery({
                    count: testCount,
                    difficulty: testDifficulty,
                    questionCategory: testCategory,
                  })
                }
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white text-sm font-bold transition-all shadow-md flex items-center justify-center gap-2 group"
              >
                <BrainCircuit className="w-4 h-4" />
                <span>{t.startExamBtn(testCount)}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </main>

        {/* Marginalia / Notes Drawer (Right Column) */}
        {marginNotesOpen && (
          <aside className="w-80 shrink-0 sticky top-36 h-[calc(100vh-10rem)] overflow-y-auto p-4 border border-[var(--border-subtle)] rounded-xl bg-[var(--bg-surface)] shadow-sm">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 mb-4">
              <h4 className="font-serif-academic text-sm font-bold text-[var(--text-primary)] flex items-center gap-2">
                <MessageSquareQuote className="w-4 h-4 text-[var(--text-secondary)]" />
                <span>{t.marginNotes}</span>
              </h4>
              <button
                onClick={() => setMarginNotesOpen(false)}
                className="p-1 rounded text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Add Note Input */}
            <div className="space-y-2 mb-4">
              <textarea
                value={newNoteText}
                onChange={(e) => setNewNoteText(e.target.value)}
                placeholder={t.addNote}
                rows={3}
                className="w-full p-2.5 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg text-xs text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)] resize-none"
              />
              <button
                onClick={handleAddNote}
                className="w-full py-2 bg-[var(--text-primary)] hover:opacity-90 text-[var(--accent-contrast)] font-medium text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t.saveNoteBtn}</span>
              </button>
            </div>

            {/* Note List */}
            <div className="space-y-3">
              {notes.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)] text-center py-6 italic">
                  {t.noNotes}
                </p>
              ) : (
                notes.map((note) => (
                  <div key={note.id} className="p-3 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg text-xs group relative">
                    <p className="text-[var(--text-primary)] leading-relaxed font-serif">{note.text}</p>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[var(--border-subtle)] text-[10px] text-[var(--text-muted)]">
                      <span>{note.date}</span>
                      <button
                        onClick={() => handleDeleteNote(note.id)}
                        className="opacity-0 group-hover:opacity-100 hover:text-red-500 transition-opacity"
                        title="Sil"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </aside>
        )}
      </div>

      {/* Floating Selection Toolbar for Highlighted Text */}
      {popoverPosition && (
        <div
          id="selection-toolbar"
          style={{ top: `${popoverPosition.top}px`, left: `${popoverPosition.left}px` }}
          className="absolute z-50 flex items-center gap-1 p-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xl rounded-lg text-xs text-[var(--text-primary)] animate-fade-in"
        >
          {/* Smart Highlight: Send to Synthesis (Split-view) */}
          {onSendToSynthesis && (
            <button
              onClick={() => {
                onSendToSynthesis(selectedText);
                setPopoverPosition(null);
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:opacity-95 transition-all shadow-sm"
              title="Bu fikri Sintez Masasına kart olaraq göndər"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{t.sendToSynthesisBtn}</span>
            </button>
          )}

          <button
            onClick={() => onNavigateToTutorWithSnippet(selectedText)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded bg-[var(--text-primary)] text-[var(--accent-contrast)] font-semibold hover:opacity-90 transition-opacity"
            title="Kafedra seminarında müzakirə et"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>{t.askSnippet}</span>
          </button>

          <button
            onClick={() => handleQuickExplain('intuitive')}
            className="flex items-center gap-1 px-2 py-1.5 rounded hover:bg-[var(--bg-surface-muted)] text-[var(--text-primary)] transition-colors"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            <span>{t.analogySnippet}</span>
          </button>

          <button
            onClick={() => handleQuickExplain('math-breakdown')}
            className="flex items-center gap-1 px-2 py-1.5 rounded hover:bg-[var(--bg-surface-muted)] text-[var(--text-primary)] transition-colors"
          >
            <Calculator className="w-3.5 h-3.5 text-blue-500" />
            <span>{t.mathSnippet}</span>
          </button>
        </div>
      )}

      {/* Slide-out Quick Scholarly Commentary Drawer */}
      {explainingSnippet && (
        <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-[var(--bg-surface)] border-l border-[var(--border-subtle)] shadow-2xl p-6 overflow-y-auto flex flex-col justify-between text-[var(--text-primary)]">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4 mb-4">
              <h3 className="font-serif-academic font-bold text-lg text-[var(--text-primary)]">
                {t.analysisTitle}
              </h3>
              <button
                onClick={() => setExplainingSnippet(null)}
                className="p-1.5 rounded-lg hover:bg-[var(--bg-surface-muted)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quoted passage */}
            <div className="p-3.5 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-xs italic text-[var(--text-secondary)] mb-5 font-serif leading-relaxed">
              "{explainingSnippet}"
            </div>

            {/* Content area */}
            {isExplainingLoading ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-6 h-6 rounded-full border-2 border-[var(--text-primary)] border-t-transparent animate-spin mx-auto" />
                <p className="text-xs text-[var(--text-muted)]">Kafedra şərhi tərtib edilir...</p>
              </div>
            ) : explanationResult ? (
              <div className="text-xs text-[var(--text-primary)] leading-relaxed font-serif space-y-4">
                {explanationResult.split('\n\n').map((para, i) => (
                  <p key={i} className="whitespace-pre-line">
                    {para}
                  </p>
                ))}
              </div>
            ) : null}
          </div>

          <div className="pt-6 border-t border-[var(--border-subtle)]">
            <button
              onClick={() => {
                const s = explainingSnippet;
                setExplainingSnippet(null);
                onNavigateToTutorWithSnippet(s);
              }}
              className="w-full py-2.5 px-4 rounded-lg bg-[var(--text-primary)] hover:opacity-90 text-[var(--accent-contrast)] font-semibold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <GraduationCap className="w-4 h-4" />
              <span>{t.continueTutor}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
