import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  Lightbulb,
  RotateCcw,
  Layers,
  ChevronRight,
  ChevronLeft,
  Compass,
  AlertTriangle,
  Sparkles,
  BookOpen,
  Award,
  Zap,
} from 'lucide-react';
import { AcademicDocument, QuizQuestion, Flashcard, QuizConfig, QuizDifficulty, QuestionCategoryType } from '../types/academic';
import { getDocumentQuiz, getDocumentFlashcards } from '../data/localizedContent';
import { MasteryRadarChart } from './MasteryRadarChart';
import {
  getLearningProgress,
  calculateSubjectRadarMetrics,
  recordQuizAttempt,
  recordFlashcardMastery,
  PROGRESS_UPDATED_EVENT,
  DocumentStudyRecord,
} from '../lib/learningTracker';

interface MasteryRoomProps {
  document: AcademicDocument;
  onNavigateToReader: () => void;
  onNavigateToTutor: (prompt?: string) => void;
  language: 'az' | 'en' | 'tr' | 'ru';
  allDocuments?: AcademicDocument[];
  onSelectDocument?: (doc: AcademicDocument, tab: 'reader' | 'summary' | 'tutor' | 'mastery') => void;
  initialQuizConfig?: QuizConfig | null;
  onUpdateDocumentQuiz?: (docId: string, newQuestions: QuizQuestion[]) => void;
}

export const MasteryRoom: React.FC<MasteryRoomProps> = ({
  document,
  onNavigateToReader,
  onNavigateToTutor,
  language,
  allDocuments = [],
  onSelectDocument,
  initialQuizConfig,
  onUpdateDocumentQuiz,
}) => {
  const [activeMode, setActiveMode] = useState<'quiz' | 'flashcards' | 'radar'>('quiz');

  // Quiz parameters state with persistence
  const [quizCount, setQuizCount] = useState<number>(() => {
    const saved = localStorage.getItem('alexandria_preferred_quiz_count');
    return initialQuizConfig?.count || (saved ? parseInt(saved, 10) : 5);
  });
  const [quizDifficulty, setQuizDifficulty] = useState<QuizDifficulty>(() => {
    const saved = localStorage.getItem('alexandria_preferred_quiz_diff') as QuizDifficulty;
    return initialQuizConfig?.difficulty || saved || 'medium';
  });
  const [questionCategory, setQuestionCategory] = useState<QuestionCategoryType>(() => {
    return initialQuizConfig?.questionCategory || 'all';
  });

  // Self-testing recall state for Flashcards
  const [typedRecall, setTypedRecall] = useState<string>('');
  const [showRecallVerification, setShowRecallVerification] = useState<boolean>(false);
  const [flashcardFocusSnippet, setFlashcardFocusSnippet] = useState<string>('');

  // Real-time learning progress records
  const [learningRecords, setLearningRecords] = useState<Record<string, DocumentStudyRecord>>(() =>
    getLearningProgress()
  );

  useEffect(() => {
    const handleUpdate = () => {
      setLearningRecords(getLearningProgress());
    };
    window.addEventListener(PROGRESS_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(PROGRESS_UPDATED_EVENT, handleUpdate);
  }, []);

  // Compute live subject radar metrics
  const radarMetrics = calculateSubjectRadarMetrics(
    allDocuments.length > 0 ? allDocuments : [document],
    learningRecords,
    language
  );

  // Quiz state
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => {
    const savedCount = localStorage.getItem('alexandria_preferred_quiz_count');
    const count = initialQuizConfig?.count || (savedCount ? parseInt(savedCount, 10) : 5);
    const savedDiff = (localStorage.getItem('alexandria_preferred_quiz_diff') as QuizDifficulty) || 'medium';
    const diff = initialQuizConfig?.difficulty || savedDiff;

    if (document.preloadedQuiz && document.preloadedQuiz.length >= count) {
      return document.preloadedQuiz.slice(0, count);
    }

    return getDocumentQuiz(
      document.id,
      language,
      document.preloadedQuiz || [],
      count,
      document.title,
      document.subject,
      document.fullText,
      diff
    );
  });
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [revealedHints, setRevealedHints] = useState<Record<number, boolean>>({});
  const [quizLoading, setQuizLoading] = useState<boolean>(false);
  const [isAiGenerated, setIsAiGenerated] = useState<boolean>(false);

  // Question-level AI Tutor Q&A state
  const [questionTutorInputs, setQuestionTutorInputs] = useState<Record<number, string>>({});
  const [questionTutorReplies, setQuestionTutorReplies] = useState<
    Record<number, { loading?: boolean; reply?: string }>
  >({});

  // Flashcards state
  const [flashcards, setFlashcards] = useState<Flashcard[]>(() => {
    return getDocumentFlashcards(document.id, language, document.preloadedFlashcards || []);
  });
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [showCardHint, setShowCardHint] = useState<boolean>(false);
  const [masteredCards, setMasteredCards] = useState<Record<string, boolean>>({});
  const [flashcardsLoading, setFlashcardsLoading] = useState<boolean>(false);
  const [quizToastMessage, setQuizToastMessage] = useState<string | null>(null);

  // Live AI diagnostic state per question index
  const [liveDiagnostics, setLiveDiagnostics] = useState<
    Record<
      number,
      {
        loading?: boolean;
        whyWrong?: string;
        whereWasTheMistake?: string;
        correctSteps?: string;
        examTip?: string;
      }
    >
  >({});

  const t = {
    az: {
      badge: 'Kolokvium & Qiymətləndirmə',
      title: 'Akademik Qavrama Sınaqları & Aktiv Yaddaş',
      treatiseLabel: 'Əsər:',
      quizTab: 'Kolokvium Sınağı',
      flashcardsTab: 'Aktiv Yaddaş Kartları',
      radarTab: 'Akademik Radar & Tərəqqi',
      loadingQuiz: 'Süni İntellekt dərsi analiz edir və yeni suallar tərtib edir...',
      loadingCards: 'Yaddaş kartları hazırlanır...',
      questionCountLabel: 'Sual sayı:',
      difficultyLabel: 'Çətinlik:',
      diffEasy: '🟢 Təməl',
      diffMedium: '🟡 Orta',
      diffHard: '🔴 Çətin',
      newAiQuizBtn: 'Yeni AI Sınaq Yarat',
      aiLiveBadge: '✨ Canlı AI Tərəfindən Yaradıldı',
      curriculumBadge: '📚 Tədris Proqramı Sınağı',
      questionOf: 'Sual',
      score: 'Nəticə:',
      newQuizBtn: 'Yeni Sınaq Tərtib Et',
      hintPrompt: 'Kafedra professorunun istiqamətləndirici ipucuna ehtiyacınız var?',
      hintLabel: 'İpucu:',
      correctBannerTitle: '🎉 Əla! Düzgün Cavab verdin!',
      wrongBannerTitle: '❌ Səhv Cavab: Harada və niyə səhv etdin?',
      yourSelectedOption: 'Sənin seçdiyin variant:',
      whyWrongLabel: 'Niyə bu variant səhvdir (Harada çaşdın?):',
      correctSolutionLabel: 'Düzgün Cavab və Həll Yolu:',
      askAiMistakeDiagnosisBtn: 'AI Müəllimdən Bu Səhvin İzahını & İmtahan Taktikasını İstə',
      backToLessonBtn: 'Dərsə Qayıdıb Oxu',
      aiAnalyzingMistake: 'AI Müəllim səhvinin səbəbini və həll yolunu analiz edir...',
      aiDiagnosisTitle: 'AI Müəllimin Fərdi Diaqnostikası',
      typicalConfusionLabel: 'Niyə belə cavab verdin (Tipik çaşqınlıq):',
      correctDerivationLabel: 'Düzgün həll ardıcıllığı:',
      goldenExamRuleLabel: '💡 İmtahan & Kolokvium Qızıl Qaydası:',
      askTutorExtraLabel: 'AI Müəllimə Bu Sual Barədə Əlavə Sual Ver:',
      askTutorPlaceholder: "Məs: 'Niyə burada limit 0 olmadı?' və ya 'Başqa misalla izah et'...",
      askBtn: 'Soruş',
      aiTutorReplyTitle: '🤖 AI Müəllimin İzahı:',
      tryAgainBtn: 'Yenidən Sına',
      quizResultBadge: 'Kolokvium Nəticəsi',
      perfectScore: 'Möhtəşəm! Bütün sualları qüsursuz cavablandırdın! 🏆',
      completedScore: (total: number, score: number, pct: number) =>
        `Sınaq Başa Çatdı: ${total} sualdan ${score} düzgün (${pct}%)`,
      returnToLessonBtn: 'Dərsin Mətninə Qayıt',
      mistakesSummaryTitle: 'Səhv etdiyin sualların AI xülasəsi:',
      viewThisQuestion: 'Bu suala bax →',
      yourAnswer: '❌ Sənin cavabın:',
      correctAnswer: '✅ Düzgün cavab:',
      explanationShort: '💡 İzah:',
      prevBtn: 'Əvvəlki',
      nextBtn: 'Növbəti Sual',
      cardOf: 'Vərəqə',
      category: 'Bölmə:',
      mastered: 'Mənimsənildi:',
      newCardsBtn: 'Yeni Vərəqələr',
      promptLabel: 'Konseptual Sual / Teorem',
      answerLabel: 'Elmi Həll & İzah',
      flipPrompt: 'Cavabı görmək üçün vərəqəyə toxunun',
      showHint: 'İpucunu göstər',
      hideHint: 'İpucunu gizlət',
      needsReview: 'Təkrar Lazımdır',
      masteredBtn: 'Tam Mənimsədim',
      activeRecallBadge: 'Aktiv Yaddaş (Active Recall)',
      questionCategoryLabel: 'Sual Növü:',
      catAll: '✨ Hamısı',
      catConceptual: '🧠 Konseptual',
      catTrueFalse: '⚖️ Doğru/Yanlış',
      catSpotMistake: '🔍 Səhv Tapma',
      catCalculation: '🔢 Hesablama',
      typeBadgeConceptual: 'Konseptual Tərif',
      typeBadgeTrueFalse: 'Doğru / Yanlış Təhlili',
      typeBadgeSpotMistake: 'Səhv Addımı Tapın',
      typeBadgeCalculation: 'Tətbiqi Hesablama',
      derivationStepsTitle: 'İsbat / Həll Addımları:',
      leitnerBoxLabel: 'Leitner Səviyyəsi:',
      leitnerAgain: '🔴 Yenidən (Unutdum)',
      leitnerHard: '🟡 Çətinliklə',
      leitnerGood: '🟢 Mənimsədim',
      selfCheckPlaceholder: 'Öz cavabını yaz (istəyə görə)...',
      checkAnswerBtn: 'Yoxla',
      clozeHint: 'Mötərizə daxilindəki [ ... ] boşluğu tapın.',
    },
    en: {
      badge: 'Colloquium & Mastery',
      title: 'Scholarly Comprehension Assessment & Active Recall',
      treatiseLabel: 'Treatise:',
      quizTab: 'Colloquium Quiz',
      flashcardsTab: 'Active Recall Cards',
      radarTab: 'Academic Radar & Progress',
      loadingQuiz: 'AI Faculty is analyzing document text and synthesizing fresh questions...',
      loadingCards: 'Generating retention flashcards...',
      questionCountLabel: 'Question count:',
      difficultyLabel: 'Difficulty:',
      diffEasy: '🟢 Foundational',
      diffMedium: '🟡 Intermediate',
      diffHard: '🔴 Advanced',
      newAiQuizBtn: 'Generate AI Quiz',
      aiLiveBadge: '✨ Generated Live by AI',
      curriculumBadge: '📚 Curriculum Assessment',
      questionOf: 'Question',
      score: 'Score:',
      newQuizBtn: 'New Quiz',
      hintPrompt: 'Need a Socratic hint before answering?',
      hintLabel: 'Hint:',
      correctBannerTitle: '🎉 Excellent! Correct Answer!',
      wrongBannerTitle: '❌ Incorrect Answer: Diagnostic & Root Cause',
      yourSelectedOption: 'Your selected option:',
      whyWrongLabel: 'Why this option is incorrect (Trap Analysis):',
      correctSolutionLabel: 'Correct Answer & Solution:',
      askAiMistakeDiagnosisBtn: 'Request AI Mistake Analysis & Exam Strategy',
      backToLessonBtn: 'Return to Lesson',
      aiAnalyzingMistake: 'AI Tutor analyzing mistake and optimal derivation...',
      aiDiagnosisTitle: 'AI Tutor Personalized Diagnostic',
      typicalConfusionLabel: 'Why you chose this (Common Pitfall):',
      correctDerivationLabel: 'Correct step-by-step derivation:',
      goldenExamRuleLabel: '💡 Exam & Colloquium Golden Rule:',
      askTutorExtraLabel: 'Ask AI Tutor a follow-up question on this item:',
      askTutorPlaceholder: "E.g., 'Why wasn\\'t the limit 0 here?' or 'Explain with another analogy'...",
      askBtn: 'Ask',
      aiTutorReplyTitle: '🤖 AI Tutor Explanation:',
      tryAgainBtn: 'Retake Quiz',
      quizResultBadge: 'Colloquium Result',
      perfectScore: 'Outstanding! Perfect score across all questions! 🏆',
      completedScore: (total: number, score: number, pct: number) =>
        `Assessment Complete: ${score} of ${total} correct (${pct}%)`,
      returnToLessonBtn: 'Return to Lesson Text',
      mistakesSummaryTitle: 'AI Summary of Incorrect Questions:',
      viewThisQuestion: 'Inspect this question →',
      yourAnswer: '❌ Your answer:',
      correctAnswer: '✅ Correct answer:',
      explanationShort: '💡 Explanation:',
      prevBtn: 'Previous',
      nextBtn: 'Next Question',
      cardOf: 'Card',
      category: 'Category:',
      mastered: 'Mastered:',
      newCardsBtn: 'New Cards',
      promptLabel: 'Active Retrieval Prompt',
      answerLabel: 'Scholarly Derivation',
      flipPrompt: 'Click card to flip & reveal answer',
      showHint: 'Show Hint',
      hideHint: 'Hide Hint',
      needsReview: 'Needs Review',
      masteredBtn: 'Mastered',
      activeRecallBadge: 'Active Recall',
      questionCategoryLabel: 'Question Type:',
      catAll: '✨ All',
      catConceptual: '🧠 Conceptual',
      catTrueFalse: '⚖️ True/False',
      catSpotMistake: '🔍 Spot Mistake',
      catCalculation: '🔢 Calculation',
      typeBadgeConceptual: 'Conceptual Definition',
      typeBadgeTrueFalse: 'True / False Analysis',
      typeBadgeSpotMistake: 'Identify the Flawed Step',
      typeBadgeCalculation: 'Applied Calculation',
      derivationStepsTitle: 'Derivation / Proof Steps:',
      leitnerBoxLabel: 'Leitner Box:',
      leitnerAgain: '🔴 Again (Forgot)',
      leitnerHard: '🟡 Hard',
      leitnerGood: '🟢 Mastered',
      selfCheckPlaceholder: 'Type your recall (optional)...',
      checkAnswerBtn: 'Check',
      clozeHint: 'Recall the missing term inside [ ... ].',
    },
    tr: {
      badge: 'Kolokyum & Değerlendirme',
      title: 'Akademik Kavrama Sınavı & Hafıza Kartları',
      treatiseLabel: 'Risale:',
      quizTab: 'Kolokyum Sınavı',
      flashcardsTab: 'Hafıza Kartları',
      radarTab: 'Akademik Radar & İlerleme',
      loadingQuiz: 'Yapay Zeka ders metnini analiz ediyor ve yeni sorular üretiyor...',
      loadingCards: 'Kartlar oluşturuluyor...',
      questionCountLabel: 'Soru sayısı:',
      difficultyLabel: 'Zorluk:',
      diffEasy: '🟢 Temel',
      diffMedium: '🟡 Orta',
      diffHard: '🔴 Zor',
      newAiQuizBtn: 'Yeni AI Sınav Oluştur',
      aiLiveBadge: '✨ Canlı AI Tarafından Üretildi',
      curriculumBadge: '📚 Müfredat Değerlendirmesi',
      questionOf: 'Soru',
      score: 'Puan:',
      newQuizBtn: 'Yeni Sınav',
      hintPrompt: 'Cevaplamadan önce yönlendirici ipucu ister misiniz?',
      hintLabel: 'İpucu:',
      correctBannerTitle: '🎉 Tebrikler! Doğru Cevap!',
      wrongBannerTitle: '❌ Yanlış Cevap: Nerede ve neden hata yaptınız?',
      yourSelectedOption: 'Seçtiğiniz şık:',
      whyWrongLabel: 'Neden bu şık yanlış (Yanılgı Analizi):',
      correctSolutionLabel: 'Doğru Cevap ve Çözüm Yolu:',
      askAiMistakeDiagnosisBtn: 'AI Hocadan Hata Açıklaması ve Sınav Taktikleri İste',
      backToLessonBtn: 'Derse Dön ve Oku',
      aiAnalyzingMistake: 'AI Hoca hatanın nedenini ve çözümünü analiz ediyor...',
      aiDiagnosisTitle: 'AI Hoca Kişisel Teşhis',
      typicalConfusionLabel: 'Neden böyle cevap verdiniz (Yaygın yanılgı):',
      correctDerivationLabel: 'Doğru çözüm adımları:',
      goldenExamRuleLabel: '💡 Sınav & Kolokyum Altın Kuralı:',
      askTutorExtraLabel: 'AI Hocaya Bu Soru Hakkında Soru Sor:',
      askTutorPlaceholder: "Örn: 'Neden limit 0 olmadı?' veya 'Başka örnekle açıkla'...",
      askBtn: 'Sor',
      aiTutorReplyTitle: '🤖 AI Hoca Açıklaması:',
      tryAgainBtn: 'Yeniden Dene',
      quizResultBadge: 'Kolokyum Sonucu',
      perfectScore: 'Harika! Tüm soruları kusursuz cevapladınız! 🏆',
      completedScore: (total: number, score: number, pct: number) =>
        `Sınav Tamamlandı: ${total} sorudan ${score} doğru (%${pct})`,
      returnToLessonBtn: 'Ders Metnine Dön',
      mistakesSummaryTitle: 'Hatalı Soruların AI Özeti:',
      viewThisQuestion: 'Bu soruya git →',
      yourAnswer: '❌ Sizin cevabınız:',
      correctAnswer: '✅ Doğru cevap:',
      explanationShort: '💡 Açıklama:',
      prevBtn: 'Önceki',
      nextBtn: 'Sonraki Soru',
      cardOf: 'Kart',
      category: 'Kategori:',
      mastered: 'Kavranan:',
      newCardsBtn: 'Yeni Kartlar',
      promptLabel: 'Kavramsal Soru',
      answerLabel: 'Açıklama ve İspat',
      flipPrompt: 'Kartı çevirmek için dokunun',
      showHint: 'İpucunu Göster',
      hideHint: 'Gizle',
      needsReview: 'Tekrar Gerekli',
      masteredBtn: 'Öğrenildi',
      activeRecallBadge: 'Aktif Hatırlama (Active Recall)',
      questionCategoryLabel: 'Soru Türü:',
      catAll: '✨ Tümü',
      catConceptual: '🧠 Kavramsal',
      catTrueFalse: '⚖️ Doğru/Yanlış',
      catSpotMistake: '🔍 Hata Bulma',
      catCalculation: '🔢 Problem',
      typeBadgeConceptual: 'Kavramsal Tanım',
      typeBadgeTrueFalse: 'Doğru / Yanlış Analizi',
      typeBadgeSpotMistake: 'Hatalı Adımı Bulun',
      typeBadgeCalculation: 'Uygulamalı Çözüm',
      derivationStepsTitle: 'İspat / Çözüm Adımları:',
      leitnerBoxLabel: 'Hafıza Kutusu:',
      leitnerAgain: '🔴 Tekrar (Unuttum)',
      leitnerHard: '🟡 Zorlandı',
      leitnerGood: '🟢 Kavrandı',
      selfCheckPlaceholder: 'Cevabınızı yazın (isteğe bağlı)...',
      checkAnswerBtn: 'Kontrol Et',
      clozeHint: '[ ... ] içindeki eksik terimi hatırlayın.',
    },
    ru: {
      badge: 'Коллоквиум и оценка знаний',
      title: 'Академический контроль и активное повторение',
      treatiseLabel: 'Монография:',
      quizTab: 'Контрольный опрос',
      flashcardsTab: 'Карточки повторения',
      radarTab: 'Академический радар и прогресс',
      loadingQuiz: 'Искусственный интеллект анализирует текст и составляет новые вопросы...',
      loadingCards: 'Создание карточек...',
      questionCountLabel: 'Количество вопросов:',
      difficultyLabel: 'Сложность:',
      diffEasy: '🟢 Базовый',
      diffMedium: '🟡 Средний',
      diffHard: '🔴 Сложный',
      newAiQuizBtn: 'Создать AI-тест',
      aiLiveBadge: '✨ Сгенерировано AI',
      curriculumBadge: '📚 Академический тест',
      questionOf: 'Вопрос',
      score: 'Результат:',
      newQuizBtn: 'Новый тест',
      hintPrompt: 'Нужна сократическая подсказка перед ответом?',
      hintLabel: 'Подсказка:',
      correctBannerTitle: '🎉 Отлично! Правильный ответ!',
      wrongBannerTitle: '❌ Неверный ответ: анализ причины ошибки',
      yourSelectedOption: 'Ваш выбранный вариант:',
      whyWrongLabel: 'Почему этот вариант неверный (Разбор ловушки):',
      correctSolutionLabel: 'Правильный ответ и обоснование:',
      askAiMistakeDiagnosisBtn: 'Запросить у AI анализ ошибки и совет к экзамену',
      backToLessonBtn: 'Вернуться к чтению',
      aiAnalyzingMistake: 'AI-преподаватель анализирует ошибку и ход решения...',
      aiDiagnosisTitle: 'Персональная AI-диагностика',
      typicalConfusionLabel: 'Причина ошибки (типичное заблуждение):',
      correctDerivationLabel: 'Правильный ход решения:',
      goldenExamRuleLabel: '💡 Золотое правило к экзамену:',
      askTutorExtraLabel: 'Задать дополнительный вопрос AI-преподавателю:',
      askTutorPlaceholder: "Напр.: 'Почему предел не равен 0?' или 'Объясни на аналогии'...",
      askBtn: 'Спросить',
      aiTutorReplyTitle: '🤖 Объяснение AI-преподавателя:',
      tryAgainBtn: 'Пройти заново',
      quizResultBadge: 'Результат коллоквиума',
      perfectScore: 'Великолепно! Все ответы верны! 🏆',
      completedScore: (total: number, score: number, pct: number) =>
        `Тест завершен: ${score} из ${total} правильно (${pct}%)`,
      returnToLessonBtn: 'Вернуться к тексту лекции',
      mistakesSummaryTitle: 'AI-сводка допущенных ошибок:',
      viewThisQuestion: 'Посмотреть этот вопрос →',
      yourAnswer: '❌ Ваш ответ:',
      correctAnswer: '✅ Правильный ответ:',
      explanationShort: '💡 Пояснение:',
      prevBtn: 'Назад',
      nextBtn: 'Следующий вопрос',
      cardOf: 'Карточка',
      category: 'Раздел:',
      mastered: 'Усвоено:',
      newCardsBtn: 'Новые карточки',
      promptLabel: 'Вопрос для самопроверки',
      answerLabel: 'Аналитический ответ',
      flipPrompt: 'Нажмите на карточку, чтобы перевернуть',
      showHint: 'Показать подсказку',
      hideHint: 'Скрыть',
      needsReview: 'Повторить позже',
      masteredBtn: 'Усвоено отлично',
      activeRecallBadge: 'Активное повторение (Active Recall)',
      questionCategoryLabel: 'Тип вопроса:',
      catAll: '✨ Все типы',
      catConceptual: '🧠 Концепт',
      catTrueFalse: '⚖️ Верно/Неверно',
      catSpotMistake: '🔍 Поиск ошибки',
      catCalculation: '🔢 Расчет',
      typeBadgeConceptual: 'Определение и теория',
      typeBadgeTrueFalse: 'Анализ Верно / Неверно',
      typeBadgeSpotMistake: 'Найдите ошибочный шаг',
      typeBadgeCalculation: 'Прикладная задача',
      derivationStepsTitle: 'Шаги доказательства / вывода:',
      leitnerBoxLabel: 'Интервал повторения:',
      leitnerAgain: '🔴 Забыл',
      leitnerHard: '🟡 С трудом',
      leitnerGood: '🟢 Усвоено',
      selfCheckPlaceholder: 'Напишите свой ответ (необязательно)...',
      checkAnswerBtn: 'Проверить',
      clozeHint: 'Вспомните пропущенное понятие в [ ... ].',
    },
  }[language];

  const handleRequestAiDiagnosis = async (questionIdx: number, selectedOptIdx: number) => {
    const q = questions[questionIdx];
    if (!q) return;

    setLiveDiagnostics((prev) => ({
      ...prev,
      [questionIdx]: { loading: true },
    }));

    try {
      const res = await fetch('/api/diagnose-mistake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q.question,
          selectedOption: q.options[selectedOptIdx],
          correctOption: q.options[q.correctOptionIndex],
          documentTitle: document.title,
          subject: document.subject,
          language,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setLiveDiagnostics((prev) => ({
          ...prev,
          [questionIdx]: {
            loading: false,
            whyWrong: data.whyWrong,
            whereWasTheMistake: data.whereWasTheMistake,
            correctSteps: data.correctSteps,
            examTip: data.examTip,
          },
        }));
        return;
      }
    } catch (e) {
      console.error('Diagnosis error:', e);
    }

    const fallbackWhyWrong =
      q.mistakeExplanations?.[selectedOptIdx] ||
      (language === 'en'
        ? 'This option is commonly chosen due to a quick misapplication of general definitions without checking boundary constraints.'
        : language === 'tr'
        ? 'Bu şık genellikle sınır koşulları kontrol edilmeden yapılan aceleci çıkarımlardan kaynaklanır.'
        : language === 'ru'
        ? 'Этот вариант обычно выбирается из-за невнимательности к граничным условиям задачи.'
        : 'Bu variant adətən diqqətsizlikdən və ya ilkin qaydanın tələm-tələsik tətbiqindən seçilir.');

    setLiveDiagnostics((prev) => ({
      ...prev,
      [questionIdx]: {
        loading: false,
        whyWrong: fallbackWhyWrong,
        whereWasTheMistake:
          language === 'en'
            ? 'The essential constraint or boundary singularity in the premise was overlooked.'
            : language === 'tr'
            ? 'Koşuldaki temel kısıtlama veya istisnai durum gözden kaçırıldı.'
            : language === 'ru'
            ? 'Было упущено ключевое ограничение в условии вопроса.'
            : 'Şərtdəki əsas məhdudiyyət və ya istisna halı nəzərə alınmayıb.',
        correctSteps: `${t.correctAnswer} "${q.options[q.correctOptionIndex]}". ${q.explanation}`,
        examTip:
          language === 'en'
            ? 'Read all distractors deliberately during examinations and highlight domain boundaries.'
            : language === 'tr'
            ? 'Sınavlarda tüm şıkları dikkatle okuyun ve tanım kümesi sınırlarına özellikle dikkat edin.'
            : language === 'ru'
            ? 'На экзамене внимательно проверяйте область определения и исключительные случаи.'
            : 'İmtahanda variantları tələsmədən oxuyun və istisna şərtlərini xüsusi qeyd edin.',
      },
    }));
  };

  const handleAskQuestionTutor = async (questionIdx: number) => {
    const query = questionTutorInputs[questionIdx]?.trim();
    const q = questions[questionIdx];
    if (!query || !q) return;

    setQuestionTutorReplies((prev) => ({
      ...prev,
      [questionIdx]: { loading: true },
    }));

    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            {
              role: 'user',
              content: `Tələbə test sualı üzrə izahat istəyir:\nSual: "${q.question}"\nVariantlar: ${q.options.join(', ')}\nDüzgün cavab: "${q.options[q.correctOptionIndex]}"\nTələbənin verdiyi sual: "${query}"\n\nZəhmət olmasa tələbəyə aydın, dostyana və pedaqoji şəkildə izah et.`,
            },
          ],
          teacherPersona: 'socratic',
          documentContext: document.fullText.slice(0, 3000),
          subject: document.subject,
          language,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setQuestionTutorReplies((prev) => ({
          ...prev,
          [questionIdx]: { loading: false, reply: data.reply },
        }));
        return;
      }
    } catch (e) {
      console.error('Question tutor error:', e);
    }

    setQuestionTutorReplies((prev) => ({
      ...prev,
      [questionIdx]: {
        loading: false,
        reply:
          language === 'en'
            ? 'The core of this question derives directly from the governing principles and definitions of the topic. Review the theoretical foundations of the treatise.'
            : language === 'tr'
            ? 'Bu sorunun özü dersin temel tanımındaki kısıtlamadan kaynaklanmaktadır. Konu anlatımındaki ilgili teorik bölüme göz atın.'
            : language === 'ru'
            ? 'Суть этого вопроса напрямую вытекает из базовых определений темы. Обратите внимание на теоретический раздел лекции.'
            : 'Bu sualın mahiyyəti dərsin əsas tərifindəki məhdudiyyətdən irəli gəlir. Dərsin nəzəriyyəsindəki əlaqədar hissəyə nəzər yetirin.',
      },
    }));
  };

  const handleGenerateFreshQuiz = async (
    customCount?: number,
    customDiff?: QuizDifficulty,
    customCategory?: QuestionCategoryType,
    fresh = false
  ) => {
    const targetCount = customCount || quizCount;
    const targetDiff = customDiff || quizDifficulty;
    const targetCategory = customCategory || questionCategory;
    setQuizCount(targetCount);
    setQuizDifficulty(targetDiff);
    setQuestionCategory(targetCategory);
    setQuizLoading(true);
    setSelectedAnswers({});
    setRevealedHints({});
    setCurrentQuestionIndex(0);
    setLiveDiagnostics({});
    setQuestionTutorInputs({});
    setQuestionTutorReplies({});

    try {
      const res = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: document.title,
          subject: document.subject,
          text: document.fullText,
          language,
          count: targetCount,
          difficulty: targetDiff,
          questionCategory: targetCategory,
          fresh,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.questions && data.questions.length > 0) {
          setQuestions(data.questions);
          setIsAiGenerated(Boolean(data.isAiGenerated));
          if (onUpdateDocumentQuiz && fresh) {
            onUpdateDocumentQuiz(document.id, data.questions);
          }
          setQuizToastMessage(
            language === 'en'
              ? `✨ ${data.questions.length} new AI exam questions synthesized and saved to treatise!`
              : language === 'tr'
              ? `✨ ${data.questions.length} yeni AI sınav sorusu üretildi ve eserin soru havuzu güncellendi!`
              : language === 'ru'
              ? `✨ ${data.questions.length} новых AI-вопросов составлено и сохранено в базе монографии!`
              : `✨ ${data.questions.length} yeni AI test sualı tərtib olundu və əsərin sual bazası yeniləndi!`
          );
          setTimeout(() => setQuizToastMessage(null), 4500);
          setQuizLoading(false);
          return;
        }
      }
    } catch (e) {
      console.warn('Live AI quiz generation request warning:', e);
    }

    // High-fidelity curriculum fallback
    const localizedQ = getDocumentQuiz(
      document.id,
      language,
      document.preloadedQuiz || [],
      targetCount,
      document.title,
      document.subject,
      document.fullText,
      targetDiff
    );
    setQuestions(localizedQ);
    setIsAiGenerated(false);
    if (onUpdateDocumentQuiz && fresh) {
      onUpdateDocumentQuiz(document.id, localizedQ);
    }
    if (fresh) {
      setQuizToastMessage(
        language === 'en'
          ? `✨ ${localizedQ.length} fresh curriculum questions calibrated for ${targetDiff.toUpperCase()}!`
          : language === 'tr'
          ? `✨ ${localizedQ.length} yeni müfredat sorusu ${targetDiff.toUpperCase()} seviyesine uyarlandı!`
          : language === 'ru'
          ? `✨ ${localizedQ.length} новых вопросов адаптировано под уровень ${targetDiff.toUpperCase()}!`
          : `✨ ${localizedQ.length} yeni kolokvium sualı ${targetDiff.toUpperCase()} səviyyəsinə uyğunlaşdırıldı!`
      );
      setTimeout(() => setQuizToastMessage(null), 4500);
    }
    setQuizLoading(false);
  };

  // Sync flashcards when document or language changes
  useEffect(() => {
    const localizedF = getDocumentFlashcards(document.id, language, document.preloadedFlashcards || []);
    setFlashcards(localizedF);
    setCardIndex(0);
    setIsFlipped(false);
    setShowCardHint(false);
  }, [document.id, language]);

  // Sync quiz questions when document or language changes
  useEffect(() => {
    // If an initial custom config is actively loading, let it handle the quiz
    if (initialQuizConfig?.timestamp) return;

    handleGenerateFreshQuiz(quizCount, quizDifficulty, questionCategory, false);
  }, [document.id, language]);

  // Handle incoming initialQuizConfig
  useEffect(() => {
    if (initialQuizConfig?.timestamp) {
      const targetCount = initialQuizConfig.count || quizCount;
      const targetDiff = initialQuizConfig.difficulty || quizDifficulty;
      const targetCategory = initialQuizConfig.questionCategory || questionCategory;
      setQuizCount(targetCount);
      setQuizDifficulty(targetDiff);
      setQuestionCategory(targetCategory);
      localStorage.setItem('alexandria_preferred_quiz_count', String(targetCount));
      localStorage.setItem('alexandria_preferred_quiz_diff', targetDiff);
      handleGenerateFreshQuiz(targetCount, targetDiff, targetCategory, true);
    }
  }, [initialQuizConfig?.timestamp]);

  const handleGenerateFreshFlashcards = async (customSnippet?: string) => {
    setFlashcardsLoading(true);
    setIsFlipped(false);
    setShowCardHint(false);
    setCardIndex(0);
    setTypedRecall('');
    setShowRecallVerification(false);

    const snippet = customSnippet || flashcardFocusSnippet;

    try {
      const res = await fetch('/api/generate-flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: document.title,
          subject: document.subject,
          text: document.fullText,
          language,
          focusSnippet: snippet,
        }),
      });

      if (!res.ok) throw new Error('Flashcard generation failed');
      const data = await res.json();
      if (data.flashcards && data.flashcards.length > 0) {
        setFlashcards(data.flashcards);
      }
    } catch {
      const localizedF = getDocumentFlashcards(document.id, language, document.preloadedFlashcards || []);
      setFlashcards(localizedF);
    } finally {
      setFlashcardsLoading(false);
    }
  };

  const currentQ = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(selectedAnswers).length;
  const score = Object.entries(selectedAnswers).filter(
    ([idxStr, ansIdx]) => questions[parseInt(idxStr, 10)]?.correctOptionIndex === ansIdx
  ).length;

  const currentCard = flashcards[cardIndex];

  return (
    <div className="min-h-screen pb-24 bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Editorial Header */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] pt-8 pb-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-1 font-mono">
                <span className="font-semibold text-[var(--text-primary)]">{document.subject}</span>
                <span aria-hidden="true">·</span>
                <span>{t.badge}</span>
              </div>
              <h1 className="font-serif-academic text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                {t.title}
              </h1>
              <p className="font-serif text-xs sm:text-sm text-[var(--text-secondary)] italic mt-0.5">
                {t.treatiseLabel} {document.title}
              </p>
            </div>

            {/* Segmented Mode Controls */}
            <div className="flex items-center bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg p-1 text-xs">
              <button
                onClick={() => setActiveMode('quiz')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-semibold transition-colors ${
                  activeMode === 'quiz'
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{t.quizTab}</span>
              </button>
              <button
                onClick={() => setActiveMode('flashcards')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-semibold transition-colors ${
                  activeMode === 'flashcards'
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{t.flashcardsTab}</span>
              </button>
              <button
                onClick={() => setActiveMode('radar')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md font-semibold transition-colors ${
                  activeMode === 'radar'
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Compass className="w-3.5 h-3.5 text-emerald-500" />
                <span>{t.radarTab}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className={`mx-auto px-4 sm:px-6 pt-8 ${activeMode === 'radar' ? 'max-w-5xl' : 'max-w-4xl'}`}>
        {activeMode === 'radar' && (
          <MasteryRadarChart
            metrics={radarMetrics}
            records={learningRecords}
            allDocuments={allDocuments.length > 0 ? allDocuments : [document]}
            onSelectDocument={(doc, tab) => {
              if (onSelectDocument) {
                onSelectDocument(doc, tab);
              } else if (tab === 'reader') {
                onNavigateToReader();
              }
            }}
            language={language}
          />
        )}

        {activeMode === 'quiz' && (
          <div>
            {/* Quick Test Setup Bar */}
            <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4 text-xs">
                {/* Question Count */}
                <div className="flex items-center gap-2">
                  <span className="text-[var(--text-muted)] font-semibold">{t.questionCountLabel}</span>
                  <div className="inline-flex rounded-lg bg-[var(--bg-surface-muted)] p-0.5 border border-[var(--border-subtle)]">
                    {[5, 10, 15].map((cnt) => (
                      <button
                        key={cnt}
                        onClick={() => {
                          setQuizCount(cnt);
                          localStorage.setItem('alexandria_preferred_quiz_count', String(cnt));
                          handleGenerateFreshQuiz(cnt, quizDifficulty, false);
                        }}
                        className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                          quizCount === cnt
                            ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] shadow-xs'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {cnt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Difficulty Selector */}
                <div className="flex items-center gap-2">
                  <span className="text-[var(--text-muted)] font-semibold">{t.difficultyLabel}</span>
                  <div className="inline-flex rounded-lg bg-[var(--bg-surface-muted)] p-0.5 border border-[var(--border-subtle)]">
                    {[
                      { id: 'easy' as const, label: t.diffEasy },
                      { id: 'medium' as const, label: t.diffMedium },
                      { id: 'hard' as const, label: t.diffHard },
                    ].map((d) => (
                      <button
                        key={d.id}
                        onClick={() => {
                          setQuizDifficulty(d.id);
                          localStorage.setItem('alexandria_preferred_quiz_diff', d.id);
                          handleGenerateFreshQuiz(quizCount, d.id, questionCategory, false);
                        }}
                        className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                          quizDifficulty === d.id
                            ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] shadow-xs'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pedagogical Question Category Selector */}
                <div className="flex items-center gap-2">
                  <span className="text-[var(--text-muted)] font-semibold">{t.questionCategoryLabel}</span>
                  <div className="inline-flex rounded-lg bg-[var(--bg-surface-muted)] p-0.5 border border-[var(--border-subtle)] overflow-x-auto max-w-[280px] sm:max-w-none">
                    {[
                      { id: 'all' as const, label: t.catAll },
                      { id: 'conceptual' as const, label: t.catConceptual },
                      { id: 'true_false' as const, label: t.catTrueFalse },
                      { id: 'spot_mistake' as const, label: t.catSpotMistake },
                      { id: 'calculation' as const, label: t.catCalculation },
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setQuestionCategory(cat.id);
                          handleGenerateFreshQuiz(quizCount, quizDifficulty, cat.id, false);
                        }}
                        className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all whitespace-nowrap ${
                          questionCategory === cat.id
                            ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] shadow-xs'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Enhanced AI Generation Trigger Button */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleGenerateFreshQuiz(quizCount, quizDifficulty, true)}
                  disabled={quizLoading}
                  className="px-4 py-2 bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-sm hover:shadow-md flex items-center gap-2 transition-all transform active:scale-95 group"
                >
                  <Sparkles className={`w-4 h-4 text-amber-300 ${quizLoading ? 'animate-spin' : 'group-hover:rotate-12 transition-transform'}`} />
                  <span>{t.newAiQuizBtn}</span>
                  <Zap className="w-3.5 h-3.5 opacity-75 group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>

            {/* AI Generation Notification Banner */}
            {quizToastMessage && (
              <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-blue-500/10 border border-indigo-500/30 flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-[var(--text-primary)] shadow-sm animate-fadeIn">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-5 h-5 text-indigo-500 shrink-0 animate-bounce" />
                  <span>{quizToastMessage}</span>
                </div>
                <button
                  onClick={() => setQuizToastMessage(null)}
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)] p-1 rounded-md"
                >
                  ✕
                </button>
              </div>
            )}

            {quizLoading ? (
              <div className="py-20 text-center rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-8 shadow-sm space-y-4 animate-pulse">
                <div className="w-12 h-12 rounded-full border-3 border-indigo-600 border-t-transparent animate-spin mx-auto" />
                <div className="space-y-1">
                  <h3 className="font-serif-academic text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    {t.loadingQuiz}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto">
                    {document.title} · {quizDifficulty.toUpperCase()} · {quizCount} {t.questionOf}
                  </p>
                </div>
              </div>
            ) : currentQ ? (
              <div className="space-y-6">
                {/* Progress & Meta Banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm text-xs gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-serif-academic text-sm font-bold text-[var(--text-primary)]">
                      {t.questionOf} {currentQuestionIndex + 1} / {totalQuestions}
                    </span>
                    <div className="flex items-center gap-1 overflow-x-auto py-1">
                      {questions.map((_, i) => {
                        const isAnswered = selectedAnswers[i] !== undefined;
                        const isCorrect = selectedAnswers[i] === questions[i].correctOptionIndex;
                        return (
                          <button
                            key={i}
                            onClick={() => setCurrentQuestionIndex(i)}
                            className={`w-6 h-6 rounded-md text-[11px] font-mono font-bold flex items-center justify-center transition-all ${
                              i === currentQuestionIndex
                                ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] ring-2 ring-indigo-500/50 scale-105'
                                : isAnswered
                                ? isCorrect
                                  ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                                  : 'bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/30'
                                : 'bg-[var(--bg-surface-muted)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {i + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-[var(--border-subtle)]">
                    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-mono text-[11px] font-medium">
                      {isAiGenerated ? t.aiLiveBadge : t.curriculumBadge}
                    </span>

                    <span className="text-[var(--text-muted)] font-mono">
                      {t.score} <strong className="text-[var(--text-primary)]">{score}/{answeredCount}</strong>
                    </span>
                    <button
                      onClick={() => handleGenerateFreshQuiz(quizCount, quizDifficulty, true)}
                      className="flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{t.newQuizBtn}</span>
                    </button>
                  </div>
                </div>

                {/* Question Card */}
                <div className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm">
                  {/* Question Type Badge */}
                  {currentQ.questionType && (
                    <div className="mb-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                        {currentQ.questionType === 'conceptual' && t.typeBadgeConceptual}
                        {currentQ.questionType === 'true_false' && t.typeBadgeTrueFalse}
                        {currentQ.questionType === 'spot_mistake' && t.typeBadgeSpotMistake}
                        {currentQ.questionType === 'calculation' && t.typeBadgeCalculation}
                      </span>
                    </div>
                  )}

                  <h3 className="font-serif-academic text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
                    {currentQ.question}
                  </h3>

                  {/* Code / Derivation Steps for Spot the Mistake or Mathematical Proofs */}
                  {currentQ.codeOrDerivationSteps && currentQ.codeOrDerivationSteps.length > 0 && (
                    <div className="mt-4 p-4 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] font-mono text-xs">
                      <span className="text-[var(--text-muted)] font-bold text-[11px] block mb-2 font-sans uppercase tracking-wider">
                        {t.derivationStepsTitle}
                      </span>
                      <div className="space-y-1.5">
                        {currentQ.codeOrDerivationSteps.map((step, sIdx) => (
                          <div key={sIdx} className="flex items-start gap-2 text-[var(--text-primary)]">
                            <span className="text-indigo-500 font-bold shrink-0">[{sIdx + 1}]</span>
                            <span className="leading-relaxed">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Socratic Hint */}
                  <div className="mt-4">
                    {revealedHints[currentQuestionIndex] ? (
                      <div className="p-3.5 rounded-xl bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] flex items-start gap-2.5 animate-fade-in">
                        <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-[var(--text-primary)]">{t.hintLabel} </span>
                          <span className="font-serif">{currentQ.conceptualHint}</span>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() =>
                          setRevealedHints((prev) => ({ ...prev, [currentQuestionIndex]: true }))
                        }
                        className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium transition-colors"
                      >
                        <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                        <span>{t.hintPrompt}</span>
                      </button>
                    )}
                  </div>

                  {/* Options */}
                  <div className="mt-6 space-y-3.5">
                    {currentQ.options.map((option, optIdx) => {
                      const isAnswered = selectedAnswers[currentQuestionIndex] !== undefined;
                      const isSelected = selectedAnswers[currentQuestionIndex] === optIdx;
                      const isCorrect = optIdx === currentQ.correctOptionIndex;

                      let buttonClass = 'bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)] border-2 border-[var(--border-subtle)] hover:border-indigo-500/50 text-[var(--text-primary)] shadow-2xs';
                      let badgeClass = 'border-2 border-[var(--border-strong)] bg-[var(--bg-surface-muted)] text-[var(--text-primary)] group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600';
                      let textClass = 'text-[var(--text-primary)] font-medium';

                      if (isAnswered) {
                        if (isCorrect) {
                          buttonClass = 'bg-emerald-100/90 dark:bg-emerald-950/60 border-2 border-emerald-600 text-emerald-950 dark:text-emerald-100 shadow-sm';
                          badgeClass = 'bg-emerald-600 text-white border-2 border-emerald-600 font-bold';
                          textClass = 'text-emerald-950 dark:text-emerald-100 font-bold';
                        } else if (isSelected && !isCorrect) {
                          buttonClass = 'bg-rose-100/90 dark:bg-rose-950/60 border-2 border-rose-600 text-rose-950 dark:text-rose-100 shadow-sm';
                          badgeClass = 'bg-rose-600 text-white border-2 border-rose-600 font-bold';
                          textClass = 'text-rose-950 dark:text-rose-100 font-bold';
                        } else {
                          buttonClass = 'border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--text-primary)] opacity-75';
                          badgeClass = 'border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold';
                          textClass = 'text-[var(--text-primary)] font-medium';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isAnswered}
                          onClick={() => {
                            const newAnswers = {
                              ...selectedAnswers,
                              [currentQuestionIndex]: optIdx,
                            };
                            setSelectedAnswers(newAnswers);
                            const answeredCount = Object.keys(newAnswers).length;
                            const newScore = Object.entries(newAnswers).filter(
                              ([idxStr, ansIdx]) => questions[parseInt(idxStr, 10)]?.correctOptionIndex === ansIdx
                            ).length;
                            recordQuizAttempt(document.id, document.title, document.subject, newScore, answeredCount);

                            // If wrong, automatically invoke AI diagnosis!
                            if (optIdx !== currentQ.correctOptionIndex) {
                              handleRequestAiDiagnosis(currentQuestionIndex, optIdx);
                            }
                          }}
                          className={`w-full text-left p-4 sm:p-5 rounded-2xl flex items-start justify-between gap-3.5 transition-all group cursor-pointer ${buttonClass}`}
                        >
                          <div className="flex items-start gap-3.5 flex-1">
                            <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-mono shrink-0 mt-0.5 font-bold transition-colors shadow-2xs ${badgeClass}`}>
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span className={`text-sm sm:text-base leading-relaxed break-words flex-1 ${textClass}`}>
                              {option}
                            </span>
                          </div>

                          {isAnswered && (
                            <span className="shrink-0 mt-1">
                              {isCorrect ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                              ) : isSelected ? (
                                <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                              ) : null}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation & AI Mistake Diagnosis after answer */}
                  {selectedAnswers[currentQuestionIndex] !== undefined && (
                    <div className="mt-6 space-y-4 animate-fade-in">
                      {selectedAnswers[currentQuestionIndex] === currentQ.correctOptionIndex ? (
                        <div className="p-5 rounded-2xl bg-emerald-500/10 border-2 border-emerald-500/35 text-xs text-[var(--text-primary)] flex items-start gap-3.5 shadow-2xs">
                          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                          <div className="space-y-1.5">
                            <strong className="font-bold text-base block text-emerald-700 dark:text-emerald-300">
                              {t.correctBannerTitle}
                            </strong>
                            <p className="leading-relaxed text-sm text-[var(--text-primary)] font-medium">
                              {currentQ.explanation}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="p-5 sm:p-6 rounded-2xl bg-rose-500/10 border-2 border-rose-500/35 text-xs space-y-4 shadow-sm">
                          <div className="flex items-start gap-3.5">
                            <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
                            <div className="flex-1 space-y-3">
                              <div>
                                <strong className="font-bold text-base text-rose-700 dark:text-rose-400 block mb-1">
                                  {t.wrongBannerTitle}
                                </strong>
                                <p className="text-sm text-[var(--text-primary)] leading-relaxed font-medium">
                                  {t.yourSelectedOption} <span className="font-bold text-rose-800 dark:text-rose-200 bg-rose-500/20 px-2 py-0.5 rounded-lg inline-block my-0.5">"{currentQ.options[selectedAnswers[currentQuestionIndex]]}"</span>
                                </p>
                              </div>

                              {/* Preloaded Specific Mistake Diagnosis */}
                              {currentQ.mistakeExplanations?.[selectedAnswers[currentQuestionIndex]] ? (
                                <div className="p-4 rounded-xl bg-[var(--bg-surface)] border-2 border-amber-500/40 text-xs text-[var(--text-primary)] space-y-1.5 shadow-2xs">
                                  <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-400 uppercase tracking-wider text-xs">
                                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                                    <span>{t.whyWrongLabel}</span>
                                  </div>
                                  <p className="leading-relaxed text-xs sm:text-sm text-[var(--text-primary)] font-medium">
                                    {currentQ.mistakeExplanations[selectedAnswers[currentQuestionIndex]]}
                                  </p>
                                </div>
                              ) : null}

                              {/* Correct Option and Logic */}
                              <div className="p-4 rounded-xl bg-[var(--bg-surface)] border-2 border-emerald-500/40 text-xs text-[var(--text-primary)] space-y-1.5 shadow-2xs">
                                <div className="flex items-center gap-1.5 font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider text-xs">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                  <span>{t.correctSolutionLabel}</span>
                                </div>
                                <p className="font-bold text-sm sm:text-base text-emerald-800 dark:text-emerald-300">
                                  {currentQ.options[currentQ.correctOptionIndex]}
                                </p>
                                <p className="leading-relaxed text-xs sm:text-sm text-[var(--text-primary)] font-medium">
                                  {currentQ.explanation}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Live Deep AI Diagnosis Action / Result */}
                          {(() => {
                            const diag = liveDiagnostics[currentQuestionIndex];
                            if (!diag) {
                              return (
                                <div className="pt-3 border-t border-rose-500/20 flex flex-wrap items-center justify-between gap-2">
                                  <button
                                    onClick={() => handleRequestAiDiagnosis(currentQuestionIndex, selectedAnswers[currentQuestionIndex])}
                                    className="px-4 py-2.5 rounded-xl bg-[var(--text-primary)] text-[var(--accent-contrast)] hover:opacity-90 font-bold text-xs flex items-center gap-2 shadow-xs transition-opacity"
                                  >
                                    <Sparkles className="w-4 h-4 text-amber-300" />
                                    <span>{t.askAiMistakeDiagnosisBtn}</span>
                                  </button>
                                  <button
                                    onClick={() => onNavigateToReader()}
                                    className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                                  >
                                    <BookOpen className="w-3.5 h-3.5" />
                                    <span>{t.backToLessonBtn}</span>
                                  </button>
                                </div>
                              );
                            }

                            if (diag.loading) {
                              return (
                                <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center gap-2.5 text-xs text-[var(--text-secondary)]">
                                  <span className="w-4 h-4 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
                                  <span>{t.aiAnalyzingMistake}</span>
                                </div>
                              );
                            }

                            return (
                              <div className="p-5 rounded-2xl bg-[var(--bg-surface)] border-2 border-indigo-500/40 text-xs space-y-3 animate-fade-in shadow-sm">
                                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider font-mono">
                                  <Sparkles className="w-4 h-4 text-indigo-500" />
                                  <span>{t.aiDiagnosisTitle}</span>
                                </div>
                                <div className="space-y-2.5 text-[var(--text-primary)]">
                                  <div>
                                    <strong className="text-[var(--text-secondary)] block text-xs font-bold mb-0.5">{t.typicalConfusionLabel}</strong>
                                    <p className="leading-relaxed text-xs sm:text-sm text-[var(--text-primary)] font-medium">{diag.whyWrong}</p>
                                  </div>
                                  <div>
                                    <strong className="text-[var(--text-secondary)] block text-xs font-bold mb-0.5">{t.correctDerivationLabel}</strong>
                                    <p className="leading-relaxed text-xs sm:text-sm text-[var(--text-primary)] font-medium">{diag.correctSteps}</p>
                                  </div>
                                  {diag.examTip && (
                                    <div className="p-3.5 rounded-xl bg-amber-500/20 border-2 border-amber-500/40 text-[var(--text-primary)] space-y-1">
                                      <strong className="block text-xs font-bold text-amber-800 dark:text-amber-300">{t.goldenExamRuleLabel}</strong>
                                      <span className="text-xs sm:text-sm leading-relaxed font-semibold block text-[var(--text-primary)]">{diag.examTip}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })()}

                          {/* Direct Question-Level AI Tutor Interactive Q&A Input */}
                          <div className="mt-3 pt-3 border-t border-rose-500/20 space-y-2">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>{t.askTutorExtraLabel}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={questionTutorInputs[currentQuestionIndex] || ''}
                                onChange={(e) =>
                                  setQuestionTutorInputs((prev) => ({
                                    ...prev,
                                    [currentQuestionIndex]: e.target.value,
                                  }))
                                }
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleAskQuestionTutor(currentQuestionIndex);
                                }}
                                placeholder={t.askTutorPlaceholder}
                                className="flex-1 px-3 py-2 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-lg text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-indigo-500"
                              />
                              <button
                                onClick={() => handleAskQuestionTutor(currentQuestionIndex)}
                                disabled={questionTutorReplies[currentQuestionIndex]?.loading || !questionTutorInputs[currentQuestionIndex]?.trim()}
                                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg text-xs font-semibold flex items-center gap-1 shadow-xs transition-colors"
                              >
                                {questionTutorReplies[currentQuestionIndex]?.loading ? (
                                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent animate-spin rounded-full" />
                                ) : (
                                  <span>{t.askBtn}</span>
                                )}
                              </button>
                            </div>

                            {questionTutorReplies[currentQuestionIndex]?.reply && (
                              <div className="p-3 rounded-lg bg-[var(--bg-surface)] border border-indigo-500/25 text-xs text-[var(--text-primary)] leading-relaxed space-y-1 animate-fade-in shadow-xs">
                                <strong className="text-indigo-600 dark:text-indigo-400 block text-[11px] font-bold">{t.aiTutorReplyTitle}</strong>
                                <p className="whitespace-pre-wrap">{questionTutorReplies[currentQuestionIndex].reply}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Pagination */}
                  <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex items-center justify-between">
                    <button
                      onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                      disabled={currentQuestionIndex === 0}
                      className="px-3.5 py-1.5 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)] disabled:opacity-30 text-xs font-medium text-[var(--text-secondary)] flex items-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>{t.prevBtn}</span>
                    </button>

                    <div className="flex items-center gap-2">
                      {currentQuestionIndex < totalQuestions - 1 ? (
                        <button
                          onClick={() =>
                            setCurrentQuestionIndex(Math.min(totalQuestions - 1, currentQuestionIndex + 1))
                          }
                          className="px-4 py-1.5 rounded-lg bg-[var(--text-primary)] text-[var(--accent-contrast)] hover:opacity-90 text-xs font-semibold flex items-center gap-1"
                        >
                          <span>{t.nextBtn}</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleGenerateFreshQuiz(quizCount, quizDifficulty, true)}
                          className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>{t.tryAgainBtn}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Final Review & Mistakes Summary when all questions are answered */}
                {answeredCount === totalQuestions && (
                  <div className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-sm space-y-4 animate-fade-in">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] mb-1">
                          <Award className="w-4 h-4 text-emerald-500" />
                          <span>{t.quizResultBadge}</span>
                        </div>
                        <h4 className="font-serif-academic text-xl font-bold text-[var(--text-primary)]">
                          {score === totalQuestions
                            ? t.perfectScore
                            : t.completedScore(totalQuestions, score, Math.round((score / totalQuestions) * 100))}
                        </h4>
                      </div>
                      <button
                        onClick={onNavigateToReader}
                        className="self-start sm:self-center px-3.5 py-2 rounded-lg bg-[var(--bg-surface-muted)] hover:bg-[var(--text-primary)] hover:text-[var(--accent-contrast)] border border-[var(--border-subtle)] text-xs font-semibold transition-colors flex items-center gap-1.5"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>{t.returnToLessonBtn}</span>
                      </button>
                    </div>

                    {/* Mistakes List */}
                    {score < totalQuestions && (
                      <div className="space-y-3 pt-2">
                        <span className="font-serif-academic font-bold text-sm text-rose-600 dark:text-rose-400 block flex items-center gap-1.5">
                          <AlertTriangle className="w-4 h-4" />
                          {t.mistakesSummaryTitle}
                        </span>
                        {questions.map((q, idx) => {
                          const ans = selectedAnswers[idx];
                          if (ans === undefined || ans === q.correctOptionIndex) return null;
                          return (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl bg-[var(--bg-surface-muted)] border border-rose-500/20 text-xs space-y-1.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-[var(--text-primary)]">
                                  {t.questionOf} {idx + 1}: {q.question}
                                </span>
                                <button
                                  onClick={() => setCurrentQuestionIndex(idx)}
                                  className="text-[11px] text-indigo-500 hover:underline font-semibold"
                                >
                                  {t.viewThisQuestion}
                                </button>
                              </div>
                              <p className="text-rose-600 dark:text-rose-400">
                                {t.yourAnswer} <strong>{q.options[ans]}</strong>
                              </p>
                              <p className="text-emerald-600 dark:text-emerald-400">
                                {t.correctAnswer} <strong>{q.options[q.correctOptionIndex]}</strong>
                              </p>
                              <p className="text-[var(--text-secondary)] leading-relaxed italic">
                                {t.explanationShort} {q.explanation}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : null}
          </div>
        )}

        {activeMode === 'flashcards' && (
          <div>
            {flashcardsLoading ? (
              <div className="py-24 text-center">
                <div className="w-8 h-8 rounded-full border-2 border-[var(--text-primary)] border-t-transparent animate-spin mx-auto mb-4" />
                <h3 className="font-serif-academic text-base font-bold text-[var(--text-primary)]">
                  {t.loadingCards}
                </h3>
              </div>
            ) : currentCard ? (
              <div className="space-y-6">
                {/* Focus Snippet Flashcard Generator Bar */}
                <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center gap-3">
                  <div className="flex-1 w-full">
                    <input
                      type="text"
                      value={flashcardFocusSnippet}
                      onChange={(e) => setFlashcardFocusSnippet(e.target.value)}
                      placeholder={
                        language === 'en'
                          ? 'Focus topic or paste text snippet (optional)...'
                          : language === 'tr'
                          ? 'Odak konusu veya metin parçası yapıştırın (isteğe bağlı)...'
                          : language === 'ru'
                          ? 'Фокусная тема или фрагмент текста (необязательно)...'
                          : 'Fokus mövzu və ya mətndən fraqment yapışdırın (istəyə görə)...'
                      }
                      className="w-full px-3 py-1.5 text-xs bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <button
                    onClick={() => handleGenerateFreshFlashcards(flashcardFocusSnippet)}
                    disabled={flashcardsLoading}
                    className="w-full sm:w-auto px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t.newCardsBtn}</span>
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-mono">
                  <div className="flex items-center gap-2">
                    <span>
                      {t.cardOf} {cardIndex + 1} / {flashcards.length} · {t.category} <strong className="text-[var(--text-primary)]">{currentCard.category}</strong>
                    </span>
                    {currentCard.cardType && (
                      <span className="px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold uppercase text-[10px]">
                        {currentCard.cardType}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span>
                      {t.mastered} {Object.values(masteredCards).filter(Boolean).length}/{flashcards.length}
                    </span>
                    <button
                      onClick={() => handleGenerateFreshFlashcards()}
                      className="flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{t.newCardsBtn}</span>
                    </button>
                  </div>
                </div>

                {/* Flip Flashcard */}
                <div
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="cursor-pointer min-h-[300px] sm:min-h-[340px] rounded-xl p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--text-muted)] shadow-sm flex flex-col justify-between transition-colors text-[var(--text-primary)]"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[var(--text-muted)] uppercase tracking-widest text-[11px]">
                      {isFlipped ? t.answerLabel : t.promptLabel}
                    </span>
                    <span className="text-[var(--text-muted)] text-[11px]">
                      {t.flipPrompt}
                    </span>
                  </div>

                  <div className="my-auto text-center py-6">
                    {isFlipped ? (
                      <div className="space-y-3">
                        <p className="font-serif text-base sm:text-lg text-[var(--text-primary)] leading-relaxed">
                          {currentCard.back}
                        </p>
                        {currentCard.clozeTarget && (
                          <div className="inline-block mt-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-mono text-xs font-semibold">
                            🎯 {currentCard.clozeTarget}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <p className="font-serif-academic text-lg sm:text-2xl text-[var(--text-primary)] font-bold leading-relaxed">
                          {currentCard.front}
                        </p>
                        {currentCard.cardType === 'cloze' && (
                          <p className="text-xs text-indigo-500 font-sans italic">
                            {t.clozeHint}
                          </p>
                        )}
                        {showCardHint && (
                          <div className="mt-3 p-3 rounded-lg bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] font-serif inline-block">
                            {t.hintLabel} {currentCard.hint}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)] pt-4 border-t border-[var(--border-subtle)]">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowCardHint(!showCardHint);
                      }}
                      className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center gap-1 font-medium"
                    >
                      <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                      <span>{showCardHint ? t.hideHint : t.showHint}</span>
                    </button>
                    <span className="font-mono text-[11px]">{t.activeRecallBadge}</span>
                  </div>
                </div>

                {/* Interactive Self-Check Typing Field */}
                {!isFlipped && (
                  <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center gap-2">
                    <input
                      type="text"
                      value={typedRecall}
                      onChange={(e) => setTypedRecall(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          setIsFlipped(true);
                          setShowRecallVerification(true);
                        }
                      }}
                      placeholder={t.selfCheckPlaceholder}
                      className="flex-1 text-xs bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                    <button
                      onClick={() => {
                        setIsFlipped(true);
                        setShowRecallVerification(true);
                      }}
                      className="px-3.5 py-2 rounded-lg bg-[var(--text-primary)] text-[var(--accent-contrast)] text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                      {t.checkAnswerBtn}
                    </button>
                  </div>
                )}

                {/* Show Typed Recall Comparison when flipped */}
                {isFlipped && showRecallVerification && typedRecall.trim() && (
                  <div className="p-3.5 rounded-xl bg-[var(--bg-surface-muted)] border border-indigo-500/20 text-xs flex flex-col gap-1">
                    <span className="font-semibold text-[var(--text-muted)] font-mono uppercase text-[10px]">
                      {language === 'en' ? 'Your recall input:' : language === 'tr' ? 'Girdiğiniz hatırlama cevabı:' : language === 'ru' ? 'Ваш ответ:' : 'Daxil etdiyiniz cavab:'}
                    </span>
                    <span className="font-mono text-[var(--text-primary)] bg-[var(--bg-surface)] p-2 rounded border border-[var(--border-subtle)]">
                      {typedRecall}
                    </span>
                  </div>
                )}

                {/* Leitner Spaced Repetition 3-Tier Rating */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {/* Again / Forgot */}
                    <button
                      onClick={() => {
                        setMasteredCards((prev) => ({ ...prev, [currentCard.id]: false }));
                        setIsFlipped(false);
                        setShowCardHint(false);
                        setTypedRecall('');
                        setShowRecallVerification(false);
                        if (cardIndex < flashcards.length - 1) setCardIndex(cardIndex + 1);
                      }}
                      className="px-3.5 py-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/30 text-xs font-semibold transition-colors"
                    >
                      {t.leitnerAgain}
                    </button>
                    {/* Hard */}
                    <button
                      onClick={() => {
                        setIsFlipped(false);
                        setShowCardHint(false);
                        setTypedRecall('');
                        setShowRecallVerification(false);
                        if (cardIndex < flashcards.length - 1) setCardIndex(cardIndex + 1);
                      }}
                      className="px-3.5 py-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30 text-xs font-semibold transition-colors"
                    >
                      {t.leitnerHard}
                    </button>
                    {/* Mastered / Good */}
                    <button
                      onClick={() => {
                        const next = { ...masteredCards, [currentCard.id]: true };
                        setMasteredCards(next);
                        setIsFlipped(false);
                        setShowCardHint(false);
                        setTypedRecall('');
                        setShowRecallVerification(false);
                        const totalMastered = Object.values(next).filter(Boolean).length;
                        recordFlashcardMastery(document.id, document.title, document.subject, totalMastered);
                        if (cardIndex < flashcards.length - 1) setCardIndex(cardIndex + 1);
                      }}
                      className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors"
                    >
                      {t.leitnerGood}
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setIsFlipped(false);
                        setShowCardHint(false);
                        setCardIndex(Math.max(0, cardIndex - 1));
                      }}
                      disabled={cardIndex === 0}
                      className="p-2 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)] disabled:opacity-30 text-[var(--text-secondary)]"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        setIsFlipped(false);
                        setShowCardHint(false);
                        setCardIndex(Math.min(flashcards.length - 1, cardIndex + 1));
                      }}
                      disabled={cardIndex === flashcards.length - 1}
                      className="p-2 rounded-lg bg-[var(--text-primary)] text-[var(--accent-contrast)] hover:opacity-90 disabled:opacity-30"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};
