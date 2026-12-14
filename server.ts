import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();
dotenv.config({ path: '.env.local', override: true });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: '15mb' }));

// Lazy Gemini Client
function getGeminiClient() {
  const key = process.env.GEMINI_API_KEY?.trim() || '';
  if (!key || key.length < 5) return null;
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        'User-Agent': 'alexandria-ai-academic',
      },
    },
  });
}

// Best Live Model candidates (Ultra-fast flash-lite tier: 2-3s response time)
const PRIMARY_MODEL = 'gemini-3.5-flash-lite';
const BACKUP_MODEL = 'gemini-flash-lite-latest';
const LEGACY_MODEL = 'gemini-3.5-flash';
const PRO_MODEL = 'gemini-pro-latest';

// --- IN-MEMORY CACHE (Saves API calls, token costs & provides instant <5ms responses) ---
interface CacheEntry {
  data: any;
  expiry: number;
}
const apiCache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours cache for academic topics & quizzes

function getFromCache(key: string) {
  const entry = apiCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiry) {
    apiCache.delete(key);
    return null;
  }
  return entry.data;
}

function setToCache(key: string, data: any, ttlMs = CACHE_TTL_MS) {
  // Cap cache size to avoid unbounded memory growth
  if (apiCache.size > 2000) {
    const firstKey = apiCache.keys().next().value;
    if (firstKey) apiCache.delete(firstKey);
  }
  apiCache.set(key, { data, expiry: Date.now() + ttlMs });
}

// --- RATE LIMITING (Prevents quota exhaustion from spam) ---
const ipRequestCounts = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 30; // Max 30 requests/min per IP

function rateLimiter(req: Request, res: Response, next: () => void) {
  const ip = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const record = ipRequestCounts.get(ip);

  if (!record || now > record.resetTime) {
    ipRequestCounts.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return next();
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a minute before sending more AI queries.',
      isRateLimited: true,
    });
  }

  record.count += 1;
  next();
}

app.use('/api', rateLimiter);

// Multi-language names helper for 4 languages: AZ, EN, TR, RU
function getLanguageName(code?: string): string {
  switch (code) {
    case 'az': return 'Azərbaycan dili (Azerbaijani)';
    case 'tr': return 'Türkçe (Turkish)';
    case 'ru': return 'Русский язык (Russian)';
    case 'en': 
    default: return 'English';
  }
}

// Helper to call Gemini with model fallback chain
async function generateGeminiContent(options: {
  contents: any;
  systemInstruction?: string;
  responseMimeType?: string;
  responseSchema?: any;
  temperature?: number;
}) {
  const ai = getGeminiClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const models = [PRIMARY_MODEL, BACKUP_MODEL, LEGACY_MODEL, PRO_MODEL];
  let lastError: any = null;

  for (const model of models) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: options.contents,
        config: {
          systemInstruction: options.systemInstruction,
          responseMimeType: options.responseMimeType,
          responseSchema: options.responseSchema,
          temperature: options.temperature,
        },
      });
      if (response && response.text) {
        return response.text;
      }
    } catch (err: any) {
      lastError = err;
      console.warn(`Model ${model} failed, attempting next in chain:`, err?.message || err);
    }
  }
  throw lastError || new Error('All Gemini model candidates failed');
}

// ==========================================
// RESILIENT 4-LANGUAGE ACADEMIC FALLBACKS
// ==========================================

function generateFallbackSummary(title: string, subject: string, text: string, level: string, language = 'az') {
  if (language === 'az') {
    return {
      executiveSummary: `${title} üzrə bu elmi risalə ${subject} sahəsində əsas qanunauyğunluqları, riyazi çıxarışları və analitik mexanizmləri araşdırır. Tədqiqat nəzəri postulatların tətbiqi aspektlərini və sərhəd şərtlərini aydınlaşdırır.`,
      corePillars: [
        {
          title: 'Nəzəri Əsaslar & Aksiomlar',
          explanation: 'Sistemin vəziyyət fəzasını və ehtimal paylanmasını idarə edən fundamental prinsipləri müəyyən edir.',
          significance: 'Fiziki və dinamik prosesləri riyazi dəqiqliklə modelləşdirmək üçün zəruri analitik çərçivə təmin edir.',
        },
        {
          title: 'Dinamik Mexanizmlər & Qarşılıqlı Əlaqələr',
          explanation: 'Dəyişənlərin, operatorların və faza çevrilmələrinin zaman daxilində necə təkamül etdiyini təhlil edir.',
          significance: 'Müşahidə olunan halları idarə edir və fiziki cəhətdən qeyri-mümkün konfiqurasiyaları aradan qaldırır.',
        },
        {
          title: 'Analitik Nəticələr & Tətbiqlər',
          explanation: 'Nəzəri postulatların laboratoriya təcrübələrinə və müasir hesablama metodlarına tətbiqini göstərir.',
          significance: 'Abstrakt riyazi formulları real ölçülə bilən kəmiyyətlərlə əlaqələndirir.',
        },
      ],
      intuitiveAnalogy: `${title} mövzusunu akustik rezonans kamerasına bənzətmək olar. Burada ayrı-ayrı elementlər təcrid olunmur; bütün sistem harmonik rezonanslar vasitəsilə qarşılıqlı tarazlıqda qalır.`,
      studentMisconceptions: [
        {
          misconception: `${title} konsepsiyasının makroskopik və mikroskopik miqyaslarda tamamilə eyni davrandığını düşünmək.`,
          correction: 'Miqyas və simmetriya məhdudiyyətləri tənliklərin formasını və qorunma qanunlarını köklü şəkildə dəyişir.',
        },
        {
          misconception: 'Riyazi dəyişənlər arasındakı korrelyasiyanı birbaşa səbəb-nəticə əlaqəsi hesab etmək.',
          correction: 'Formal isbatlar operator kommutatorlarını və faza münasibətlərini ayrıca izləməyi tələb edir.',
        },
      ],
      keyDefinitionsOrFormulas: [
        { term: 'Vəziyyət Vektoru / Metrik Şərt', definition: 'Formal vəziyyət fəzasında normallaşdırılmış ehtimal amplitudasını tənzimləyir.' },
        { term: 'Unitar Çevrilmə Operatoru', definition: 'Daxili hasili qoruyan, enerjinin və ümumi ehtimalın saxlanmasını təmin edən xətti operator.' },
        { term: 'Dekoherensiya / Relaksasiya Müddəti', definition: 'Lokal faza əlaqələrinin ətraf mühitlə qarşılıqlı təsirdə sönmə sürəti.' },
      ],
      highYieldTakeaways: [
        `Birinci bölmədə verilmiş əsas şərtləri və ilkin fərziyyələri dərindən öyrənin.`,
        'Xətti superpozisiya ilə klassik ehtimal fərqini imtahan cavablarında aydın vurğulayın.',
        'Qorunma qanunlarının tənliklərdə qeyri-fiziki sonsuzluqların qarşısını necə aldığını izləyin.',
      ],
    };
  }

  if (language === 'tr') {
    return {
      executiveSummary: `${title} üzerine bu akademik inceleme, ${subject} alanındaki temel mekanizmaları, matematiksel türetimleri ve sınır koşullarını kapsamlı şekilde analiz eder.`,
      corePillars: [
        {
          title: 'Kuramsal Temeller & Aksiyomlar',
          explanation: 'Sistemin durum uzayını ve olasılık dağılımını yöneten ilk ilkeleri belirler.',
          significance: 'Fiziksel dinamikleri modellemek için gerekli analitik çerçeveyi kurar.',
        },
        {
          title: 'Dinamik Mekanizmalar',
          explanation: 'Durum operatörlerinin ve faz geçişlerinin zaman içindeki evrimini açıklar.',
          significance: 'Gözlemlenebilir fiziksel durumları belirler ve tutarsız durumları eler.',
        },
        {
          title: 'Analitik Sonuçlar ve Uygulamalar',
          explanation: 'Kuramsal bulguları pratik ölçümler ve modern algoritmik yöntemlerle bağdaştırır.',
          significance: 'Soyut matematiği deneysel gerçeklikle buluşturur.',
        },
      ],
      intuitiveAnalogy: `${title} kavramını bir akustik rezonans odasına benzetebilirsiniz. Sistemdeki her frekans sınır geometrisiyle kilitlenmiştir ve biri değiştiğinde tüm harmoni yeniden biçimlenir.`,
      studentMisconceptions: [
        {
          misconception: `${title} prensibinin mikroskobik ve makroskopik ölçeklerde tamamen özdeş işlediğini varsaymak.`,
          correction: 'Ölçek değişimleri ve simetri kırılmaları denklemlerin yapısını kökten değiştirir.',
        },
        {
          misconception: 'İstatistiksel bilgisizlik ile fiziksel üst üste binmeyi (süperpozisyonu) birbirine karıştırmak.',
          correction: 'Durum genlikleri doğrudan girişim oluşturur; klasik olasılıklar gibi sonradan toplanmaz.',
        },
      ],
      keyDefinitionsOrFormulas: [
        { term: 'Durum Vektörü / Metrik Kısıt', definition: 'Normalize edilmiş olasılık genliğini belirleyen temel vektör.' },
        { term: 'Uniter Operatör', definition: 'İç çarpımı ve toplam olasılığı koruyan lineer dönüşüm.' },
      ],
      highYieldTakeaways: [
        'Sınav türetimlerinde sınır koşullarını her zaman açıkça belirtin.',
        'Lineerlik ve korunum yasaları arasındaki bağıntıya odaklanın.',
      ],
    };
  }

  if (language === 'ru') {
    return {
      executiveSummary: `Данный академический трактат по теме "${title}" представляет собой авторитетный анализ области ${subject}, детально раскрывающий математические основания, граничные условия и фундаментальные законы.`,
      corePillars: [
        {
          title: 'Теоретические основания и аксиомы',
          explanation: 'Определяет пространство состояний и инварианты, управляющие поведением системы.',
          significance: 'Создает формальный аналитический базис для математического моделирования.',
        },
        {
          title: 'Динамические механизмы и взаимодействия',
          explanation: 'Объясняет эволюцию операторов состояния и фазовые переходы во времени.',
          significance: 'Определяет наблюдаемые физические величины и исключает сингулярности.',
        },
        {
          title: 'Прикладные аспекты и выводы',
          explanation: 'Связывает теоретические выводы с экспериментальными измерениями и вычислительными методами.',
          significance: 'Переводит абстрактный математический аппарат в практическую плоскость.',
        },
      ],
      intuitiveAnalogy: `Концепцию "${title}" можно представить как резонансную акустическую камеру: изменение одного граничного условия мгновенно трансформирует весь гармонический спектр системы.`,
      studentMisconceptions: [
        {
          misconception: `Предположение, что "${title}" проявляется одинаково на макро- и микромасштабах.`,
          correction: 'Масштабные инварианты и законы симметрии коренным образом меняют вид дифференциальных уравнений.',
        },
        {
          misconception: 'Смешение статистической неопределенности с физической суперпозицией состояний.',
          correction: 'Амплитуды состояний физически интерферируют до момента измерения.',
        },
      ],
      keyDefinitionsOrFormulas: [
        { term: 'Вектор состояния / Метрическое условие', definition: 'Определяет нормированную амплитуду в гильбертовом пространстве.' },
        { term: 'Унитарный оператор', definition: 'Линейное преобразование, сохраняющее скалярное произведение и полную вероятность.' },
      ],
      highYieldTakeaways: [
        'Тщательно изучите граничные условия и базовые постулаты Раздела 1.',
        'Обращайте внимание на инварианты сохранения энергии при решении экзаменационных задач.',
      ],
    };
  }

  // Default English
  return {
    executiveSummary: `This rigorous treatise on "${title}" provides an authoritative investigation into ${subject}, analyzing foundational mechanisms, boundary constraints, and mathematical invariants.`,
    corePillars: [
      {
        title: 'Theoretical Foundations & Axioms',
        explanation: 'Establishes the state space and mathematical invariants governing dynamical evolution.',
        significance: 'Provides the formal analytical framework required to model observable states.',
      },
      {
        title: 'Dynamical Mechanisms & Interactions',
        explanation: 'Analyzes how state vectors and operators evolve across parameter space.',
        significance: 'Governs observable eigenvalues and eliminates non-physical configurations.',
      },
      {
        title: 'Analytical Consequences & Empirical Applications',
        explanation: 'Extends theoretical conclusions to experimental setups and computational methods.',
        significance: 'Connects abstract mathematical theory to measurable physical reality.',
      },
    ],
    intuitiveAnalogy: `Think of ${title} like a harmonic resonance in an acoustic cavity: perturbing one boundary condition ripples through the entire spectrum until equilibrium is restored.`,
    studentMisconceptions: [
      {
        misconception: `Assuming that ${title} behaves identically under macroscopic and microscopic limits.`,
        correction: 'Scale-dependent invariants fundamentally change the governing equations and symmetry constraints.',
      },
      {
        misconception: 'Confusing statistical ignorance with physical state superposition.',
        correction: 'Quantum and continuous amplitudes interfere physically prior to observation.',
      },
    ],
    keyDefinitionsOrFormulas: [
      { term: 'State Vector / Metric Constraint', definition: 'Governs normalized amplitude within the formal Hilbert or state space.' },
      { term: 'Unitary Transformation', definition: 'A linear mapping that preserves inner products, guaranteeing conservation of probability.' },
    ],
    highYieldTakeaways: [
      'Master the primary assumptions and boundary conditions in Section 1.',
      'Review the relationship between operator linearity and superposition for exam derivations.',
    ],
  };
}

function generateFallbackTutorResponse(
  userQuery: string,
  persona: string,
  docTitle: string,
  selectedSnippet?: string,
  language = 'az'
) {
  const cleanSnippet = selectedSnippet ? (
    language === 'az' ? `Seçilmiş hissə ilə bağlı: "${selectedSnippet}"\n\n` :
    language === 'tr' ? `Seçilen metin ile ilgili: "${selectedSnippet}"\n\n` :
    language === 'ru' ? `Относительно выделенного фрагмента: "${selectedSnippet}"\n\n` :
    `Regarding highlighted snippet: "${selectedSnippet}"\n\n`
  ) : '';

  if (language === 'az') {
    if (persona === 'socratic') {
      return `${cleanSnippet}Sualınızı birlikdə araşdıraq: *"${userQuery}"*.

Bu məsələni ilk prinsiplərdən anlamaq üçün düşünün:
1. Müəllif **${docTitle}** mövzusunda hansı fundamental fərziyyəyə əsaslanır?
2. Əgər mətndə göstərilən sərhəd şərtini aradan qaldırsaq, bu qanunauyğunluq hələ də qüvvədə qalırmı?

Tənliyin hər iki tərəfini tarazlıqda saxlayan əsas məhdudiyyət nədir? Fikrinizi bildirin, birlikdə addım-addım davam edək.`;
    }
    if (persona === 'intuitive') {
      return `${cleanSnippet}**${docTitle}** daxilindəki bu məqamı vizual olaraq təsəvvür edək:

Təsəvvür edin ki, bir-birinə keçirilmiş dəqiq dişli çarxlar mexanizmi var. Giriş çarxını fırlatdıqda digər çarxlar təsadüfi hərəkət etmir; onların sürəti və fırlanma anı həndəsi ölçülərlə bir-birinə sıx bağlıdır.

- İlkin şərtlər mexanizmi hərəkətə gətirən ilkin enerji kimidir.
- Tənliklər isə enerjinin saxlanmasını təmin edən dəqiq ötürücü nisbətlərdir.
Bu vizual model mövzunu daha aydın etdimi?`;
    }
    if (persona === 'rigorous') {
      return `${cleanSnippet}Gəlin *"${userQuery}"* sualını ciddi riyazi ardıcıllıqla təhlil edək:

1. **Təyin Oblastı və Məhdudiyyətlər**: **${docTitle}** çərçivəsində vəziyyət fəzası normallaşma şərtinə tabedir.
2. **Çıxarış Mərhələləri**:
   - Xətti operator fəzada təyin olunur.
   - Sərhəd şərtləri tətbiq edilir.
   - Daxili hasil vasitəsilə invariantlar hesablanır.
3. Bu şərtlər təmin edilmədikdə, həllər qeyri-fiziki sonsuzluqlara gətirib çıxarır.`;
    }
    return `${cleanSnippet}İmtahan üçün yüksək ballı qeydlər:

1. **Ən Çox Edilən İmtahan Səhvi**: Sərhəd şərtlərini yazmamaq. Həmişə başlanğıc şərtini tam qeyd edin.
2. Məxsusi qiymət ilə vəziyyət amplitudasını bir-birinə qarışdırmayın.
3. **Özünü Yoxla**: Əgər parametr 2 dəfə artırılsa, nəticə xətti, yoxsa kvadratik dəyişər?`;
  }

  if (language === 'tr') {
    if (persona === 'socratic') {
      return `${cleanSnippet}Sorusunu birlikte inceleyelim: *"${userQuery}"*.

İlk ilkelerden düşünelim:
1. Yazar **${docTitle}** kapsamında hangi temel varsayıma dayanmaktadır?
2. Sınır koşulunu kaldırdığımızda bu bağıntı geçerliliğini korur mu?
Fikrinizi paylaşın, adım adım ilerleyelim.`;
    }
    if (persona === 'intuitive') {
      return `${cleanSnippet}**${docTitle}** konusundaki bu ilkeyi zihnimizde canlandıralım:

Birbirine bağlı dişli çarklar düşünün. Birinci çark döndüğünde diğerleri rastgele hareket etmez; oranları geometriyle belirlenmiştir. Bu korunum yasası da tam olarak bu dengeyi sağlar.`;
    }
    return `${cleanSnippet}Sınav odaklı kritik ipuçları:
1. Sınır koşullarını ve tanım kümesini asla atlamayın.
2. Formüllerdeki katsayıların boyut analizini kontrol edin.`;
  }

  if (language === 'ru') {
    if (persona === 'socratic') {
      return `${cleanSnippet}Давайте разберем ваш вопрос: *"${userQuery}"*.

Подумаем от фундаментальных принципов:
1. На какое базовое допущение опирается автор в контексте **${docTitle}**?
2. Что произойдет с системой при нарушении граничных условий?
Поделитесь вашими мыслями, и мы продолжим пошаговый разбор.`;
    }
    if (persona === 'intuitive') {
      return `${cleanSnippet}Представим концепцию **${docTitle}** на наглядной модели:

Представьте механизм сцепленных шестерен: движение ведущего колеса строго детерминирует вращение всей системы согласно закону сохранения импульса и энергии.`;
    }
    return `${cleanSnippet}Ключевые экзаменационные ориентиры:
1. Всегда явно указывайте граничные условия в выводе формул.
2. Не смешивайте амплитуду состояния с собственным значением оператора.`;
  }

  // English Default
  return `${cleanSnippet}Let us investigate: "${userQuery}".

1. What core assumption is being made in **${docTitle}**?
2. How do the boundary conditions constrain the possible physical states?
Reflect on these premises and let me know your thoughts.`;
}

// ==========================================
// API ENDPOINTS (4-Language + Caching Enabled)
// ==========================================

// 1. Instant Academic Summary Endpoint
app.post('/api/summarize', async (req: Request, res: Response) => {
  const { title = 'Academic Reading', subject = 'General Academic', text = '', level = 'Undergraduate', language = 'az' } = req.body;

  if (!text || text.trim().length === 0) {
    return res.status(400).json({ error: 'Text content is required for summarization.' });
  }

  const cacheKey = `summary:${language}:${title}:${text.slice(0, 100)}`;
  const cached = getFromCache(cacheKey);
  if (cached) {
    return res.json({ ...cached, _cached: true });
  }

  const langName = getLanguageName(language);

  try {
    const systemPrompt = `You are an elite academic scholar and pedagogy expert.
Provide an authoritative, high-yield academic breakdown of the provided text for a student at "${level}" level.
CRITICAL: Output all explanations, titles, analogies, formulas, and misconceptions STRICTLY IN ${langName}.`;

    const userPrompt = `Document Title: ${title}
Subject: ${subject}
Level: ${level}
Target Language: ${langName}

Text:
"""
${text.slice(0, 12000)}
"""

Provide a valid JSON object with keys:
- executiveSummary: string (3-4 concise sentences in ${langName})
- corePillars: array of 3-4 objects { "title", "explanation", "significance" }
- intuitiveAnalogy: string (clear physical metaphor in ${langName})
- studentMisconceptions: array of 2 objects { "misconception", "correction" }
- keyDefinitionsOrFormulas: array of 3 objects { "term", "definition" }
- highYieldTakeaways: array of 3 strings in ${langName}.`;

    const rawText = await generateGeminiContent({
      contents: userPrompt,
      systemInstruction: systemPrompt,
      responseMimeType: 'application/json',
      temperature: 0.3,
    });

    const parsed = JSON.parse(rawText || '{}');
    if (parsed.executiveSummary) {
      setToCache(cacheKey, parsed);
      return res.json(parsed);
    }
    throw new Error('Incomplete response structure');
  } catch (error) {
    console.warn('Gemini API call failed, deploying resilient academic fallback:', error);
    const fallback = generateFallbackSummary(title, subject, text, level, language);
    return res.json(fallback);
  }
});

// 2. Interactive AI Teacher / Tutor Endpoint
app.post('/api/tutor', async (req: Request, res: Response) => {
  const {
    messages = [],
    teacherPersona = 'socratic',
    documentContext = '',
    selectedSnippet = '',
    subject = '',
    level = 'Undergraduate',
    language = 'az',
  } = req.body;

  const langName = getLanguageName(language);
  const latestUserMessage = messages[messages.length - 1]?.content || 'Explain the core concept.';

  try {
    let personaInstruction = '';
    switch (teacherPersona) {
      case 'socratic':
        personaInstruction = `You are Professor Eleanor Vance, a legendary Socratic educator. Ask illuminating questions, prompt the student to inspect assumptions, and guide them to uncover truths.`;
        break;
      case 'intuitive':
        personaInstruction = `You are Dr. Marcus Sterling. Master visual metaphors and real-world intuitive mental models.`;
        break;
      case 'rigorous':
        personaInstruction = `You are Professor Sarah Chen. Provide precise step-by-step derivations, constraints, and axiomatic rigor.`;
        break;
      case 'exam-prep':
        personaInstruction = `You are Coach Leo Rivera. Focus on exam traps, high-yield revision, and active recall.`;
        break;
      default:
        personaInstruction = `You are an academic mentor at Alexandria AI Library.`;
    }

    // Detect language or enforce user-selected language strictly
    const systemInstruction = `${personaInstruction}
You are tutoring a university student studying at "${level}" level in ${subject}.
ABSOLUTE MANDATORY LANGUAGE RULE: 
- The user's active interface language is: ${langName} (${language}).
- You MUST write your ENTIRE pedagogical response strictly in ${langName}.
- NEVER reply in English unless the student's prompt is explicitly written in English or the selected language is 'en'.
- Do not mix languages. Use natural, highly scholarly terminology appropriate for ${langName}.
${documentContext ? `Treatise context: """${documentContext.slice(0, 6000)}"""` : ''}
${selectedSnippet ? `Highlighted passage: "${selectedSnippet}"` : ''}`;

    const formattedContents = messages.map((m: { role: string; content: string }) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const rawText = await generateGeminiContent({
      contents: formattedContents,
      systemInstruction,
      temperature: 0.7,
    });

    if (rawText) {
      return res.json({ reply: rawText });
    }
    throw new Error('Empty response');
  } catch (error) {
    console.warn('Tutor call fallback activated:', error);
    const fallbackReply = generateFallbackTutorResponse(
      latestUserMessage,
      teacherPersona,
      subject || 'the active treatise',
      selectedSnippet,
      language
    );
    return res.json({ reply: fallbackReply });
  }
});

// 3. Quick Passage Explanation Endpoint
app.post('/api/explain-passage', async (req: Request, res: Response) => {
  const { passage = '', contextTitle = 'Academic Text', mode = 'intuitive', language = 'az' } = req.body;
  const langName = getLanguageName(language);

  if (!passage || passage.trim().length === 0) {
    return res.status(400).json({ error: 'Passage is required.' });
  }

  const cacheKey = `explain:${language}:${mode}:${passage.slice(0, 80)}`;
  const cached = getFromCache(cacheKey);
  if (cached) {
    return res.json({ explanation: cached, _cached: true });
  }

  try {
    const rawText = await generateGeminiContent({
      contents: `Context Document: ${contextTitle}\nTask: Explain this passage in mode "${mode}".\nPassage: "${passage}"\nIMPORTANT: Write your entire answer strictly in ${langName}.`,
      systemInstruction: `You are an exceptional university tutor. Give sharp, structured, high-value explanations strictly in ${langName}.`,
      temperature: 0.4,
    });

    if (rawText) {
      setToCache(cacheKey, rawText);
      return res.json({ explanation: rawText });
    }
    throw new Error('Empty text');
  } catch (error) {
    console.warn('Explain passage fallback:', error);
    let explanation = '';
    if (language === 'az') {
      explanation = `### Əsas Elmi Məna\nBu parça **${contextTitle}** risaləsindəki mühüm mexanizmi ifadə edir. Burada əsas prinsip ondan ibarətdir ki, lokal vəziyyət sərhəd şərtlərindən və qorunma qanunlarından təcrid oluna bilməz.\n\n### Əsas Konseptual Dayaqlar:\n- **Mexanizm**: Qorunma qanunlarını pozmadan parametrlərin necə paylandığını tənzimləyir.\n- **Əhəmiyyəti**: Bu məhdudiyyət olmadan riyazi tənliklər qeyri-fiziki sonsuzluqlara səbəb olur.`;
    } else if (language === 'tr') {
      explanation = `### Temel Bilimsel Anlam\nBu bölüm **${contextTitle}** kapsamındaki kritik mekanizmayı açıklar. Temel ilke, yerel durumun sınır koşullarından ve korunum yasalarından bağımsız değerlendirilemeyeceğidir.`;
    } else if (language === 'ru') {
      explanation = `### Фундаментальный смысл\nДанный фрагмент раскрывает ключевой механизм в рамках **${contextTitle}**. Локальное состояние системы напрямую связано с граничными условиями и инвариантами сохранения.`;
    } else {
      explanation = `### Core Scholarly Meaning\nThis passage addresses the foundational mechanism of **${contextTitle}**. Local conditions cannot be evaluated in isolation from boundary constraints.`;
    }
    return res.json({ explanation });
  }
});

// --- DYNAMIC OPTION SHUFFLING & ERROR RE-INDEXING ---
function shuffleQuestionOptions(q: any): any {
  const oldMistakes = q.mistakeExplanations || {};

  const mapped = q.options.map((optText: string, origIdx: number) => ({
    text: optText,
    isCorrect: origIdx === q.correctOptionIndex,
    mistake: oldMistakes[origIdx] || oldMistakes[String(origIdx)],
  }));

  // Fisher-Yates shuffle
  for (let i = mapped.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [mapped[i], mapped[j]] = [mapped[j], mapped[i]];
  }

  const newOptions = mapped.map((m: any) => m.text);
  const newCorrectIndex = mapped.findIndex((m: any) => m.isCorrect);
  const newMistakes: Record<string, string> = {};
  mapped.forEach((m: any, idx: number) => {
    if (!m.isCorrect && m.mistake) {
      newMistakes[String(idx)] = m.mistake;
    }
  });

  return {
    ...q,
    id: `${q.id}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    options: newOptions,
    correctOptionIndex: newCorrectIndex,
    mistakeExplanations: newMistakes,
  };
}

// --- ADVANCED DYNAMIC & PROCEDURAL QUESTION SYNTHESIZER ---

/**
 * Parses raw document text to extract headers, key definitions, bold keywords, and declarative facts
 */
function extractConceptsAndDefinitionsFromText(text: string, title: string, subject: string, language: string) {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const headers: string[] = [];
  const boldTerms: string[] = [];
  const bulletPoints: string[] = [];
  const keySentences: string[] = [];

  for (const line of lines) {
    if (line.startsWith('#')) {
      const hText = line.replace(/^#+\s*/, '').trim();
      if (hText.length > 3 && !headers.includes(hText)) headers.push(hText);
    } else if (line.startsWith('-') || line.startsWith('*') || /^\d+\./.test(line)) {
      const bText = line.replace(/^[-*\d.]+\s*/, '').replace(/[*#_`]/g, '').trim();
      if (bText.length > 15 && bText.length < 250) bulletPoints.push(bText);
    }

    // Extract bold keywords like **Term**
    const bMatches = line.match(/\*\*([^*]+)\*\*/g);
    if (bMatches) {
      for (const m of bMatches) {
        const cleaned = m.replace(/\*\*/g, '').trim();
        if (cleaned.length > 2 && cleaned.length < 50 && !boldTerms.includes(cleaned)) {
          boldTerms.push(cleaned);
        }
      }
    }

    // Extract sentences that look like definitions or fundamental rules
    const cleanLine = line.replace(/[*#_`]/g, '').trim();
    const sentenceSplit = cleanLine.split(/(?<=[.?!])\s+/);
    for (const s of sentenceSplit) {
      const sTrim = s.trim();
      if (
        sTrim.length > 30 &&
        sTrim.length < 200 &&
        (sTrim.includes('təyin olunur') ||
          sTrim.includes('adlanır') ||
          sTrim.includes('deyilir') ||
          sTrim.includes('deməkdir') ||
          sTrim.includes('bərabərdir') ||
          sTrim.includes('zəruridir') ||
          sTrim.includes('əsasən') ||
          sTrim.includes('qaydası') ||
          sTrim.includes('xassəsi') ||
          sTrim.includes('is defined as') ||
          sTrim.includes('means that') ||
          sTrim.includes('tanımlanır') ||
          sTrim.includes('определяется') ||
          sTrim.includes('называется'))
      ) {
        if (!keySentences.includes(sTrim)) keySentences.push(sTrim);
      }
    }
  }

  return { headers, boldTerms, bulletPoints, keySentences };
}

function generateDynamicNLPQuestions(
  title: string,
  subject: string,
  text: string,
  language: string,
  difficulty: string
): any[] {
  const { headers, boldTerms, bulletPoints, keySentences } = extractConceptsAndDefinitionsFromText(
    text,
    title,
    subject,
    language
  );
  const questions: any[] = [];
  const now = Date.now();

  // 1. Generate questions from bold concepts / terms
  for (let i = 0; i < boldTerms.length; i++) {
    const term = boldTerms[i];
    const relatedSentence = keySentences.find((s) => s.includes(term)) || bulletPoints.find((b) => b.includes(term));
    const otherTerms = boldTerms.filter((t) => t !== term);
    const distractor1 = otherTerms[0] || 'Təsadüfi xarici parametr';
    const distractor2 = otherTerms[1] || 'Yalnız statistik xəta paylanması';
    const distractor3 = otherTerms[2] || 'Sistemdən kənar ixtiyari sabit kəmiyyət';

    if (relatedSentence) {
      questions.push({
        id: `dyn-nlp-term-${now}-${i}`,
        question:
          language === 'en'
            ? `According to the treatise on "${title}", what is the primary role or definition of "${term}"?`
            : language === 'tr'
            ? `"${title}" konusundaki metne göre "${term}" kavramının temel tanımı ve rolü nedir?`
            : language === 'ru'
            ? `Согласно тексту "${title}", в чем заключается ключевая роль или определение термина "${term}"?`
            : `"${title}" dərsinin mətninə əsasən, "${term}" anlayışının başlıca mahiyyəti və təyinatı nədir?`,
        options: [
          relatedSentence,
          `Yalnız ${distractor1} ilə əlaqədar olub ümumi modelə heç bir təsiri yoxdur.`,
          `${distractor2} daxilində nəzərə alınmayan istisna haldır.`,
          `${distractor3} kimi qəbul edilir və analitik hesablama tələb etmir.`,
        ],
        correctOptionIndex: 0,
        explanation: `Mətndə qeyd olunduğu kimi: "${relatedSentence}".`,
        conceptualHint: `Dərsin "${term}" bölməsindəki əsas elmi izahı xatırlayın.`,
        mistakeExplanations: {
          1: `${distractor1} mövzu kontekstində tamamilə fərqli bir anlayışdır.`,
          2: `Bu variant anlayışın təsir dairəsini əsassız şəkildə kiçildir.`,
          3: `Elmi modeldə bu termin dəqiq analitik qanunauyğunluğa malikdir.`,
        },
      });
    }
  }

  // 2. Generate questions from key bullet points / factual rules
  for (let i = 0; i < bulletPoints.length && i < 8; i++) {
    const bp = bulletPoints[i];
    const snippet = bp.length > 55 ? bp.slice(0, 50) + '...' : bp;
    questions.push({
      id: `dyn-nlp-bp-${now}-${i}`,
      question:
        language === 'en'
          ? `Regarding the principle "${snippet}", which deduction is conceptually accurate in "${title}"?`
          : language === 'tr'
          ? `"${title}" konusunda belirtilen "${snippet}" ilkesiyle ilgili doğru çıkarım hangisidir?`
          : language === 'ru'
          ? `В контексте темы "${title}" и принципа "${snippet}", какое утверждение является верным?`
          : `"${title}" mövzusunda qeyd edilən "${snippet}" müddəasına əsasən, aşağıdakı nəticələrdən hansı TAM DOĞRUDUR?`,
      options: [
        bp,
        'Bütün sərhəd şərtləri və məhdudiyyətlər istənilən halda ləğv edilir.',
        'Yalnız subyektiv təxminlərə əsaslanaraq nəticə çıxarılır.',
        'Mövzudakı proseslər heç bir riyazi və ya məntiqi qanuna tabe deyildir.',
      ],
      correctOptionIndex: 0,
      explanation: `Mətndəki qaydaya əsasən: "${bp}".`,
      conceptualHint: `Dərsin əsas müddəaları və xarakterik xüsusiyyətlərini nəzərdən keçirin.`,
      mistakeExplanations: {
        1: 'Sərhəd şərtləri modelin etibarlılığı üçün həlledici əhəmiyyət daşıyır.',
        2: 'Elmi metodologiya subyektiv təxminləri deyil, qanunauyğunluqları əsas götürür.',
        3: 'Təhlil olunan bütün proseslər ciddi məntiqi və elmi qaydalara əsaslanır.',
      },
    });
  }

  // 3. Generate questions from headers
  for (let i = 0; i < headers.length && i < 5; i++) {
    const hdr = headers[i];
    questions.push({
      id: `dyn-nlp-hdr-${now}-${i}`,
      question:
        language === 'en'
          ? `In the section "${hdr}", what is the core analytical objective addressed?`
          : language === 'tr'
          ? `"${hdr}" başlıklı bölümde ele alınan temel analitik hedef nedir?`
          : language === 'ru'
          ? `Какая главная аналитическая цель рассматривается в разделе "${hdr}"?`
          : `"${hdr}" bölməsində təhlil edilən əsas elmi-analitik məqsəd və konsept nədir?`,
      options: [
        `Mövzunun nəzəri postulatlarını, struktur xassələrini və tətbiq sahələrini dəqiq təhlil etmək.`,
        `Əvvəlki bütün elmi aksiomları heç bir əsas olmadan tamamilə inkar etmək.`,
        `Yalnız formal olaraq tərifləri əzbərləmək və məsələ həllinə tətbiq etməmək.`,
        `Riyazi dəqiqlikdən qaçaraq ixtiyari nəticələr tərtib etmək.`,
      ],
      correctOptionIndex: 0,
      explanation: `"${hdr}" bölməsi məhz bu mövzunun dərindən qavranılması, analitik strukturunun anlaşılması və tətbiqi üçün nəzərdə tutulmuşdur.`,
      conceptualHint: `Bölmənin adının dərsin ümumi məzmunu ilə əlaqəsini düşünün.`,
      mistakeExplanations: {
        1: 'Elmi bölmələr aksiomları inkar etmir, onları inkişaf etdirir.',
        2: 'Mexaniki əzbərləmə deyil, dərin dərketmə və tətbiq tələb olunur.',
        3: 'Dəqiq elmlərdə riyazi və məntiqi dəqiqlik əsas şərtdir.',
      },
    });
  }

  return questions;
}

function generateProceduralCSQuestions(count: number, language: string, difficulty: string): any[] {
  const questions: any[] = [];
  const now = Date.now();
  
  // 1. Dynamic Binary Search Worst-Case Calculation with randomized N = 2^p
  const powers = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 22];
  const p = powers[Math.floor(Math.random() * powers.length)];
  const nElements = Math.pow(2, p);
  const formattedN = nElements.toLocaleString('en-US');
  
  questions.push({
    id: `dyn-cs-bs-${now}-1`,
    question: language === 'en'
      ? `In a sorted array containing N = ${formattedN} elements, what is the MAXIMUM number of comparisons that Binary Search requires in the worst-case scenario?`
      : language === 'tr'
      ? `N = ${formattedN} eleman içeren sıralı bir dizide İkili Arama (Binary Search) en kötü durumda (worst-case) en fazla kaç karşılaştırma yapar?`
      : language === 'ru'
      ? `В отсортированном массиве из N = ${formattedN} элементов какое МАКСИМАЛЬНОЕ число сравнений потребуется алгоритму бинарного поиска в худшем случае?`
      : `N = ${formattedN} elementdən ibarət sıralanmış massivdə İkili Axtarış (Binary Search) ən pis halda (Worst-case) ən çox neçə müqayisə aparar?`,
    options: [
      `${p} ${language === 'en' ? 'comparisons' : language === 'tr' ? 'karşılaştırma' : language === 'ru' ? 'сравнений' : 'müqayisə'}`,
      `${Math.floor(nElements / 2)} ${language === 'en' ? 'comparisons' : language === 'tr' ? 'karşılaştırma' : language === 'ru' ? 'сравнений' : 'müqayisə'}`,
      `${formattedN} ${language === 'en' ? 'comparisons' : language === 'tr' ? 'karşılaştırma' : language === 'ru' ? 'сравнений' : 'müqayisə'}`,
      `1 ${language === 'en' ? 'comparison' : language === 'tr' ? 'karşılaştırma' : language === 'ru' ? 'сравнение' : 'müqayisə'}`,
    ],
    correctOptionIndex: 0,
    explanation: `İkili axtarışın mürəkkəbliyi O(log₂ N)-dir. ${formattedN} = 2^${p} olduğundan log₂(${formattedN}) = ${p} müqayisə kifayətdir.`,
    conceptualHint: `2-nin hansı qüvvətinin ${formattedN} olduğunu tapın: log₂(2^k) = k.`,
    mistakeExplanations: {
      1: `N/2 = ${Math.floor(nElements / 2)} ilk addımdan sonra qalan yarıdır, addım sayı deyil.`,
      2: `${formattedN} müqayisə Xətti axtarışın (Linear Search) ən pis halıdır.`,
      3: `1 müqayisə yalnız ən yaxşı halda (hədəf ilk addımda ortada olanda) baş verir.`,
    },
  });

  // 2. Dynamic Array Index & Pointer Offset Calculation
  const baseHex = 0x1000 + Math.floor(Math.random() * 50) * 16;
  const idx = 3 + Math.floor(Math.random() * 40);
  const typeSizes = [
    { name: '32-bit int', size: 4 },
    { name: '64-bit double', size: 8 },
    { name: '16-bit short', size: 2 },
    { name: '64-bit pointer', size: 8 },
  ];
  const chosenType = typeSizes[Math.floor(Math.random() * typeSizes.length)];
  const correctOffset = idx * chosenType.size;
  const targetAddressHex = `0x${(baseHex + correctOffset).toString(16).toUpperCase()}`;

  questions.push({
    id: `dyn-cs-addr-${now}-2`,
    question: language === 'en'
      ? `Given an array of '${chosenType.name}' elements (${chosenType.size} bytes each) starting at base address 0x${baseHex.toString(16).toUpperCase()}, what is the exact physical memory address of element arr[${idx}]?`
      : language === 'tr'
      ? `0x${baseHex.toString(16).toUpperCase()} taban adresinden başlayan '${chosenType.name}' (${chosenType.size} bayt) dizisinde arr[${idx}] elemanının fiziksel bellek adresi nedir?`
      : language === 'ru'
      ? `Для массива элементов типа '${chosenType.name}' (${chosenType.size} байта каждый) с начальным адресом 0x${baseHex.toString(16).toUpperCase()}, каков точный физический адрес элемента arr[${idx}]?`
      : `Başlanğıc ünvanı 0x${baseHex.toString(16).toUpperCase()} olan '${chosenType.name}' (${chosenType.size} baytlıq) massivin arr[${idx}] elementinin fiziki yaddaş ünvanı hansıdır?`,
    options: [
      `${targetAddressHex}`,
      `0x${(baseHex + idx).toString(16).toUpperCase()}`,
      `0x${(baseHex + idx * chosenType.size * 2).toString(16).toUpperCase()}`,
      `0x${(baseHex - correctOffset).toString(16).toUpperCase()}`,
    ],
    correctOptionIndex: 0,
    explanation: `Yaddaş ünvanı düsturu: Ünvan = Base + index × sizeof(Type) = 0x${baseHex.toString(16).toUpperCase()} + ${idx} × ${chosenType.size} = 0x${baseHex.toString(16).toUpperCase()} + ${correctOffset} bayt = ${targetAddressHex}.`,
    conceptualHint: `Elementin ofsetini tapmaq üçün indeksi elementin bayt ölçüsünə (${chosenType.size}) vurun və başlanğıc ünvana toplayın.`,
    mistakeExplanations: {
      1: `Elementin bayt ölçüsü (${chosenType.size}) nəzərə alınmayıb, sadəcə indeks toplanıb.`,
      2: `İkiqat ölçü hesablanıb.`,
      3: `Ofset toplanmalıdır, çıxılmamalıdır.`,
    },
  });

  // 3. Dynamic Loop Asymptotic Complexity Tracing
  const stepK = [2, 3, 4, 5, 8][Math.floor(Math.random() * 5)];
  questions.push({
    id: `dyn-cs-loop-${now}-3`,
    question: language === 'en'
      ? `What is the time complexity of a loop iterating with multiplicative increments: 'for (int i = 1; i < N; i = i * ${stepK})' ?`
      : language === 'tr'
      ? `'for (int i = 1; i < N; i = i * ${stepK})' şeklinde katlanarak artan döngünün zaman karmaşıklığı nedir?`
      : language === 'ru'
      ? `Какова временная сложность цикла с мультипликативным шагом: 'for (int i = 1; i < N; i = i * ${stepK})'?`
      : `'for (int i = 1; i < N; i = i * ${stepK})' şəklində vuruqla artan dövrün zaman mürəkkəbliyi (Big-O) nədir?`,
    options: [
      `O(log_${stepK} N) — Loqarifmik zaman`,
      `O(N) — Xətti zaman`,
      `O(N²) — Kvadratik zaman`,
      `O(${stepK}^N) — Eksponensial zaman`,
    ],
    correctOptionIndex: 0,
    explanation: `Dövr dəyişəni hər addımda ${stepK} dəfə vurulduğu üçün addımların ümumi sayı k = log_${stepK}(N) olur, yəni mürəkkəblik loqarifmikdir: O(log N).`,
    conceptualHint: `Dəyişən toplama ilə yox, vurma ilə böyüyürsə addım sayı necə dəyişir?`,
    mistakeExplanations: {
      1: `O(N) addım-addım (i++) artan dövrlərdə yaranır.`,
      2: `Kvadratik mürəkkəblik üçün ikiqat daxili dövr lazımdır.`,
      3: `Eksponensial mürəkkəblik dəyişənin qüvvətə yüksəldiyi rekursiyalarda yaranır.`,
    },
  });

  // 4. Dynamic Binary Search Trace on Concrete Array
  const startVal = 2 + Math.floor(Math.random() * 10);
  const stepGap = 3 + Math.floor(Math.random() * 5);
  const sampleArr = Array.from({ length: 9 }, (_, i) => startVal + i * stepGap);
  const midIdx = Math.floor((0 + 8) / 2); // index 4
  const midVal = sampleArr[midIdx];
  const targetX = sampleArr[6]; // in right half

  questions.push({
    id: `dyn-cs-trace-${now}-4`,
    question: language === 'en'
      ? `Given sorted array arr = [${sampleArr.join(', ')}]. We perform Binary Search for target X = ${targetX}. What is the mid element checked in Step 1, and which sub-array is searched next?`
      : language === 'tr'
      ? `arr = [${sampleArr.join(', ')}] sıralı dizisinde hedef X = ${targetX} aranırken 1. adımda kontrol edilen orta eleman hangisidir ve sonra hangi aralığa geçilir?`
      : language === 'ru'
      ? `В отсортированном массиве arr = [${sampleArr.join(', ')}] выполняется поиск числа X = ${targetX}. Какой центральный элемент проверяется на 1-м шаге и какой диапазон исследуется далее?`
      : `arr = [${sampleArr.join(', ')}] sıralanmış massivində X = ${targetX} ədədi İkili Axtarışla axtarılır. 1-ci addımda yoxlanılan orta (mid) element hansıdır və alqoritm sonrakı addımda hansı hissəyə keçir?`,
    options: [
      `Orta element: arr[4] = ${midVal}; sonra sağ yarıya: [${sampleArr.slice(5).join(', ')}]`,
      `Orta element: arr[3] = ${sampleArr[3]}; sonra sol yarıya: [${sampleArr.slice(0, 3).join(', ')}]`,
      `Orta element: arr[0] = ${sampleArr[0]}; bütün massiv təkrar axtarılır`,
      `Orta element: arr[8] = ${sampleArr[8]}; axtarış dərhal dayanır`,
    ],
    correctOptionIndex: 0,
    explanation: `0 və 8 indekslərinin ortası mid = (0 + 8) / 2 = 4-dür. arr[4] = ${midVal}. Hədəf ${targetX} > ${midVal} olduğundan axtarış intervalı sağ yarıya [${sampleArr.slice(5).join(', ')}] keçir.`,
    conceptualHint: `mid = (low + high) / 2 hesablayın və hədəflə müqayisə edin: target > arr[mid] olarsa sağa keçilir.`,
    mistakeExplanations: {
      1: `İndeks 4 əvəzinə 3 götürülüb və istiqamət səhv seçilib.`,
      2: `İkili axtarış indeks 0-dan başlamır, ortadan başlayır.`,
      3: `Axtarış hədəf tapılana və ya interval bitənə qədər davam edir.`,
    },
  });

  // 5. Dynamic 2D Matrix Row-Major Flat Index Calculation
  const rows = 4 + Math.floor(Math.random() * 4);
  const cols = 5 + Math.floor(Math.random() * 4);
  const rIdx = 1 + Math.floor(Math.random() * (rows - 1));
  const cIdx = 1 + Math.floor(Math.random() * (cols - 1));
  const flatIdx = rIdx * cols + cIdx;

  questions.push({
    id: `dyn-cs-2dflat-${now}-5`,
    question: language === 'en'
      ? `For a 2D matrix with dimensions ${rows}×${cols} stored in Row-Major order in contiguous memory, what is the 1D flat index of element matrix[${rIdx}][${cIdx}]? (0-indexed)`
      : language === 'tr'
      ? `${rows}×${cols} boyutlu bir 2D matris satır-öncelikli (Row-Major) sıralandığında matrix[${rIdx}][${cIdx}] elemanının 1D düz indeksi nedir?`
      : language === 'ru'
      ? `Для двумерной матрицы ${rows}×${cols}, хранящейся по строкам (Row-Major), каков одномерный плоский индекс элемента matrix[${rIdx}][${cIdx}]?`
      : `${rows}×${cols} ölçülü 2D matris yaddaşda Sətir-öncəli (Row-Major) ardıcıllıqla saxlandıqda matrix[${rIdx}][${cIdx}] elementinin 1D xətti (flat) indeksi hansıdır?`,
    options: [
      `${flatIdx}`,
      `${cIdx * rows + rIdx}`,
      `${rIdx * cols}`,
      `${(rIdx + 1) * (cIdx + 1)}`,
    ],
    correctOptionIndex: 0,
    explanation: `Row-Major düzülüşdə 1D indeks düsturu: flatIndex = (row × totalColumns) + col = (${rIdx} × ${cols}) + ${cIdx} = ${rIdx * cols} + ${cIdx} = ${flatIdx}.`,
    conceptualHint: `Hər bir tam sətir ${cols} element tutur. ${rIdx} tam sətir keçdikdən sonra ${cIdx} sütun əlavə edin.`,
    mistakeExplanations: {
      1: `${cIdx * rows + rIdx} Sütun-öncəli (Column-Major / Fortran/MATLAB) ardıcıllığı üçün keçərlidir.`,
      2: `Sütun ofseti (+ ${cIdx}) toplanmayıb.`,
      3: `Sətir və sütun nömrələri bir-birinə vurulub, bu indeks vermir.`,
    },
  });

  // 6. Dynamic Midpoint Integer Overflow Avoidance
  questions.push({
    id: `dyn-cs-overflow-${now}-6`,
    question: language === 'en'
      ? `In languages with 32-bit signed integers (C/C++/Java), why is 'mid = low + (high - low) / 2' preferred over 'mid = (low + high) / 2' in Binary Search?`
      : language === 'tr'
      ? `32-bit dillerde İkili Aramada 'mid = low + (high - low) / 2' yazımı neden '(low + high) / 2' yerine tercih edilir?`
      : language === 'ru'
      ? `Почему в бинарном поиске рекомендуется писать 'mid = low + (high - low) / 2' вместо 'mid = (low + high) / 2'?`
      : `İkili Axtarışda böyük massivlərdə 'mid = (low + high) / 2' yerinə niyə 'mid = low + (high - low) / 2' yazılışı tövsiyə edilir?`,
    options: [
      `'low + high' cəminin 32-bit işarəli tam ədədin maksimum həddini (2³¹ - 1) aşıb mənfi ədədə çevrilməsinin (Integer Overflow) qarşısını almaq üçün.`,
      `Alqoritmin zaman mürəkkəbliyini O(log N)-dən O(1)-ə endirmək üçün.`,
      `Bölmə əməliyyatını sürətləndirmək üçün.`,
      `Massivin sıralanma tələbini aradan qaldırmaq üçün.`,
    ],
    correctOptionIndex: 0,
    explanation: `Çox böyük indekslərdə (məsələn low və high 1 milyarddan çox olduqda) 'low + high' 2³¹ - 1 həddini aşaraq overflow yaradır və mənfi indeks verir. 'low + (high - low) / 2' isə bu riski tamamilə aradan qaldırır.`,
    conceptualHint: `Böyük ədədlərin toplanması zamanı yaddaş registrlərində baş verən daşma (overflow) hadisəsini xatırlayın.`,
    mistakeExplanations: {
      1: `Zaman mürəkkəbliyi hər iki halda O(log N) qalır.`,
      2: `Hesablama sürəti eynidir, məqsəd arifmetik təhlükəsizlikdir.`,
      3: `İkili axtarış üçün massivin sıralanmış olması hər zaman məcburidir.`,
    },
  });

  // 7. Dynamic Array vs Linked List Cache Locality
  questions.push({
    id: `dyn-cs-cache-${now}-7`,
    question: language === 'en'
      ? `Why does sequential traversal of a contiguous Array perform significantly faster on modern CPUs than a Linked List of the same size?`
      : language === 'tr'
      ? `Aynı boyuttaki bir Dizinin (Array) ardışık taranması modern CPU'larda Bağlı Listeye (Linked List) göre neden belirgin şekilde daha hızlıdır?`
      : language === 'ru'
      ? `Почему последовательный обход массива (Array) на современных CPU выполняется значительно быстрее, чем связного списка (Linked List)?`
      : `Eyni sayda element saxlayan Massivin ardıcıl oxunması müasir prosessorlarda (CPU) Əlaqəli Siyahıdan (Linked List) nə üçün nəzərəçarpacaq dərəcədə daha sürətlidir?`,
    options: [
      `Massiv elementləri yaddaşda ardıcıl yerləşdiyi üçün CPU Keş Lokallığından (Spatial Locality & Cache Lines) maksimum dərəcədə faydalanır.`,
      `Massivlər heç vaxt RAM yaddaşdan istifadə etmir.`,
      `Əlaqəli siyahıda indekslə müraciət O(1) vaxt aparır.`,
      `Massivlər hər addımda ikiqat az əməliyyat icra edir.`,
    ],
    correctOptionIndex: 0,
    explanation: `Massivlər operativ yaddaşda fasiləsiz blok təşkil etdiyi üçün prosessor bir elementi oxuyarkən bütöv Keş Sətrini (Cache Line, 64 bayt) L1/L2 keşinə yükləyir. Əlaqəli siyahı düyünləri isə yaddaşa səpələndiyindən tez-tez 'Cache Miss' baş verir.`,
    conceptualHint: `Prosessorun keş yaddaşı (L1/L2 Cache) və ardıcıl yaddaş ünvanlarının oxunma prinsipini düşünün.`,
    mistakeExplanations: {
      1: `Massivlər məhz RAM yaddaşda saxlanılır.`,
      2: `Əlaqəli siyahıda indekslə müraciət O(N) vaxt aparır, O(1) deyil.`,
      3: `Sürət fərqinin əsas səbəbi alqoritmik addım sayı yox, aparat səviyyəsində aparat keş lokallığıdır.`,
    },
  });

  return questions;
}

function generateProceduralMathQuestions(count: number, language: string, difficulty: string): any[] {
  const questions: any[] = [];
  const now = Date.now();

  // 1. Dynamic Polynomial 0/0 Limit: lim(x->a) (x^2 - a^2)/(x - a) = 2a
  const aVal = 3 + Math.floor(Math.random() * 12);
  const aSquared = aVal * aVal;
  const correctLimit = 2 * aVal;

  questions.push({
    id: `dyn-math-poly-${now}-1`,
    question: language === 'en'
      ? `Calculate the limit of the rational function: lim(x → ${aVal}) (x² - ${aSquared}) / (x - ${aVal})`
      : language === 'tr'
      ? `Rasyonel fonksiyonun limitini hesaplayınız: lim(x → ${aVal}) (x² - ${aSquared}) / (x - ${aVal})`
      : language === 'ru'
      ? `Вычислите предел рациональной функции: lim(x → ${aVal}) (x² - ${aSquared}) / (x - ${aVal})`
      : `Kəsr rasional funksiyanın limitini hesablayın: lim(x → ${aVal}) (x² - ${aSquared}) / (x - ${aVal})`,
    options: [
      `${correctLimit}`,
      `0`,
      `${aVal}`,
      language === 'en'
        ? `Undefined and has no finite limit`
        : language === 'tr'
        ? `Tanımsızdır ve sonlu bir limiti yoktur`
        : language === 'ru'
        ? `Неопределен и не имеет конечного предела`
        : `Qeyri-müəyyəndir və sonlu limiti yoxdur`,
    ],
    correctOptionIndex: 0,
    explanation:
      language === 'en'
        ? `Plugging in x = ${aVal} yields 0/0 indeterminate form. Factor the numerator: (x - ${aVal})(x + ${aVal}) / (x - ${aVal}) = x + ${aVal}. As x → ${aVal}, the limit is ${aVal} + ${aVal} = ${correctLimit}.`
        : language === 'tr'
        ? `x = ${aVal} yazıldığında 0/0 belirsizliği oluşur. Payı çarpanlarına ayıralım: (x - ${aVal})(x + ${aVal}) / (x - ${aVal}) = x + ${aVal}. x → ${aVal} iken limit ${aVal} + ${aVal} = ${correctLimit} olur.`
        : language === 'ru'
        ? `Подстановка x = ${aVal} дает неопределенность 0/0. Разложим числитель: (x - ${aVal})(x + ${aVal}) / (x - ${aVal}) = x + ${aVal}. При x → ${aVal} предел равен ${aVal} + ${aVal} = ${correctLimit}.`
        : `x = ${aVal} qoyduqda 0/0 qeyri-müəyyənliyi alınır. Sürəti vuruqlara ayıraq: (x - ${aVal})(x + ${aVal}) / (x - ${aVal}) = x + ${aVal}. x → ${aVal} olduqda limit ${aVal} + ${aVal} = ${correctLimit} olur.`,
    conceptualHint:
      language === 'en'
        ? `Use difference of squares a² - b² = (a - b)(a + b) to cancel out the (x - ${aVal}) factor.`
        : language === 'tr'
        ? `İki kare farkı a² - b² = (a - b)(a + b) özdeşliğini kullanarak (x - ${aVal}) terimini sadeleştirin.`
        : language === 'ru'
        ? `Используйте формулу разности квадратов a² - b² = (a - b)(a + b), чтобы сократить множитель (x - ${aVal}).`
        : `a² - b² = (a - b)(a + b) kvadratlar fərqi düsturu ilə (x - ${aVal}) vuruğunu ixtisar edin.`,
    mistakeExplanations: {
      1:
        language === 'en'
          ? `0 occurs only when the numerator alone is 0; here the denominator is also 0, requiring algebraic reduction.`
          : language === 'tr'
          ? `0 sadece pay sıfır olduğunda çıkar; burada payda da sıfırdır ve sadeleştirme yapılmalıdır.`
          : language === 'ru'
          ? `0 получается, только если к нулю стремится лишь числитель; здесь неопределенность 0/0.`
          : `0 yalnız sürət sıfır olduqda alınır; burada məxrəc də sıfırdır və ixtisar aparılmalıdır.`,
      2:
        language === 'en'
          ? `${aVal} is just the point x approaches; x + ${aVal} equals ${correctLimit}.`
          : language === 'tr'
          ? `${aVal} sadece x'in yaklaştığı değerdir; x + ${aVal} toplamı ${correctLimit} eder.`
          : language === 'ru'
          ? `${aVal} — лишь точка, к которой стремится x; сумма x + ${aVal} дает ${correctLimit}.`
          : `${aVal} yalnız x-in yaxınlaşdığı qiymətdir; x + ${aVal} cəmi ${correctLimit} verir.`,
      3:
        language === 'en'
          ? `The 0/0 form is resolved by factorization to yield the finite limit ${correctLimit}.`
          : language === 'tr'
          ? `0/0 belirsizliği çarpanlara ayırma ile çözülür ve sonlu ${correctLimit} limitine ulaşılır.`
          : language === 'ru'
          ? `Неопределенность 0/0 устраняется сокращением и дает конечный предел ${correctLimit}.`
          : `0/0 qeyri-müəyyənliyi ixtisar vasitəsilə aradan qalxır və sonlu limit ${correctLimit}-dir.`,
    },
  });

  // 2. Dynamic Trigonometric First Remarkable Limit: lim(x->0) sin(kx) / mx = k/m
  const kCoeff = 2 + Math.floor(Math.random() * 6);
  const mCoeff = 2 + Math.floor(Math.random() * 5);
  
  questions.push({
    id: `dyn-math-trig-${now}-2`,
    question: language === 'en'
      ? `Evaluate the trigonometric limit: lim(x → 0) (sin(${kCoeff}x) / (${mCoeff}x))`
      : language === 'tr'
      ? `Trigonometrik limiti hesaplayınız: lim(x → 0) (sin(${kCoeff}x) / (${mCoeff}x))`
      : language === 'ru'
      ? `Вычислите тригонометрический предел: lim(x → 0) (sin(${kCoeff}x) / (${mCoeff}x))`
      : `Triqonometrik limiti hesablayın: lim(x → 0) (sin(${kCoeff}x) / (${mCoeff}x))`,
    options: [
      `${kCoeff}/${mCoeff}`,
      `1`,
      `0`,
      `${mCoeff}/${kCoeff}`,
    ],
    correctOptionIndex: 0,
    explanation:
      language === 'en'
        ? `According to the first fundamental limit, lim(u→0) (sin u / u) = 1. Therefore: lim(x→0) (${kCoeff}/${mCoeff}) · (sin(${kCoeff}x) / (${kCoeff}x)) = (${kCoeff}/${mCoeff}) · 1 = ${kCoeff}/${mCoeff}.`
        : language === 'tr'
        ? `Birinci önemli limite göre lim(u→0) (sin u / u) = 1. Buradan: lim(x→0) (${kCoeff}/${mCoeff}) · (sin(${kCoeff}x) / (${kCoeff}x)) = (${kCoeff}/${mCoeff}) · 1 = ${kCoeff}/${mCoeff}.`
        : language === 'ru'
        ? `Согласно первому замечательному пределу, lim(u→0) (sin u / u) = 1. Следовательно: lim(x→0) (${kCoeff}/${mCoeff}) · (sin(${kCoeff}x) / (${kCoeff}x)) = (${kCoeff}/${mCoeff}) · 1 = ${kCoeff}/${mCoeff}.`
        : `Birinci görkəmli limitə görə lim(u→0) (sin u / u) = 1. Buradan: lim(x→0) (${kCoeff}/${mCoeff}) · (sin(${kCoeff}x) / (${kCoeff}x)) = (${kCoeff}/${mCoeff}) · 1 = ${kCoeff}/${mCoeff}.`,
    conceptualHint:
      language === 'en'
        ? `Balance numerator and denominator by factor k/m so that the argument matches the sine argument.`
        : language === 'tr'
        ? `sin(kx) argümanını eşitlemek için ifadeyi k/m katsayısı ile dengeleyin.`
        : language === 'ru'
        ? `Приведите аргумент под синусом к виду sin(kx)/(kx), вынеся коэффициент ${kCoeff}/${mCoeff}.`
        : `sin(kx) arqumentini tamamlamaq üçün surət və məxrəci k/m nisbəti ilə tənzimləyin.`,
    mistakeExplanations: {
      1:
        language === 'en'
          ? `1 is a common trap overlooking the coefficients ${kCoeff} and ${mCoeff}.`
          : language === 'tr'
          ? `1 cevabı k ve m katsayıları dikkate alınmadığında yapılan yaygın hatadır.`
          : language === 'ru'
          ? `Ответ 1 возникает, если проигнорировать коэффициенты ${kCoeff} и ${mCoeff}.`
          : `1 cavabı k və m əmsalları nəzərə alınmadıqda yaranan tipik xətadır.`,
      2:
        language === 'en'
          ? `The 0/0 form does not evaluate to 0; it evaluates to ${kCoeff}/${mCoeff}.`
          : language === 'tr'
          ? `0/0 belirsizliği 0 değil, ${kCoeff}/${mCoeff} sonucunu verir.`
          : language === 'ru'
          ? `Неопределенность 0/0 раскрывается в значение ${kCoeff}/${mCoeff}.`
          : `0/0 qeyri-müəyyənliyi açıldıqda ${kCoeff}/${mCoeff} verir.`,
      3:
        language === 'en'
          ? `The fraction was inverted (${mCoeff}/${kCoeff} instead of ${kCoeff}/${mCoeff}).`
          : language === 'tr'
          ? `Oran ters çevrilmiş (${mCoeff}/${kCoeff} yerine ${kCoeff}/${mCoeff}).`
          : language === 'ru'
          ? `Дробь перевернута (${mCoeff}/${kCoeff} вместо ${kCoeff}/${mCoeff}).`
          : `Nisbət tərsinə (${mCoeff}/${kCoeff}) yazılıb.`,
    },
  });

  // 3. Dynamic Domain Calculation: f(x) = sqrt(R^2 - x^2)
  const rVal = 3 + Math.floor(Math.random() * 8);
  const rSquared = rVal * rVal;
  questions.push({
    id: `dyn-math-dom-${now}-3`,
    question: language === 'en'
      ? `Find the exact domain D(f) of the function f(x) = √(${rSquared} - x²) in the set of real numbers:`
      : language === 'tr'
      ? `f(x) = √(${rSquared} - x²) fonksiyonunun reel sayılardaki Tanım Kümesini (D(f)) bulunuz:`
      : language === 'ru'
      ? `Найдите область определения D(f) функции f(x) = √(${rSquared} - x²) на множестве действительных чисел:`
      : `f(x) = √(${rSquared} - x²) funksiyasının həqiqi ədədlər çoxluğunda Təyin Oblastını D(f) tapın:`,
    options: [
      `[-${rVal}, ${rVal}]`,
      `(-∞, -${rVal}] ∪ [${rVal}, +∞)`,
      `[0, ${rVal}]`,
      `(-${rVal}, ${rVal})`,
    ],
    correctOptionIndex: 0,
    explanation:
      language === 'en'
        ? `The radicand under a square root must be non-negative: ${rSquared} - x² ≥ 0 ⇒ x² ≤ ${rSquared} ⇒ -${rVal} ≤ x ≤ ${rVal}. The closed interval is [ -${rVal}, ${rVal} ].`
        : language === 'tr'
        ? `Karekök altındaki ifade negatif olamaz: ${rSquared} - x² ≥ 0 ⇒ x² ≤ ${rSquared} ⇒ -${rVal} ≤ x ≤ ${rVal}. Kapalı aralık [ -${rVal}, ${rVal} ] olur.`
        : language === 'ru'
        ? `Подкоренное выражение должно быть неотрицательным: ${rSquared} - x² ≥ 0 ⇒ x² ≤ ${rSquared} ⇒ -${rVal} ≤ x ≤ ${rVal}. Замкнутый отрезок [ -${rVal}, ${rVal} ].`
        : `Kvadrat kök altındakı ifadə mənfi ola bilməz: ${rSquared} - x² ≥ 0 ⇒ x² ≤ ${rSquared} ⇒ -${rVal} ≤ x ≤ ${rVal}. Parça qapalı [ -${rVal}, ${rVal} ]-dir.`,
    conceptualHint:
      language === 'en'
        ? `Solve the inequality ≥ 0 for the square root expression and remember boundary points are included.`
        : language === 'tr'
        ? `Kök altı ifade için ≥ 0 eşitsizliğini çözün ve sınır noktalarının dahil olduğunu unutmayın.`
        : language === 'ru'
        ? `Решите неравенство ${rSquared} - x² ≥ 0, учитывая, что граничные точки входят в область определения.`
        : `Kökaltı ifadə üçün ≥ 0 bərabərsizliyini həll edin və sərhəd nöqtələrinin daxil olduğunu unutmayın.`,
    mistakeExplanations: {
      1:
        language === 'en'
          ? `This is the solution to ${rSquared} - x² ≤ 0 where the radicand would be negative.`
          : language === 'tr'
          ? `Bu, ${rSquared} - x² ≤ 0 eşitsizliğinin çözümüdür (kök içinin negatif olduğu aralık).`
          : language === 'ru'
          ? `Это решение для ${rSquared} - x² ≤ 0, где подкоренное выражение отрицательно.`
          : `Bu ${rSquared} - x² ≤ 0 bərabərsizliyinin həllidir (kökaltının mənfi olduğu kənar sahə).`,
      2:
        language === 'en'
          ? `The function is also defined for negative x (e.g. for x = -${rVal}, √0 = 0 is valid).`
          : language === 'tr'
          ? `Fonksiyon negatif x değerleri için de tanımlıdır (ör. x = -${rVal} için √0 = 0).`
          : language === 'ru'
          ? `Функция определена и для отрицательных x (при x = -${rVal}, √0 = 0 определен).`
          : `Funksiya mənfi x-lər üçün də təyin olunub (məsələn x = -${rVal} üçün √0 = 0).`,
      3:
        language === 'en'
          ? `Boundary points are included because √0 = 0 is well-defined.`
          : language === 'tr'
          ? `Sınır noktaları dahildir çünkü √0 = 0 tanımlıdır.`
          : language === 'ru'
          ? `Границы отрезка включаются, так как значение √0 = 0 существует.`
          : `Sərhəd nöqtələri daxildir, çünki √0 təyin olunub.`,
    },
  });

  // 4. Dynamic Second Remarkable Limit: lim(x->inf) (1 + k/x)^x = e^k
  const kExp = 2 + Math.floor(Math.random() * 5);
  questions.push({
    id: `dyn-math-euler-${now}-4`,
    question: language === 'en'
      ? `Calculate the limit defining Euler's constant power: lim(x → ∞) (1 + ${kExp}/x)^x`
      : language === 'tr'
      ? `İkinci önemli limitin değerini hesaplayınız: lim(x → ∞) (1 + ${kExp}/x)^x`
      : language === 'ru'
      ? `Вычислите значение предела: lim(x → ∞) (1 + ${kExp}/x)^x`
      : `İkinci görkəmli limitin qiymətini hesablayın: lim(x → ∞) (1 + ${kExp}/x)^x`,
    options: [
      `e^${kExp}`,
      `e`,
      `1`,
      `${kExp}e`,
    ],
    correctOptionIndex: 0,
    explanation: `İkinci görkəmli limitin ümumi düsturuna görə lim(x→∞) (1 + k/x)^x = e^k. Burada k = ${kExp} olduğundan nəticə e^${kExp}-dir.`,
    conceptualHint: `lim(x→∞) (1 + 1/u)^u = e düsturunu xatırlayın və u = x/${kExp} əvəzləməsi aparın.`,
    mistakeExplanations: {
      1: `e yalnız k = 1 olduqda alınır; burada qüvvətdə ${kExp} var.`,
      2: `1^∞ qeyri-müəyyənlikdir və birbaşa 1-ə bərabər deyil.`,
      3: `${kExp} qüvvətə yüksəlir (e^${kExp}), əmsal kimi vurulmur.`,
    },
  });

  // 5. Dynamic Derivative Calculation: f(x) = a*x^n + b*x
  const aPoly = 2 + Math.floor(Math.random() * 5);
  const nPoly = 3 + Math.floor(Math.random() * 3);
  const bPoly = 2 + Math.floor(Math.random() * 8);
  const xAt = 1;
  const correctDeriv = aPoly * nPoly * Math.pow(xAt, nPoly - 1) + bPoly;

  questions.push({
    id: `dyn-math-deriv-${now}-5`,
    question: language === 'en'
      ? `Find the value of the derivative f'(1) for the function f(x) = ${aPoly}x^${nPoly} + ${bPoly}x:`
      : language === 'tr'
      ? `f(x) = ${aPoly}x^${nPoly} + ${bPoly}x fonksiyonunun x = 1 noktasındaki türevini f'(1) bulunuz:`
      : language === 'ru'
      ? `Найдите значение производной f'(1) для функции f(x) = ${aPoly}x^${nPoly} + ${bPoly}x:`
      : `f(x) = ${aPoly}x^${nPoly} + ${bPoly}x funksiyasının x = 1 nöqtəsindəki törəməsinin qiymətini f'(1) tapın:`,
    options: [
      `${correctDeriv}`,
      `${aPoly + bPoly}`,
      `${aPoly * nPoly}`,
      `${correctDeriv + aPoly}`,
    ],
    correctOptionIndex: 0,
    explanation: `Törəmə qaydası: (x^n)' = n·x^(n-1). f'(x) = ${aPoly * nPoly}x^${nPoly - 1} + ${bPoly}. x = 1 olduqda f'(1) = ${aPoly * nPoly}(1) + ${bPoly} = ${correctDeriv}.`,
    conceptualHint: `Qüvvət funksiyasının törəməsini tapın və sonra x = 1 qiymətini yerinə qoyun.`,
    mistakeExplanations: {
      1: `${aPoly + bPoly} sadəcə f(1) funksiyasının öz qiymətidir, törəməsi deyil.`,
      2: `${aPoly * nPoly} yalnız birinci həddin törəməsidir, ${bPoly}x həddi unudulub.`,
      3: `Hesablama xətası edilib.`,
    },
  });

  return questions;
}

function generateProceduralMatrixQuestions(count: number, language: string, difficulty: string): any[] {
  const questions: any[] = [];
  const now = Date.now();

  // 1. Dynamic 2x2 Matrix Determinant: det([[a, b], [c, d]]) = ad - bc
  const a = 2 + Math.floor(Math.random() * 6);
  const b = 1 + Math.floor(Math.random() * 5);
  const c = 2 + Math.floor(Math.random() * 4);
  const d = 3 + Math.floor(Math.random() * 6);
  const detVal = a * d - b * c;
  const detAdd = a * d + b * c;

  questions.push({
    id: `dyn-mat-det-${now}-1`,
    question: language === 'en'
      ? `Calculate the determinant of the 2×2 matrix A = [[${a}, ${b}], [${c}, ${d}]]:`
      : language === 'tr'
      ? `A = [[${a}, ${b}], [${c}, ${d}]] 2×2 matrisinin determinantını det(A) hesaplayınız:`
      : language === 'ru'
      ? `Вычислите определитель матрицы 2×2: A = [[${a}, ${b}], [${c}, ${d}]]:`
      : `A = [[${a}, ${b}], [${c}, ${d}]] 2×2 ölçülü kvadrat matrisinin determinantını det(A) hesablayın:`,
    options: [
      `${detVal}`,
      `${detAdd}`,
      `${a * d}`,
      `${b * c}`,
    ],
    correctOptionIndex: 0,
    explanation: `2x2 determinant düsturu: det(A) = a·d - b·c. det(A) = (${a} · ${d}) - (${b} · ${c}) = ${a * d} - ${b * c} = ${detVal}.`,
    conceptualHint: `Əsas diaqonal elementlərinin hasilindən köməkçi diaqonal elementlərinin hasilini çıxın: (a·d) - (b·c).`,
    mistakeExplanations: {
      1: `${detAdd} hasilləri topladıqda (${a * d} + ${b * c}) alınır, lakin düsturda çıxma işarəsidir.`,
      2: `${a * d} yalnız əsas diaqonalın hasilidir.`,
      3: `${b * c} yalnız köməkçi diaqonalın hasilidir.`,
    },
  });

  // 2. Dynamic Matrix Multiplication Dimension Compatibility
  const dimM = 2 + Math.floor(Math.random() * 4);
  const dimN = 2 + Math.floor(Math.random() * 4);
  const dimP = 2 + Math.floor(Math.random() * 4);

  questions.push({
    id: `dyn-mat-dim-${now}-2`,
    question: language === 'en'
      ? `If matrix A has size ${dimM}×${dimN} and matrix B has size ${dimN}×${dimP}, what is the exact dimension of the product matrix C = A · B?`
      : language === 'tr'
      ? `A matrisi ${dimM}×${dimN} ve B matrisi ${dimN}×${dimP} boyutundaysa, C = A · B çarpım matrisinin boyutu nedir?`
      : language === 'ru'
      ? `Если матрица A имеет размерность ${dimM}×${dimN}, а матрица B — ${dimN}×${dimP}, какова размерность результирующей матрицы C = A · B?`
      : `Əgər A matrisinin ölçüsü ${dimM}×${dimN}, B matrisinin ölçüsü isə ${dimN}×${dimP} olarsa, onların hasili olan C = A · B matrisinin ölçüsü nə olar?`,
    options: [
      `${dimM} × ${dimP}`,
      `${dimN} × ${dimN}`,
      `${dimM} × ${dimM}`,
      `Vurma əməliyyatı qeyri-mümkündür`,
    ],
    correctOptionIndex: 0,
    explanation: `Matrislərin vurulmasında daxili ölçülər (${dimN}) uyğunlaşdıqda nəticə xarici ölçülərin hasili olur: (${dimM}×${dimN}) · (${dimN}×${dimP}) = ${dimM}×${dimP}.`,
    conceptualHint: `Nəticə matrisin sətir sayı 1-ci matrisin sətir sayına (${dimM}), sütun sayı isə 2-ci matrisin sütun sayına (${dimP}) bərabərdir.`,
    mistakeExplanations: {
      1: `${dimN}×${dimN} yalnız daxili ölçülərin kvadratıdır.`,
      2: `${dimM}×${dimM} sütun sayını nəzərə almır.`,
      3: `A-nın sütun sayı B-nin sətir sayına (${dimN}) bərabər olduğu üçün vurma tamamilə mümkündür.`,
    },
  });

  // 3. Dynamic 3x3 Diagonal Determinant: det(diag(a, b, c)) = a*b*c
  const d1 = 2 + Math.floor(Math.random() * 4);
  const d2 = 2 + Math.floor(Math.random() * 4);
  const d3 = 2 + Math.floor(Math.random() * 4);
  const diagProd = d1 * d2 * d3;

  questions.push({
    id: `dyn-mat-diag-${now}-3`,
    question: language === 'en'
      ? `What is the determinant of a 3×3 diagonal matrix with diagonal elements [${d1}, ${d2}, ${d3}]?`
      : language === 'tr'
      ? `Köşegen elemanları [${d1}, ${d2}, ${d3}] olan 3×3 köşegen matrisin determinantı nedir?`
      : language === 'ru'
      ? `Чему равен определитель диагональной матрицы 3×3 с элементами [${d1}, ${d2}, ${d3}] на главной диагонали?`
      : `Əsas diaqonal elementləri [${d1}, ${d2}, ${d3}] olan 3×3 diaqonal matrisin determinantı nəyə bərabərdir?`,
    options: [
      `${diagProd}`,
      `${d1 + d2 + d3}`,
      `0`,
      `1`,
    ],
    correctOptionIndex: 0,
    explanation: `Diaqonal və ya üçbucaq matrislərin determinantı əsas diaqonal elementlərinin hasilinə bərabərdir: ${d1} · ${d2} · ${d3} = ${diagProd}.`,
    conceptualHint: `Diaqonal matrislərdə determinant xassəsini xatırlayın: det = a₁₁ · a₂₂ · a₃₃.`,
    mistakeExplanations: {
      1: `${d1 + d2 + d3} matrisin İzi-dir (Trace / tr(A)), determinantı deyil.`,
      2: `Diaqonal elementlərin heç biri sıfır olmadığı üçün determinant sıfırdan fərqlidir.`,
      3: `1 yalnız vahid matrisin (Identity matrix) determinantıdır.`,
    },
  });

  return questions;
}

function generateCurriculumQuiz(
  title: string,
  subject: string,
  text: string,
  count = 5,
  difficulty = 'medium',
  language = 'az'
) {
  const lowerTitle = (title + ' ' + subject + ' ' + text).toLowerCase();
  const pool: any[] = [];

  // 1. Procedural domain-specific math/CS questions
  if (
    lowerTitle.includes('alqoritm') ||
    lowerTitle.includes('massiv') ||
    lowerTitle.includes('algorithm') ||
    lowerTitle.includes('array') ||
    lowerTitle.includes('binary search') ||
    lowerTitle.includes('kompüter')
  ) {
    pool.push(...generateProceduralCSQuestions(count, language, difficulty));
  }
  
  if (
    lowerTitle.includes('riyaziyyat') ||
    lowerTitle.includes('funksiya') ||
    lowerTitle.includes('limit') ||
    lowerTitle.includes('math') ||
    lowerTitle.includes('kəsilməzlik') ||
    lowerTitle.includes('törəmə')
  ) {
    pool.push(...generateProceduralMathQuestions(count, language, difficulty));
  }
  
  if (
    lowerTitle.includes('matris') ||
    lowerTitle.includes('determinant') ||
    lowerTitle.includes('xətti cəbr') ||
    lowerTitle.includes('matrix')
  ) {
    pool.push(...generateProceduralMatrixQuestions(count, language, difficulty));
  }

  // 2. Dynamic NLP Synthesizer extracting concepts directly from the document's text
  const nlpQuestions = generateDynamicNLPQuestions(title, subject, text, language, difficulty);
  pool.push(...nlpQuestions);

  // Fallback procedural additions if pool is small
  if (pool.length < count) {
    pool.push(...generateProceduralCSQuestions(count, language, difficulty));
    pool.push(...generateProceduralMathQuestions(count, language, difficulty));
    pool.push(...generateProceduralMatrixQuestions(count, language, difficulty));
  }

  // Shuffle candidate pool and take exact count
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, count);

  // Shuffle individual options & re-index mistake explanations for each question
  return selected.map(shuffleQuestionOptions);
}

// 4. Diagnostic Quiz Generation Endpoint (With Custom Count & Difficulty Support)
// 4. Diagnostic Quiz Generation Endpoint (With Custom Count, Difficulty & Pedagogical Question Types)
app.post('/api/generate-quiz', async (req: Request, res: Response) => {
  const {
    text = '',
    title = 'Academic Reading',
    subject = 'General',
    language = 'az',
    count = 5,
    difficulty = 'medium',
    questionCategory = 'all',
    fresh = false,
  } = req.body;
  const langName = getLanguageName(language);
  const qCount = Math.min(Math.max(parseInt(count as string, 10) || 5, 3), 15);

  let difficultyDesc = 'undergraduate colloquium level with practical and theoretical questions';
  if (difficulty === 'easy' || difficulty === 'Introductory') {
    difficultyDesc = 'fundamental beginner level focusing on definitions, basic principles, and straightforward calculations';
  } else if (difficulty === 'hard' || difficulty === 'Advanced Research') {
    difficultyDesc = 'rigorous final university exam and competition level with deep analytical traps, multi-step problem solving, and nuanced theoretical edge cases';
  }

  let typePromptRequirement = `Mix of pedagogical question types:
- 'conceptual': deep understanding of theorems, laws and definitions.
- 'true_false': delicate statements testing common student misconceptions (options: True/False statements).
- 'spot_mistake': 4-step mathematical derivation or algorithm trace where student identifies the flawed step.
- 'calculation': applied problem scenario requiring parameter computation.`;

  if (questionCategory === 'conceptual') {
    typePromptRequirement = `Focus strictly on 'conceptual' questions: definitions, theorem boundaries, and theoretical foundations.`;
  } else if (questionCategory === 'true_false') {
    typePromptRequirement = `Focus on 'true_false' questions testing subtle counter-examples, edge cases, and delicate theoretical truths.`;
  } else if (questionCategory === 'spot_mistake') {
    typePromptRequirement = `Focus strictly on 'spot_mistake' questions: Provide a multi-step derivation or logic trace in codeOrDerivationSteps and ask where the error occurs.`;
  } else if (questionCategory === 'calculation') {
    typePromptRequirement = `Focus strictly on 'calculation' questions: concrete practical scenarios, parameters, or matrix/algorithm evaluations.`;
  }

  const cacheKey = `quiz:${language}:${title}:${difficulty}:${questionCategory}:${qCount}:${text.slice(0, 80)}`;
  if (!fresh) {
    const cached = getFromCache(cacheKey);
    if (cached) {
      return res.json({ questions: cached, _cached: true });
    }
  }

  // If Gemini API Key is available, attempt real-time generative AI
  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 10) {
    try {
      const rawText = await generateGeminiContent({
        contents: `Create exactly ${qCount} distinct, high-quality university examination questions for "${title}" (${subject}).
Difficulty: ${difficultyDesc}.
Context: """${text.slice(0, 4800)}""".

Question Type Strategy:
${typePromptRequirement}

CRITICAL ABSOLUTE LANGUAGE REQUIREMENT:
- The user's active interface language is: ${langName} (${language}).
- Every single text field: "question", each string in "options", "explanation", "conceptualHint", "scientificJustification", "codeOrDerivationSteps", and values in "mistakeExplanations" MUST BE STRICTLY WRITTEN IN ${langName.toUpperCase()}.
- Even if the context text is written in Azerbaijani or English, you MUST translate and frame all questions and options fully into ${langName.toUpperCase()}. Do not output Azerbaijani text when target language is ${langName}.

Rules:
1. Return exactly ${qCount} questions in ${langName}.
2. Each question has 4 options (or 2 for true/false) and 1 correct answer (correctOptionIndex: 0..options.length-1).
3. Set "questionType": "conceptual" | "true_false" | "spot_mistake" | "calculation".
4. Provide concise explanation and conceptualHint in ${langName}.
5. Provide mistakeExplanations mapping wrong option index to short trap reason in ${langName}.
6. For "spot_mistake" questions, populate codeOrDerivationSteps in ${langName}: array of 4 steps (e.g. ["${language === 'ru' ? 'Шаг 1' : language === 'en' ? 'Step 1' : language === 'tr' ? 'Adım 1' : 'Addım 1'}: ..."]).
7. For "true_false" questions, populate scientificJustification explaining why the statement holds or fails in ${langName}.`,
        systemInstruction: `You are an expert university examiner. Output strictly valid JSON completely and exclusively in ${langName} (${language}). Never output words from any other language.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              question: { type: Type.STRING },
              questionType: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctOptionIndex: { type: Type.INTEGER },
              explanation: { type: Type.STRING },
              conceptualHint: { type: Type.STRING },
              scientificJustification: { type: Type.STRING },
              codeOrDerivationSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
              mistakeExplanations: {
                type: Type.OBJECT,
                properties: {
                  "0": { type: Type.STRING },
                  "1": { type: Type.STRING },
                  "2": { type: Type.STRING },
                  "3": { type: Type.STRING },
                },
              },
            },
            required: ['id', 'question', 'options', 'correctOptionIndex', 'explanation', 'conceptualHint'],
          },
        },
        temperature: fresh ? 0.65 : 0.3,
      });

      const parsed = JSON.parse(rawText || '[]');
      if (Array.isArray(parsed) && parsed.length > 0) {
        if (!fresh) setToCache(cacheKey, parsed);
        return res.json({ questions: parsed, isAiGenerated: true });
      }
    } catch (error) {
      console.warn('Gemini Quiz API attempt warning:', error);
    }
  }

  const fallbackQuestions = generateCurriculumQuiz(title, subject, text, qCount, difficulty, language);
  if (!fresh) setToCache(cacheKey, fallbackQuestions);
  return res.json({ questions: fallbackQuestions, isAiGenerated: true, isFallback: true });
});

// 5. AI Mistake Diagnostic Endpoint
app.post('/api/diagnose-mistake', async (req: Request, res: Response) => {
  const {
    question = '',
    selectedOption = '',
    correctOption = '',
    documentTitle = 'Dərs Mövzusu',
    subject = 'Fənn',
    language = 'az',
  } = req.body;

  const langName = getLanguageName(language);

  try {
    const prompt = `Student made a mistake on a quiz question. Explain why their selected answer is incorrect and guide them step-by-step.
Subject: ${subject}
Topic: ${documentTitle}
Question: "${question}"
Student's Incorrect Answer: "${selectedOption}"
Correct Answer: "${correctOption}"
Target Language: ${langName}

Provide a JSON object with:
{
  "whyWrong": "Explanation of the conceptual trap (in ${langName})",
  "whereWasTheMistake": "The exact step or formula oversight (in ${langName})",
  "correctSteps": "Step-by-step derivation of the correct answer (in ${langName})",
  "examTip": "A golden rule for exams (in ${langName})"
}`;

    const rawText = await generateGeminiContent({
      contents: prompt,
      systemInstruction: `You are a warm, highly pedagogical university professor analyzing student errors strictly in ${langName}.`,
      responseMimeType: 'application/json',
      temperature: 0.3,
    });

    const parsed = JSON.parse(rawText || '{}');
    if (parsed.whyWrong && parsed.correctSteps) {
      return res.json(parsed);
    }
    throw new Error('Incomplete diagnostic');
  } catch (error) {
    console.warn('Diagnose mistake fallback:', error);
    if (language === 'az') {
      return res.json({
        whyWrong: `"${selectedOption}" variantı tələbələrin diqqətsizlikdən və ya ilkin qaydanı məhdud tətbiq etməsindən qaynaqlanan tipik çaşdırıcı variantdır.`,
        whereWasTheMistake: `Əsas diqqətdən qaçan məqam: şərtdəki sərhəd məhdudiyyəti və ya düsturun arqument əmsalı tam nəzərə alınmayıb.`,
        correctSteps: `Düzgün cavab: "${correctOption}". Dərsin tədris prinsipinə görə, əvvəlcə təyin oblastını və ya riyazi məntiq ardıcıllığını yoxlayıb həll etmək lazımdır.`,
        examTip: `İmtahan və sınaqlarda variantları tələsmədən oxuyun və istisna hallarını xüsusi yoxlayın.`,
      });
    }
    if (language === 'tr') {
      return res.json({
        whyWrong: `"${selectedOption}" seçeneği, öğrencilerin genellikle sınır koşullarını gözden kaçırmasından kaynaklanan yaygın bir çeldiricidir.`,
        whereWasTheMistake: `Hata, problemdeki kısıtlayıcı katsayının ve tanım aralığının tam dikkate alınmamasından kaynaklandı.`,
        correctSteps: `Doğru cevap: "${correctOption}". İlk ilkelerden başlayarak adım adım ilerleyin.`,
        examTip: `Sınavlarda uç durumları ve eksi/artı işaretlerini daima tekrar kontrol edin.`,
      });
    }
    if (language === 'ru') {
      return res.json({
        whyWrong: `Вариант "${selectedOption}" является типичной дистракторной ловушкой из-за неучета граничных условий.`,
        whereWasTheMistake: `Ошибка произошла на этапе применения общего правила без проверки области определения.`,
        correctSteps: `Правильный ответ: "${correctOption}". Строго следуйте аксиоматическому выводу.`,
        examTip: `На экзамене всегда проверяйте размерность величин и краевые условия.`,
      });
    }
    return res.json({
      whyWrong: `Selecting "${selectedOption}" is a common misconception where foundational constraints are overlooked.`,
      whereWasTheMistake: `The oversight occurred in not checking the boundary condition or domain restriction.`,
      correctSteps: `The correct answer is "${correctOption}". Follow the formal definition step-by-step.`,
      examTip: `Always verify edge cases before finalizing your answer.`,
    });
  }
});

// 6. Active Recall Flashcards Endpoint (With Cloze, Reverse & Leitner Optimization)
app.post('/api/generate-flashcards', async (req: Request, res: Response) => {
  const { text = '', title = 'Academic Reading', subject = 'General', language = 'az', focusSnippet = '' } = req.body;
  const langName = getLanguageName(language);

  const contextSource = focusSnippet && focusSnippet.trim().length > 15 ? focusSnippet : text;
  const cacheKey = `flashcards_v2:${language}:${title}:${contextSource.slice(0, 100)}`;
  const cached = getFromCache(cacheKey);
  if (cached) {
    return res.json({ flashcards: cached, _cached: true });
  }

  try {
    const rawText = await generateGeminiContent({
      contents: `Generate 5 pedagogical Active Recall Flashcards from "${title}" (${subject}).
Context: """${contextSource.slice(0, 7500)}""".

Produce an array of diverse flashcards with:
- "cardType": "standard" | "cloze" | "reverse" | "formula"
- "front": prompt or question (in cloze type, wrap the secret word in brackets like "[...]")
- "back": complete answer or definition
- "hint": Socratic memory hook or analogy
- "category": topic subsection
- "clozeTarget": the exact hidden term/formula for cloze cards
IMPORTANT: Write strictly in ${langName}.`,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            category: { type: Type.STRING },
            cardType: { type: Type.STRING },
            front: { type: Type.STRING },
            back: { type: Type.STRING },
            hint: { type: Type.STRING },
            clozeTarget: { type: Type.STRING },
          },
          required: ['id', 'category', 'front', 'back', 'hint'],
        },
      },
      temperature: 0.35,
    });

    const parsed = JSON.parse(rawText || '[]');
    if (Array.isArray(parsed) && parsed.length > 0) {
      setToCache(cacheKey, parsed);
      return res.json({ flashcards: parsed });
    }
    throw new Error('Empty flashcards');
  } catch (error) {
    console.warn('Flashcard fallback activated:', error);
    if (language === 'az') {
      const fallbackFlashcards = [
        {
          id: 'fc-1',
          category: 'Aksiomlar',
          cardType: 'standard',
          front: `${title} mövzusunun əsasını təşkil edən ilkin postulat nədir?`,
          back: 'Vəziyyət fəzası xətti kombinasiyalara nəzərən qapalıdır, ehtimalın normallaşmasını və enerjinin saxlanmasını təmin edir.',
          hint: '1-ci bölmədəki fundamental tərifi xatırlayın.',
        },
        {
          id: 'fc-2',
          category: 'Boşluq Doldurma',
          cardType: 'cloze',
          front: `${title} mövzusunda dayanıqlıq üçün əsas parametr [...] şərtini ödəməlidir.`,
          back: 'Mütləq qiymətcə vahiddən kiçik olmalıdır (|λ| < 1).',
          hint: 'Asimptotik yaxınlaşma şərtini düşünün.',
          clozeTarget: '|λ| < 1',
        },
        {
          id: 'fc-3',
          category: 'Mexanizm',
          cardType: 'reverse',
          front: 'Sistemin qapalı konturunda xətaların sıfıra yaxınlaşması hansı prinsipə əsaslanır?',
          back: 'Mənfi əks-əlaqə və reqressiv stabilləşmə mexanizmi.',
          hint: 'Özünü korreksiya edən sistemləri xatırlayın.',
        },
      ];
      return res.json({ flashcards: fallbackFlashcards });
    }
    if (language === 'tr') {
      const fallbackFlashcards = [
        {
          id: 'fc-1',
          category: 'Aksiyomlar',
          front: `${title} konusunun temelini oluşturan ana ilke nedir?`,
          back: 'Durum uzayı lineer kombinasyonlara kapalıdır ve olasılık korunumunu garanti eder.',
          hint: 'İlk bölümdeki tanımı hatırlayın.',
        },
      ];
      return res.json({ flashcards: fallbackFlashcards });
    }
    if (language === 'ru') {
      const fallbackFlashcards = [
        {
          id: 'fc-1',
          category: 'Аксиомы',
          front: `Какой фундаментальный постулат лежит в основе "${title}"?`,
          back: 'Пространство состояний замкнуто относительно линейных суперпозиций, гарантируя унитарность.',
          hint: 'Вспомните базовые определения Раздела 1.',
        },
      ];
      return res.json({ flashcards: fallbackFlashcards });
    }

    const fallbackFlashcards = [
      {
        id: 'fc-1',
        category: 'Axioms',
        front: `What is the foundational postulate underpinning ${title}?`,
        back: 'The state space is closed under linear combinations, preserving probability normalization and continuity.',
        hint: 'Examine the first principles described in Section 1.',
      },
    ];
    return res.json({ flashcards: fallbackFlashcards });
  }
});

// 7. Deep Dive / Custom Academic Topic Primer Generator
app.post('/api/explore-topic', async (req: Request, res: Response) => {
  const { query = 'Academic Subject', subjectField = 'General Science', targetLevel = 'Undergraduate', language = 'az' } = req.body;
  const langName = getLanguageName(language);

  const cacheKey = `explore:${language}:${query}:${subjectField}:${targetLevel}`;
  const cached = getFromCache(cacheKey);
  if (cached) {
    return res.json({ ...cached, _cached: true });
  }

  try {
    const prompt = `Student requested a comprehensive course reading treatise for topic: "${query}". Field: ${subjectField}. Level: ${targetLevel}.
IMPORTANT: Write the entire document (title, abstract, sections, headings, content) STRICTLY IN ${langName}.`;

    const rawText = await generateGeminiContent({
      contents: prompt,
      systemInstruction: `You are the Chief Academic Curator. Generate comprehensive university course readings strictly in ${langName}.`,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          authorOrSource: { type: Type.STRING },
          readingTimeMinutes: { type: Type.INTEGER },
          difficulty: { type: Type.STRING },
          abstract: { type: Type.STRING },
          sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                heading: { type: Type.STRING },
                content: { type: Type.STRING },
              },
              required: ['heading', 'content'],
            },
          },
        },
        required: ['title', 'authorOrSource', 'readingTimeMinutes', 'difficulty', 'abstract', 'sections'],
      },
      temperature: 0.3,
    });

    const parsed = JSON.parse(rawText || '{}');
    if (parsed.title && parsed.sections) {
      setToCache(cacheKey, parsed);
      return res.json(parsed);
    }
    throw new Error('Empty exploration');
  } catch (error) {
    console.warn('Explore topic fallback activated:', error);
    if (language === 'az') {
      const fallbackModule = {
        title: `${query}: Nəzəri Əsaslar və Müasir Tədqiqatlar`,
        authorOrSource: 'Alexandria Sİ Elmi Şurası',
        readingTimeMinutes: 11,
        difficulty: targetLevel,
        abstract: `${query} mövzusunun ${subjectField} kontekstində təhlili: ilkin aksiomlar, riyazi qanunauyğunluqlar və elmi tətbiqlər.`,
        sections: [
          {
            heading: '1. İlkin Aksiomlar və Tarixi İnkişaf',
            content: `${query} sahəsinin inkişafı klassik modellərin çatışmazlıqlarını aradan qaldırmaq zərurətindən yaranmışdır. Müasir elmi çərçivə problemi ciddi xətti operator cəbri ilə yenidən formalaşdıraraq, fiziki invariantların bütün koordinat sistemlərində qorunmasını təmin edir.`,
          },
          {
            heading: '2. Riyazi Formulirovka və Dinamika Qanunları',
            content: `Vəziyyət vektoru $\\psi$ əsas tənlik altında təkamül edir:\n\n$$\\frac{d\\psi}{dt} = \\mathcal{H} \\psi$$\n\nOperator ermit və məhdud olduğu üçün bütün həqiqi məxsusi qiymətlər fiziki olaraq ölçülə bilən kəmiyyətlərə uyğun gəlir. Bu yanaşma qeyri-fiziki sonsuzluqları aradan qaldırır.`,
          },
          {
            heading: '3. Müasir Tədqiqat Perspektivləri',
            content: `Müasir universitet proqramlarında ${query} qabaqcıl modelləşdirmənin təməl daşı hesab olunur. Tələbələr xüsusilə hesablama simulyasiyalarında dayanıqlılığı qoruyan metrik invariantlara diqqət yetirməlidirlər.`,
          },
        ],
      };
      return res.json(fallbackModule);
    }

    if (language === 'tr') {
      const fallbackModule = {
        title: `${query}: Kuramsal Temeller ve Modern Yaklaşımlar`,
        authorOrSource: 'Alexandria AI Bilim Kurulu',
        readingTimeMinutes: 11,
        difficulty: targetLevel,
        abstract: `${subjectField} alanında ${query} konusunun kapsamlı pedagojik analizi.`,
        sections: [
          {
            heading: '1. Temel Aksiyomlar ve Tarihsel Süreç',
            content: `${query} konusundaki kuramsal gelişmeler, klasik yaklaşımların sınırlarını aşmak ve yeni modeller kurmak amacıyla doğmuştur.`,
          },
          {
            heading: '2. Matematiksel İfadeler ve Dinamikler',
            content: `Sistem dinamikleri temel durum denklemleriyle analiz edilir ve sınır koşullarına bağlı çözümler üretilir.`,
          },
        ],
      };
      return res.json(fallbackModule);
    }

    if (language === 'ru') {
      const fallbackModule = {
        title: `${query}: Теоретические основы и современные исследования`,
        authorOrSource: 'Академический совет Alexandria AI',
        readingTimeMinutes: 11,
        difficulty: targetLevel,
        abstract: `Педагогический синтез темы "${query}" в области ${subjectField}.`,
        sections: [
          {
            heading: '1. Фундаментальные аксиомы и контекст',
            content: `Теоретическое развитие темы "${query}" было продиктовано необходимостью преодоления ограничений классических моделей.`,
          },
          {
            heading: '2. Математическая формулировка',
            content: `Эволюция вектора состояния системы подчиняется фундаментальным дифференциальным уравнениям с сохранением унитарности.`,
          },
        ],
      };
      return res.json(fallbackModule);
    }

    const fallbackModule = {
      title: `${query}: Theoretical Foundations & Contemporary Formulations`,
      authorOrSource: 'Alexandria AI Academic Syndicate',
      readingTimeMinutes: 11,
      difficulty: targetLevel,
      abstract: `A pedagogical synthesis of ${query} within ${subjectField}.`,
      sections: [
        {
          heading: '1. Foundational Axioms & Historical Context',
          content: `The theoretical emergence of ${query} addressed classical limitations in modeling complex state spaces.`,
        },
      ],
    };
    return res.json(fallbackModule);
  }
});

// 8. Text-to-Speech Lecture Audio Generator
app.post('/api/speak', async (req: Request, res: Response) => {
  const { text = '' } = req.body;

  if (!text || text.trim().length === 0) {
    return res.status(400).json({ error: 'Text is required for TTS.' });
  }

  // Client-side Web Speech API is standard and 100% free across all browsers
  return res.json({
    useWebSpeech: true,
    message: 'Browser native multi-lingual Web Speech API synthesis enabled',
  });
});

// 9. Stripe Checkout Session Creator
app.post('/api/create-checkout-session', async (req: Request, res: Response) => {
  const { tier, billing, userEmail, userId, studentId } = req.body;
  const stripeKey = process.env.STRIPE_SECRET_KEY;

  const isSemester = billing === 'semester';
  const amount = tier === 'fellow' 
    ? (isSemester ? 7450 : 1990)
    : (isSemester ? 3700 : 990);

  const productName = tier === 'fellow'
    ? `Alexandria Elmi Tədqiqatçı & Fellow (${isSemester ? 'Semestr Paketi' : 'Aylıq'})`
    : `Alexandria Tələbə Pro Abunəliyi (${isSemester ? 'Semestr Paketi' : 'Aylıq'})`;

  if (!stripeKey) {
    return res.json({
      fallbackMode: true,
      message: 'Stripe Secret Key henüz qeyd edilməyib. Test simulyasiya rejimi aktivdir.',
      planDetails: { tier, billing, amount, productName },
    });
  }

  try {
    const origin = req.headers.origin || `http://localhost:${PORT}`;
    const params = new URLSearchParams();
    params.append('payment_method_types[0]', 'card');
    params.append('line_items[0][price_data][currency]', 'azn');
    params.append('line_items[0][price_data][product_data][name]', productName);
    params.append('line_items[0][price_data][product_data][description]', `Tələbə ID: ${studentId || 'BEU-2026'}`);
    params.append('line_items[0][price_data][unit_amount]', amount.toString());
    params.append('line_items[0][quantity]', '1');
    params.append('mode', 'payment');
    if (userEmail) params.append('customer_email', userEmail);
    params.append('metadata[userId]', userId || '');
    params.append('metadata[tier]', tier || 'pro');
    params.append('success_url', `${origin}/?payment=success&tier=${tier}&session_id={CHECKOUT_SESSION_ID}`);
    params.append('cancel_url', `${origin}/?payment=cancelled`);

    const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });

    const session: any = await stripeRes.json();
    if (session.error) {
      console.warn('Stripe API response error:', session.error);
      return res.json({ fallbackMode: true, error: session.error.message });
    }

    return res.json({ url: session.url, id: session.id });
  } catch (error: any) {
    console.error('Stripe session creation error:', error);
    return res.json({ fallbackMode: true, error: error.message });
  }
});

// Vite Middleware integration
async function setupServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Alexandria AI Academic Library Server listening on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  setupServer().catch((err) => {
    console.error('Fatal Server Boot Error:', err);
    process.exit(1);
  });
}

export default app;
