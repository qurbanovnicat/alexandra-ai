import { AcademicSubject, AcademicDocument } from '../types/academic';
import { addUserScholarXP } from '../data/universityLeague';

export interface QuizScoreRecord {
  score: number;
  total: number;
  percent: number;
  date: string;
}

export interface DocumentStudyRecord {
  docId: string;
  title: string;
  subject: AcademicSubject;
  secondsSpent: number;
  lastStudiedTimestamp: number;
  quizScores: QuizScoreRecord[];
  flashcardsMasteredCount: number;
  bestQuizScorePercent: number;
}

export interface SubjectRadarMetric {
  subject: AcademicSubject;
  shortLabel: string;
  totalSeconds: number;
  formattedTime: string;
  timeScore: number; // 0-100 (normalized study commitment)
  masteryScore: number; // 0-100 (quiz accuracy & concept retention)
  compositeScore: number; // 0-100 (academic readiness)
  status: 'strength' | 'developing' | 'weakness' | 'unexplored';
  documentsCount: number;
  studiedDocumentsCount: number;
  recommendedDocId?: string;
  strengthHighlight: string;
  weaknessInsight: string;
  recommendedAction: string;
}

const STORAGE_KEY = 'alexandria_learning_progress';
export const PROGRESS_UPDATED_EVENT = 'alexandria_progress_updated';

// Realistic initial seed data for demonstration and instant value
const INITIAL_SEED_DATA: Record<string, DocumentStudyRecord> = {
  'quantum-superposition': {
    docId: 'quantum-superposition',
    title: 'Quantum Mechanics: State Vectors, Superposition & The Measurement Dilemma',
    subject: 'Quantum & Physics',
    secondsSpent: 2840, // ~47 minutes
    lastStudiedTimestamp: Date.now() - 3600000 * 2,
    quizScores: [
      { score: 4, total: 4, percent: 100, date: new Date(Date.now() - 86400000).toISOString() },
      { score: 3, total: 4, percent: 75, date: new Date(Date.now() - 3600000 * 5).toISOString() },
    ],
    flashcardsMasteredCount: 3,
    bestQuizScorePercent: 92,
  },
  'real-analysis-continuity': {
    docId: 'real-analysis-continuity',
    title: 'Real Analysis: The Epsilon-Delta Limit, Uniform Continuity & Compactness',
    subject: 'Pure & Applied Mathematics',
    secondsSpent: 1850, // ~30 minutes
    lastStudiedTimestamp: Date.now() - 3600000 * 14,
    quizScores: [
      { score: 2, total: 4, percent: 50, date: new Date(Date.now() - 86400000 * 2).toISOString() },
    ],
    flashcardsMasteredCount: 1,
    bestQuizScorePercent: 50, // Flagged as clear weakness/challenge area!
  },
  'ai-transformer-attention': {
    docId: 'ai-transformer-attention',
    title: 'Transformer Architectures: Scaled Dot-Product Attention & Representation Spaces',
    subject: 'AI & Computer Science',
    secondsSpent: 3480, // ~58 minutes
    lastStudiedTimestamp: Date.now() - 3600000 * 4,
    quizScores: [
      { score: 4, total: 4, percent: 100, date: new Date(Date.now() - 86400000).toISOString() },
    ],
    flashcardsMasteredCount: 4,
    bestQuizScorePercent: 95, // Flagged as primary strength!
  },
  'crispr-cas9-genetics': {
    docId: 'crispr-cas9-genetics',
    title: 'Molecular Genetics: The CRISPR-Cas9 Endonuclease Mechanism & Base Editing',
    subject: 'Biomedical & Genetics',
    secondsSpent: 1200, // ~20 minutes
    lastStudiedTimestamp: Date.now() - 3600000 * 26,
    quizScores: [
      { score: 3, total: 4, percent: 75, date: new Date(Date.now() - 86400000 * 3).toISOString() },
    ],
    flashcardsMasteredCount: 2,
    bestQuizScorePercent: 75,
  },
  'game-theory-nash-equilibrium': {
    docId: 'game-theory-nash-equilibrium',
    title: 'Microeconomics & Game Theory: Nash Equilibrium in Mixed Strategies & Signaling',
    subject: 'Economics & Game Theory',
    secondsSpent: 320, // ~5 minutes (insufficient study time!)
    lastStudiedTimestamp: Date.now() - 3600000 * 48,
    quizScores: [
      { score: 1, total: 4, percent: 25, date: new Date(Date.now() - 86400000 * 4).toISOString() },
    ],
    flashcardsMasteredCount: 0,
    bestQuizScorePercent: 30, // Flagged as high-priority gap!
  },
};

export function getLearningProgress(): Record<string, DocumentStudyRecord> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && Object.keys(parsed).length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Error reading learning progress:', e);
  }
  // Store default seed initially
  saveLearningProgress(INITIAL_SEED_DATA);
  return INITIAL_SEED_DATA;
}

export function saveLearningProgress(progress: Record<string, DocumentStudyRecord>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(PROGRESS_UPDATED_EVENT));
    }
  } catch (e) {
    console.error('Error saving learning progress:', e);
  }
}

export function logDocumentTime(
  docId: string,
  title: string,
  subject: AcademicSubject,
  additionalSeconds: number
) {
  if (additionalSeconds <= 0) return;
  const current = getLearningProgress();
  const existing = current[docId] || {
    docId,
    title,
    subject,
    secondsSpent: 0,
    lastStudiedTimestamp: Date.now(),
    quizScores: [],
    flashcardsMasteredCount: 0,
    bestQuizScorePercent: 0,
  };

  existing.secondsSpent += additionalSeconds;
  existing.lastStudiedTimestamp = Date.now();
  existing.title = title || existing.title;
  existing.subject = subject || existing.subject;

  current[docId] = existing;
  saveLearningProgress(current);

  // Award ~10 XP per 60 seconds of focused study
  const xpEarned = Math.max(1, Math.round((additionalSeconds / 60) * 10));
  addUserScholarXP(xpEarned);
}

export function recordQuizAttempt(
  docId: string,
  title: string,
  subject: AcademicSubject,
  score: number,
  total: number
) {
  if (total <= 0) return;
  const current = getLearningProgress();
  const existing = current[docId] || {
    docId,
    title,
    subject,
    secondsSpent: 0,
    lastStudiedTimestamp: Date.now(),
    quizScores: [],
    flashcardsMasteredCount: 0,
    bestQuizScorePercent: 0,
  };

  const percent = Math.round((score / total) * 100);
  existing.quizScores.push({
    score,
    total,
    percent,
    date: new Date().toISOString(),
  });

  existing.bestQuizScorePercent = Math.max(existing.bestQuizScorePercent, percent);
  existing.lastStudiedTimestamp = Date.now();

  current[docId] = existing;
  saveLearningProgress(current);

  // Award 50 XP bonus for completing quiz + score multiplier
  addUserScholarXP(50 + score * 15);
}

export function recordFlashcardMastery(
  docId: string,
  title: string,
  subject: AcademicSubject,
  masteredCount: number
) {
  const current = getLearningProgress();
  const existing = current[docId] || {
    docId,
    title,
    subject,
    secondsSpent: 0,
    lastStudiedTimestamp: Date.now(),
    quizScores: [],
    flashcardsMasteredCount: 0,
    bestQuizScorePercent: 0,
  };

  existing.flashcardsMasteredCount = Math.max(existing.flashcardsMasteredCount, masteredCount);
  existing.lastStudiedTimestamp = Date.now();

  current[docId] = existing;
  saveLearningProgress(current);

  // Award 25 XP per flashcard mastered
  addUserScholarXP(25 * Math.max(1, masteredCount));
}

export function formatStudyTime(
  totalSeconds: number,
  lang: 'az' | 'en' | 'tr' | 'ru' = 'az'
): string {
  const minutes = Math.floor(totalSeconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  const remainingSeconds = totalSeconds % 60;

  if (hours > 0) {
    if (lang === 'az') return `${hours} saat ${remainingMinutes} dəq`;
    if (lang === 'en') return `${hours}h ${remainingMinutes}m`;
    if (lang === 'tr') return `${hours} sa ${remainingMinutes} dk`;
    return `${hours} ч ${remainingMinutes} мин`;
  }

  if (minutes > 0) {
    if (lang === 'az') return `${minutes} dəq ${remainingSeconds} san`;
    if (lang === 'en') return `${minutes}m ${remainingSeconds}s`;
    if (lang === 'tr') return `${minutes} dk ${remainingSeconds} sn`;
    return `${minutes} мин ${remainingSeconds} с`;
  }

  if (lang === 'az') return `${remainingSeconds} saniyə`;
  if (lang === 'en') return `${remainingSeconds} seconds`;
  if (lang === 'tr') return `${remainingSeconds} saniye`;
  return `${remainingSeconds} сек`;
}

// 6 Fundamental Disciplines for the Radar Chart
export const RADAR_DISCIPLINES: {
  subject: AcademicSubject;
  shortLabels: Record<'az' | 'en' | 'tr' | 'ru', string>;
  benchmarkMinutes: number; // reference for 100% time dedication
}[] = [
  {
    subject: 'Quantum & Physics',
    shortLabels: {
      az: 'Kvant & Fizika',
      en: 'Quantum & Physics',
      tr: 'Kuantum & Fizik',
      ru: 'Кванты и Физика',
    },
    benchmarkMinutes: 45,
  },
  {
    subject: 'Pure & Applied Mathematics',
    shortLabels: {
      az: 'Riyazi Analiz',
      en: 'Mathematics',
      tr: 'Matematik Analiz',
      ru: 'Математика',
    },
    benchmarkMinutes: 50,
  },
  {
    subject: 'AI & Computer Science',
    shortLabels: {
      az: 'Süni İntellekt & Kompüter',
      en: 'AI & CompSci',
      tr: 'Yapay Zeka & Bilişim',
      ru: 'ИИ и Информатика',
    },
    benchmarkMinutes: 50,
  },
  {
    subject: 'Biomedical & Genetics',
    shortLabels: {
      az: 'Biomedisina & Genetika',
      en: 'Biomed & Genetics',
      tr: 'Biyomedikal & Genetik',
      ru: 'Биомедицина и Генетика',
    },
    benchmarkMinutes: 40,
  },
  {
    subject: 'Economics & Game Theory',
    shortLabels: {
      az: 'Oyunlar Nəzəriyyəsi & İqtisadiyyat',
      en: 'Game Theory & Econ',
      tr: 'Oyun Teorisi & İktisat',
      ru: 'Теория Игр и Экономика',
    },
    benchmarkMinutes: 40,
  },
  {
    subject: 'Philosophy & Logic',
    shortLabels: {
      az: 'Elm Fəlsəfəsi & Məntiq',
      en: 'Philosophy & Logic',
      tr: 'Felsefe & Mantık',
      ru: 'Философия и Логика',
    },
    benchmarkMinutes: 35,
  },
];

export function calculateSubjectRadarMetrics(
  allDocs: AcademicDocument[],
  progress: Record<string, DocumentStudyRecord>,
  lang: 'az' | 'en' | 'tr' | 'ru'
): SubjectRadarMetric[] {
  return RADAR_DISCIPLINES.map((discipline) => {
    const docsInSubject = allDocs.filter((d) => d.subject === discipline.subject);
    const docIds = docsInSubject.map((d) => d.id);

    // Sum time spent across documents of this subject
    let totalSeconds = 0;
    let totalQuizScoresSum = 0;
    let quizAttemptsCount = 0;
    let studiedCount = 0;
    let bestScores: number[] = [];

    // Also include any progress records matching this subject even if custom
    Object.values(progress).forEach((rec) => {
      if (rec.subject === discipline.subject) {
        totalSeconds += rec.secondsSpent || 0;
        if (rec.secondsSpent > 60) studiedCount++;
        if (rec.bestQuizScorePercent > 0) {
          bestScores.push(rec.bestQuizScorePercent);
        }
        if (rec.quizScores && rec.quizScores.length > 0) {
          rec.quizScores.forEach((q) => {
            totalQuizScoresSum += q.percent;
            quizAttemptsCount++;
          });
        }
      }
    });

    const benchmarkSeconds = discipline.benchmarkMinutes * 60;
    // Time score 0-100 (capped at 100)
    const timeScore = Math.min(100, Math.round((totalSeconds / benchmarkSeconds) * 100));

    // Mastery score 0-100
    let masteryScore = 0;
    if (bestScores.length > 0) {
      const avgBest = bestScores.reduce((a, b) => a + b, 0) / bestScores.length;
      masteryScore = Math.round(avgBest);
    } else if (totalSeconds > 600) {
      // If student read extensively but haven't taken a quiz yet, give partial base comprehension credit
      masteryScore = Math.min(65, Math.round((totalSeconds / 1800) * 60));
    }

    // Composite readiness score
    const compositeScore = Math.round(timeScore * 0.4 + masteryScore * 0.6);

    // Classify Status
    let status: 'strength' | 'developing' | 'weakness' | 'unexplored' = 'unexplored';
    if (totalSeconds < 180 && masteryScore === 0) {
      status = 'unexplored';
    } else if (masteryScore >= 80 && timeScore >= 40) {
      status = 'strength';
    } else if (masteryScore < 60 && (timeScore >= 25 || quizAttemptsCount > 0)) {
      status = 'weakness';
    } else {
      status = 'developing';
    }

    // Recommend doc needing attention
    const candidateDoc =
      docsInSubject.find((d) => {
        const p = progress[d.id];
        return !p || p.bestQuizScorePercent < 70 || p.secondsSpent < 300;
      }) || docsInSubject[0];

    const shortLabel = discipline.shortLabels[lang] || discipline.shortLabels.az;

    // Localized analytical feedback
    let strengthHighlight = '';
    let weaknessInsight = '';
    let recommendedAction = '';

    if (lang === 'az') {
      if (status === 'strength') {
        strengthHighlight = `Yüksək qavrama (${masteryScore}%) və ${formatStudyTime(totalSeconds, lang)} dərin mütaliə. Konseptual prinsiplər möhkəmdir.`;
        weaknessInsight = 'Boşluq müşahidə olunmur. Qabaqcıl tədqiqat və dissertasiya səviyyəsinə keçid tövsiyə edilir.';
        recommendedAction = 'Bilikləri kolokvium sınaqları ilə aktiv saxlamaq.';
      } else if (status === 'weakness') {
        strengthHighlight = `Müəyyən mütaliə vaxtı ayrılıb (${formatStudyTime(totalSeconds, lang)}).`;
        weaknessInsight = `Kolokvium qavrama balı zəifdir (${masteryScore}%). Əsas teoremlər və kvantor çıxarışlarında qarışıqlıq var.`;
        recommendedAction = candidateDoc
          ? `"${candidateDoc.title.slice(0, 45)}..." traktatını təkrar oxuyub AI Tyutorla müzakirə edin.`
          : 'Bu fənn üzrə xülasəni oxuyub yeni sınaqdan keçin.';
      } else if (status === 'developing') {
        strengthHighlight = `Mənimsəmə prosesi davam edir (${masteryScore}% orta nəticə).`;
        weaknessInsight = 'Tam akademik avtonomiya üçün əlavə seminar müzakirələri və kart təkrarı lazımdır.';
        recommendedAction = 'Yaddaş vərəqələri (Flashcards) ilə aktiv təkrara vaxt ayırın.';
      } else {
        strengthHighlight = 'Hələ kifayət qədər tədqiqat aparılmayıb.';
        weaknessInsight = 'Fənn üzrə mütaliə vaxtı 0-a yaxındır. Tədris planında çatışmazlıq riski yaradır.';
        recommendedAction = candidateDoc
          ? `"${candidateDoc.title.slice(0, 40)}..." traktatı ilə ilkin tanışlığa başlayın.`
          : 'Kataloqdan ilk traktatı seçib oxuyun.';
      }
    } else if (lang === 'en') {
      if (status === 'strength') {
        strengthHighlight = `Exceptional mastery (${masteryScore}%) with ${formatStudyTime(totalSeconds, lang)} of focused study.`;
        weaknessInsight = 'No critical conceptual flaws detected. Well-prepared for advanced topics.';
        recommendedAction = 'Maintain retention through periodic active recall.';
      } else if (status === 'weakness') {
        strengthHighlight = `Study time invested: ${formatStudyTime(totalSeconds, lang)}.`;
        weaknessInsight = `Low diagnostic quiz score (${masteryScore}%). Misconceptions remain around formal proofs.`;
        recommendedAction = candidateDoc
          ? `Review "${candidateDoc.title.slice(0, 45)}..." and query the AI Professor.`
          : 'Reread executive summaries and retake the quiz.';
      } else if (status === 'developing') {
        strengthHighlight = `Steady progress with ${masteryScore}% comprehension.`;
        weaknessInsight = 'Needs further active recall drill to solidify retention under exam pressure.';
        recommendedAction = 'Engage with flashcards and socratic dialogues.';
      } else {
        strengthHighlight = 'Not yet explored.';
        weaknessInsight = 'Virtually zero logged study time. Represents an academic blindspot.';
        recommendedAction = candidateDoc
          ? `Begin reading "${candidateDoc.title.slice(0, 40)}...".`
          : 'Select a foundational treatise to start.';
      }
    } else if (lang === 'tr') {
      if (status === 'strength') {
        strengthHighlight = `Yüksek kavrama (%${masteryScore}) ve ${formatStudyTime(totalSeconds, lang)} derin okuma.`;
        weaknessInsight = 'Kritik boşluk tespit edilmedi. İleri düzey araştırmaya hazır.';
        recommendedAction = 'Aralıklı tekrar ile bilgileri taze tutun.';
      } else if (status === 'weakness') {
        strengthHighlight = `Çalışma süresi: ${formatStudyTime(totalSeconds, lang)}.`;
        weaknessInsight = `Sınav başarısı düşük (%${masteryScore}). Formül ve kavramlarda kafa karışıklığı var.`;
        recommendedAction = candidateDoc
          ? `"${candidateDoc.title.slice(0, 45)}..." metnini tekrar okuyup yapay zeka hocayla tartışın.`
          : 'Özetleri inceleyip testi tekrarlayın.';
      } else if (status === 'developing') {
        strengthHighlight = `Düzenli ilerleme (%${masteryScore} kavrama).`;
        weaknessInsight = 'Hafıza kartlarıyla daha fazla pratik yapılması önerilir.';
        recommendedAction = 'Aktif hatırlama kartlarına odaklanın.';
      } else {
        strengthHighlight = 'Henüz incelenmedi.';
        weaknessInsight = 'Bu alanda neredeyse hiç çalışma yapılmadı. Müfredat açığı riski taşır.';
        recommendedAction = 'Katalogdan ilk risaleyi seçerek okumaya başlayın.';
      }
    } else {
      // Russian
      if (status === 'strength') {
        strengthHighlight = `Высокое усвоение (${masteryScore}%) при ${formatStudyTime(totalSeconds, lang)} чтения.`;
        weaknessInsight = 'Критических пробелов не обнаружено. Готовность к сложным темам.';
        recommendedAction = 'Периодически повторять через коллоквиум.';
      } else if (status === 'weakness') {
        strengthHighlight = `Вложено времени: ${formatStudyTime(totalSeconds, lang)}.`;
        weaknessInsight = `Низкий балл тестирования (${masteryScore}%). Непонимание ключевых определений.`;
        recommendedAction = candidateDoc
          ? `Перечитайте "${candidateDoc.title.slice(0, 45)}..." и обсудите с профессором.`
          : 'Повторите конспекты и пройдите тест заново.';
      } else if (status === 'developing') {
        strengthHighlight = `Стабильный прогресс (${masteryScore}% понимания).`;
        weaknessInsight = 'Требуется больше практики с карточками для закрепления.';
        recommendedAction = 'Используйте карточки интервального повторения.';
      } else {
        strengthHighlight = 'Еще не изучено.';
        weaknessInsight = 'Время чтения близко к нулю. Академический пробел.';
        recommendedAction = 'Начните изучение вводной статьи по этой дисциплине.';
      }
    }

    return {
      subject: discipline.subject,
      shortLabel,
      totalSeconds,
      formattedTime: formatStudyTime(totalSeconds, lang),
      timeScore,
      masteryScore,
      compositeScore,
      status,
      documentsCount: docsInSubject.length,
      studiedDocumentsCount: studiedCount,
      recommendedDocId: candidateDoc?.id,
      strengthHighlight,
      weaknessInsight,
      recommendedAction,
    };
  });
}
