import { QuizQuestion, Flashcard, QuizDifficulty } from '../types/academic';

export const LOCALIZED_QUIZZES: Record<string, Partial<Record<'az' | 'en' | 'tr' | 'ru', QuizQuestion[]>>> = {
  'quantum-superposition': {
    az: [
      {
        id: 'q1-az',
        question: 'Kvant superpozisiyası qapalı qutudakı klassik atılmış qəpik ehtimalından nə üçün köklü surətdə fərqlənir?',
        options: [
          'Çünki kvant zərrəciyi tamamilə kütləsizdir.',
          'Müşahidədən əvvəl kvant vəziyyətləri amplitudalar arasında fiziki faza interferensiyası yaradır: (c₁ + c₂)² ≠ |c₁|² + |c₂|².',
          'Klassik qəpiklər impulsun saxlanması qanununa tabe olmadığı üçün.',
          'Kvant vəziyyətlərini riyazi tənliklərlə ifadə etmək mümkün olmadığı üçün.',
        ],
        correctOptionIndex: 1,
        explanation: 'Kvant mexanikasında ehtimal amplitudaları modulu kvadratına yüksəldilməzdən əvvəl xətti toplanır; bu isə real nəticələri fiziki olaraq dəyişdirən kəsişmə interferensiya hədləri yaradır.',
        conceptualHint: 'Ştern-Gerlax təcrübəsində iki şüanı müşahidə etmədən yenidən birləşdirdikdə nə baş verdiyini xatırlayın.',
        mistakeExplanations: {
          0: 'Kvant zərrəcikləri (məsələn elektronlar və ya atomlar) kütləyə malikdir.',
          2: 'Klassik cisimlər də impulsun saxlanması qanununa tam tabedir.',
          3: 'Kvant vəziyyətləri Şredinger tənliyi və Hilbert fəzası ilə son dərəcə dəqiq riyazi təsvir olunur.',
        },
      },
      {
        id: 'q2-az',
        question: 'Şredinger tənliyinin hansı riyazi xassəsi Superpozisiya Prinsipinin mövcudluğunu birbaşa təmin edir?',
        options: [
          'Onun qeyri-xətti xaos dinamikası.',
          'Vəziyyət vektoru |ψ⟩-yə nəzərən diferensial xəttiliyi.',
          'Plank sabiti ℏ-dan asılı olmaması.',
          'Kompleks ədədlər əvəzinə yalnız həqiqi ədədlərdən istifadə etməsi.',
        ],
        correctOptionIndex: 1,
        explanation: 'Şredinger tənliyi xətti diferensial tənlik olduğu üçün onun istənilən xətti kombinasiyası α|ψ₁⟩ + β|ψ₂⟩ avtomatik olaraq tənliyin həqiqi fiziki həllidir.',
        conceptualHint: 'Xətti operator üçün L(α|ψ₁⟩ + β|ψ₂⟩) ifadəsi nəyə bərabərdir?',
        mistakeExplanations: {
          0: 'Şredinger tənliyi xəttidir, qeyri-xətti xaos sistemi deyil.',
          2: 'Şredinger tənliyi Plank sabiti ℏ-dan birbaşa asılıdır.',
          3: 'Kvant mexanikası fundamental olaraq kompleks ədədlərə (i vahidinə) əsaslanır.',
        },
      },
      {
        id: 'q3-az',
        question: 'Ətraf mühitin dekoherensiyası (Environmental Decoherence) makroskopik obyektlərdə kvant effektlərini necə aradan qaldırır?',
        options: [
          'Zərrəciklərin enerjisini sıfıra endirərək hərəkəti dayandırır.',
          'Termal mühitlə qarşılıqlı təsir sıxlıq matrisinin qeyri-diaqonal faza interferensiya hədlərini sürətlə sıfıra doğru söndürür.',
          'Şredinger tənliyini tamamilə ləğv edərək klassik Nyuton qanununu bərpa edir.',
          'Yalnız insan şüuru mühitə baxdıqda zərrəcikləri məhv edir.',
        ],
        correctOptionIndex: 1,
        explanation: 'Ətrafdakı 10²³ sayda foton və qaz molekulu ilə qarşılıqlı təsir sıxlıq matrisindəki faza əlaqələrini inanılmaz dərəcədə qısa zamanda (10⁻²⁰ saniyə) söndürür.',
        conceptualHint: 'Sıxlıq matrisinin qeyri-diaqonal (off-diagonal) elementlərinin zamandan asılı eksponensial sönməsini düşünün.',
        mistakeExplanations: {
          0: 'Dekoherensiya enerjini yox etmir, yalnız faza korrelyasiyalarını mühitə yayır.',
          2: 'Şredinger tənliyi ləğv olunmur, sistem və mühit birlikdə unitar təkamül edir.',
          3: 'Dekoherensiya obyektiv fiziki qarşılıqlı təsirdir, insan şüurundan asılı deyil.',
        },
      },
    ],
    en: [
      {
        id: 'q1-en',
        question: 'Why does quantum superposition differ fundamentally from a classical coin tossed under an opaque cup?',
        options: [
          'Because quantum particles are entirely massless.',
          'Because quantum states exhibit physical phase interference between amplitudes: (c₁ + c₂)² ≠ |c₁|² + |c₂|².',
          'Because classical coins do not obey conservation of momentum.',
          'Because quantum states cannot be described using mathematical equations.',
        ],
        correctOptionIndex: 1,
        explanation: 'In quantum mechanics, probability amplitudes add linearly before taking the squared modulus, creating cross interference terms that physically alter measurable outcomes.',
        conceptualHint: 'Consider what happens when you recombine the two beams in a Stern-Gerlach apparatus without looking.',
        mistakeExplanations: {
          0: 'Quantum particles like electrons and atoms have non-zero mass.',
          2: 'Classical coins strictly obey momentum conservation.',
          3: 'Quantum mechanics is formulated with rigorous mathematical precision in Hilbert spaces.',
        },
      },
      {
        id: 'q2-en',
        question: 'What mathematical property of the Schrödinger equation directly guarantees the Superposition Principle?',
        options: [
          'Its non-linear chaotic dynamics.',
          'Its differential linearity with respect to state vector |ψ⟩.',
          'Its complete independence from Planck constant ℏ.',
          'Its reliance on real numbers rather than complex numbers.',
        ],
        correctOptionIndex: 1,
        explanation: 'Because the Schrödinger equation is a linear differential equation, any linear combination α|ψ₁⟩ + β|ψ₂⟩ is automatically an exact solution.',
        conceptualHint: 'For a linear operator L, what does L(α|ψ₁⟩ + β|ψ₂⟩) equal?',
        mistakeExplanations: {
          0: 'The fundamental Schrödinger equation is linear, not chaotic.',
          2: 'Planck constant is an essential coefficient in the Schrödinger equation.',
          3: 'Quantum states fundamentally rely on complex numbers and probability amplitudes.',
        },
      },
    ],
    tr: [
      {
        id: 'q1-tr',
        question: 'Kuantum süperpozisyonu, kapalı kutudaki klasik yazı-tura olasılığından neden kökten farklıdır?',
        options: [
          'Kuantum parçacığının kütlesiz olması nedeniyle.',
          'Gözlem öncesinde genlikler arasında fiziksel girişim oluşması nedeniyle: (c₁ + c₂)² ≠ |c₁|² + |c₂|².',
          'Klasik paraların momentum korunumuna uymaması nedeniyle.',
          'Kuantum durumlarının matematiksel olarak tanımlanamaması nedeniyle.',
        ],
        correctOptionIndex: 1,
        explanation: 'Kuantum mekaniğinde olasılık genlikleri kareleri alınmadan önce toplanır; bu da ölçülebilir sonuçları değiştiren fiziksel girişim terimleri oluşturur.',
        conceptualHint: 'Stern-Gerlach deneyinde ayrılan iki demeti gözlem yapmadan birleştirdiğimizde ne olduğunu düşünün.',
        mistakeExplanations: {
          0: 'Kuantum parçacıkları (elektronlar, atomlar) kütleye sahiptir.',
          2: 'Klasik nesneler de momentum korunumuna uyar.',
          3: 'Kuantum durumları Hilbert uzayında tam matematiksel kesinlikle modellenir.',
        },
      },
    ],
    ru: [
      {
        id: 'q1-ru',
        question: 'Почему квантовая суперпозиция принципиально отличается от классической подброшенной монеты?',
        options: [
          'Потому что квантовые частицы не обладают массой.',
          'Потому что до измерения амплитуды испытывают физическую фазовую интерференцию: (c₁ + c₂)² ≠ |c₁|² + |c₂|².',
          'Потому что монета не подчиняется закону сохранения импульса.',
          'Потому что квантовое состояние нельзя выразить уравнениями.',
        ],
        correctOptionIndex: 1,
        explanation: 'В квантовой теории амплитуды вероятности складываются линейно до возведения в квадрат, создавая интерференционные члены, меняющие физический результат.',
        conceptualHint: 'Вспомните эксперимент Штерна-Герлаха при когерентном сведении двух пучков.',
        mistakeExplanations: {
          0: 'Квантовые частицы имеют массу покоя.',
          2: 'Классическая монета строго подчиняется законам сохранения.',
          3: 'Квантовая механика строго математически формализована в гильбертовом пространстве.',
        },
      },
    ],
  },
  'real-analysis-continuity': {
    az: [
      {
        id: 'ra-q1-az',
        question: 'Nöqtəvi kəsilməzlik ilə müntəzəm kəsilməzlik (uniform continuity) arasındakı əsas məntiqi fərq nədir?',
        options: [
          'Müntəzəm kəsilməzlikdə funksiya mütləq diferensiallanan olmalıdır.',
          'Müntəzəm kəsilməzlikdə δ radiusu yalnız ε-dan asılıdır və təyin oblastının bütün nöqtələri üçün vahid (universal) seçilir.',
          'Nöqtəvi kəsilməzlik yalnız rasional ədədlər çoxluğunda təyin olunur.',
          'Müntəzəm kəsilməzlikdə limit anlayışından istifadə edilmir.',
        ],
        correctOptionIndex: 1,
        explanation: 'Müntəzəm kəsilməzlikdə "∃ δ > 0" kvantoru "∀ x, y ∈ D" kvantorundan əvvəl gəlir. Bu səbəbdən δ seçilərkən x və y nöqtələrindən asılı ola bilməz.',
        conceptualHint: 'f(x) = 1/x funksiyasının (0, 1) intervalında 0-a yaxınlaşarkən δ-nın necə daraldığını düşünün.',
        mistakeExplanations: {
          0: 'Kəsilməzlik üçün törəmənin mövcudluğu tələb olunmur (məs: |x| kəsilməzdir amma 0-da diferensiallanmır).',
          2: 'Kəsilməzlik bütün həqiqi ədədlər çoxluğunda təyin olunur.',
          3: 'Kəsilməzlik məhz ε-δ limit tərifinə əsaslanır.',
        },
      },
    ],
  },
};

export const LOCALIZED_FLASHCARDS: Record<string, Partial<Record<'az' | 'en' | 'tr' | 'ru', Flashcard[]>>> = {
  'quantum-superposition': {
    az: [
      {
        id: 'fc1-az',
        category: 'Aksiomlar',
        front: 'Born Qaydası (Born Rule) riyazi olaraq nəyi ifadə edir?',
        back: 'Vəziyyət vektoru |ψ⟩ olan sistemdə məxsusi a_k qiymətinin ölçülmə ehtimalı P(a_k) = |⟨a_k|ψ⟩|² düsturu ilə təyin olunur.',
        hint: 'Məxsusi vəziyyət ilə mövcud vektor arasındakı daxili hasilin modulu kvadratı.',
      },
      {
        id: 'fc2-az',
        category: 'Dinamika',
        front: 'Ətraf mühitin dekoherensiyası ölçmə problemini necə izah edir?',
        back: 'Termal mühit hissəcikləri ilə fasiləsiz kvant dolaşıqlığı sıxlıq matrisinin qeyri-diaqonal faza interferensiya hədlərini eksponensial olaraq sıfıra yaxınlaşdırır.',
        hint: 'Sıxlıq matrisindəki qeyri-diaqonal elementlərin sönməsi.',
      },
    ],
    en: [
      {
        id: 'fc1-en',
        category: 'Foundations',
        front: 'What does the Born Rule state mathematically?',
        back: 'For a state vector |ψ⟩, the probability of measuring eigenvalue a_k is P(a_k) = |⟨a_k|ψ⟩|².',
        hint: 'Squared modulus of inner product.',
      },
    ],
    tr: [
      {
        id: 'fc1-tr',
        category: 'Aksiyomlar',
        front: 'Born Kuralı matematiksel olarak neyi ifade eder?',
        back: '|ψ⟩ durumundaki bir sistemde a_k özdeğerinin ölçülme olasılığı P(a_k) = |⟨a_k|ψ⟩|² formülüyle verilir.',
        hint: 'İç çarpımın karesi.',
      },
    ],
    ru: [
      {
        id: 'fc1-ru',
        category: 'Аксиомы',
        front: 'Что математически формулирует правило Борна?',
        back: 'Вероятность измерения собственного значения a_k для состояния |ψ⟩ равна P(a_k) = |⟨a_k|ψ⟩|².',
        hint: 'Квадрат модуля скалярного произведения.',
      },
    ],
  },
};

// Curriculum Question Banks categorized by subject, difficulty, and language
export function getSubjectCurriculumQuiz(
  docId: string,
  docTitle: string,
  docSubject: string,
  docText: string,
  count = 5,
  difficulty: QuizDifficulty = 'medium',
  lang: 'az' | 'en' | 'tr' | 'ru' = 'az'
): QuizQuestion[] {
  const searchStr = `${docId} ${docTitle} ${docSubject} ${docText}`.toLowerCase();

  // 1. COMPUTER SCIENCE & ALGORITHMS
  if (
    searchStr.includes('cs-algorithms') ||
    searchStr.includes('alqoritm') ||
    searchStr.includes('massiv') ||
    searchStr.includes('algorithm') ||
    searchStr.includes('binary search') ||
    searchStr.includes('array') ||
    searchStr.includes('kompüter') ||
    searchStr.includes('computer')
  ) {
    if (lang === 'az') {
      const easy: QuizQuestion[] = [
        {
          id: 'cs-easy-1',
          question: 'Massivlərin (Array) əsas xarakterik xüsusiyyəti nədir?',
          options: [
            'Eyni tipli elementlərin ardıcıl yaddaş xanalarında saxlanması.',
            'Yalnız mətn tipli simvolların saxlanması.',
            'Elementlərin yaddaşın istənilən təsadüfi yerinə səpələnməsi.',
            'Massiv ölçüsünün proqram icra olunarkən heç bir xərc olmadan avtomatik dəyişməsi.',
          ],
          correctOptionIndex: 0,
          explanation: 'Massiv eyni tipli elementləri operativ yaddaşda (RAM) ardıcıl və fasiləsiz blokda saxlayır, bu səbəbdən indekslə müraciət O(1) sabit vaxt aparır.',
          conceptualHint: 'İndeks ilə elementə birbaşa müraciət etməyin səbəbini düşünün.',
          mistakeExplanations: {
            1: 'Massivlərdə tam ədədlər, kəsr ədədlər və obyektlər də saxlanıla bilər.',
            2: 'Yaddaşda səpələnmiş strukturlar Əlaqəli Siyahılardır (Linked Lists).',
            3: 'Klassik statik massivlərin ölçüsü elan edildikdən sonra sabit qalır.',
          },
        },
        {
          id: 'cs-easy-2',
          question: '0-dan indekslənən N = 10 elementli massivin sonuncu elementinin indeksi neçədir?',
          options: ['9', '10', 'N', '11'],
          correctOptionIndex: 0,
          explanation: 'İndekslər 0-dan başladığı üçün 10 elementli massivin indeksləri 0, 1, 2, ..., 9 olur. Sonuncu indeks N - 1 = 9-dur.',
          conceptualHint: 'İlk element indeks 0-dırsa, 10-cu elementin indeksi neçə olar?',
          mistakeExplanations: {
            1: '10 indeksi "Off-by-one" xətasıdır və Massivin hüdudlarından kənara çıxma (OutOfBounds) xətası verir.',
            2: 'N simvol deyil, dəyişəndir və massivin ölçüsünü bildirir.',
            3: '11 indeksi massivin ölçüsündən böyükdür.',
          },
        },
        {
          id: 'cs-easy-3',
          question: 'Xətti Axtarış (Linear Search) alqoritmi elementləri necə axtarır?',
          options: [
            'İlk elementdən başlayaraq sona qədər bütün elementləri ardıcıl yoxlayır.',
            'Hər addımda massivi tən ortadan iki yerə bölür.',
            'Yalnız cüt indekslərdə axtarış aparır.',
            'Massivi əvvəlcə mütləq sıralayır.',
          ],
          correctOptionIndex: 0,
          explanation: 'Xətti axtarış massivin sıralanmış olmasını tələb etmir və axtarılan elementi tapana qədər hər bir elementi bir-bir ardıcıl müqayisə edir.',
          conceptualHint: 'Qarışıq kağız yığını içindən bir sənədi necə axtararsınız?',
          mistakeExplanations: {
            1: 'Massivi ortadan bölmək İkili Axtarışın (Binary Search) prinsipidir.',
            2: 'Tək indekslərdə də hədəf ola bilər.',
            3: 'Xətti axtarış üçün sıralama vacib deyil.',
          },
        },
        {
          id: 'cs-easy-4',
          question: 'Aşağıdakı mürəkkəbliklərdən hansı sabit vaxtı (ən sürətli) ifadə edir?',
          options: ['O(1)', 'O(log N)', 'O(N)', 'O(N²)'],
          correctOptionIndex: 0,
          explanation: 'O(1) mürəkkəbliyi əməliyyatın verilənlərin sayından asılı olmayaraq həmişə sabit sayda addımda bitməsini bildirir.',
          conceptualHint: 'Massivin i-ci elementini indekslə oxumağın mürəkkəbliyini xatırlayın.',
          mistakeExplanations: {
            1: 'O(log N) çox səmərəlidir, lakin N artdıqca addım sayı loqarifmik də olsa artır.',
            2: 'O(N) xətti asılılıqdır.',
            3: 'O(N²) ən yavaş asimptotik mürəkkəbliklərdəndir.',
          },
        },
        {
          id: 'cs-easy-5',
          question: 'Massivdə iki elementin yerini dəyişmək (Swap) üçün adətən nə tələb olunur?',
          options: [
            'Bir köməkçi müvəqqəti dəyişən (temp).',
            'Bütün massivi yenidən yaratmaq.',
            'Yalnız massivi tərsinə çevirmək.',
            'Xətti axtarış aparmaq.',
          ],
          correctOptionIndex: 0,
          explanation: 'İki qiymətin yerini itkisiz dəyişmək üçün bir dəyər müvəqqəti dəyişəndə saxlanılır: temp = a; a = b; b = temp;',
          conceptualHint: 'İki stəkandakı şirənin yerini dəyişmək üçün 3-cü boş stəkan lazımdırmı?',
          mistakeExplanations: {
            1: 'Bütün massivi sıfırlamaq və ya yenidən yaratmaq lazım deyil.',
            2: 'Bütün massivi tərsinə çevirmək digər elementlərin də yerini dəyişər.',
            3: 'Axtarış yer dəyişmə əməliyyatı deyil.',
          },
        },
      ];

      const medium: QuizQuestion[] = [
        {
          id: 'cs-med-1',
          question: 'İkili Axtarış (Binary Search) alqoritminin düzgün işləməsi üçün ən başlıca zəruri şərt nədir?',
          options: [
            'Massivin elementləri mütləq əvvəlcədən nizamlanmış (sıralanmış) olmalıdır.',
            'Massivin elementlərinin sayı mütləq cüt olmalıdır.',
            'Massivin bütün ədədləri yalnız müsbət tam ədədlər olmalıdır.',
            'Massivin elementləri ikilik say sistemində (0 və 1) saxlanmalıdır.',
          ],
          correctOptionIndex: 0,
          explanation: 'İkili axtarış hər addımda orta elementi hədəflə müqayisə edərək axtarış sahəsinin yarısını kənarlaşdırmaq üçün elementlərin sıralanmış olmasına əsaslanır.',
          conceptualHint: 'Əlifba sırası ilə düzülməmiş lüğətdə orta səhifəni açmağın mənası olardımı?',
          mistakeExplanations: {
            1: 'Elementlərin tək və ya cüt sayda olmasının fərqi yoxdur.',
            2: 'Massivdə mənfi və ya kəsr ədədlər də ola bilər.',
            3: '"İkili" sözü say sistemini yox, hər addımda massivi 2 hissəyə bölməyi bildirir.',
          },
        },
        {
          id: 'cs-med-2',
          question: '1024 elementli sıralanmış massivdə İkili Axtarış ən pis halda ən çox neçə müqayisə apara bilər?',
          options: ['10 müqayisə', '512 müqayisə', '1024 müqayisə', '1 müqayisə'],
          correctOptionIndex: 0,
          explanation: 'İkili axtarışın mürəkkəbliyi O(log₂ N)-dir. 1024 = 2¹⁰ olduğu üçün log₂(1024) = 10 müqayisə kifayətdir.',
          conceptualHint: '2-nin hansı qüvvəti 1024 edir?',
          mistakeExplanations: {
            1: '512 ilk addımdan sonra qalan element sayıdır, müqayisə sayı deyil.',
            2: '1024 müqayisə Xətti axtarışın ən pis halıdır.',
            3: '1 müqayisə yalnız ən yaxşı halda (hədəf dərhal ortada olanda) baş verir.',
          },
        },
        {
          id: 'cs-med-3',
          question: 'Massivdə i-ci indeksdəki elementə arr[i] müraciəti hansı formula ilə ünvanlanır?',
          options: [
            'Ünvan = Başlanğıc_Ünvan + (i × Elementin_Ölçüsü)',
            'Ünvan = Başlanğıc_Ünvan + i',
            'Ünvan = Başlanğıc_Ünvan ÷ i',
            'Ünvan = (Başlanğıc_Ünvan + i)²',
          ],
          correctOptionIndex: 0,
          explanation: 'Hər bir elementin RAM-dakı bayt ölçüsü (məsələn int üçün 4 bayt) indeksə vurulub başlanğıc ünvanın üzərinə gəlinir.',
          conceptualHint: 'Hər qutunun eni 4 sm-dirsə, 3-cü qutunun başlanğıc məsafəsi necə tapılır?',
          mistakeExplanations: {
            1: 'Elementin yaddaşda neçə bayt tutması nəzərə alınmayıb.',
            2: 'Ünvanlar bölünmür, ardıcıl toplanır.',
            3: 'Kvadratik asılılıq yoxdur.',
          },
        },
        {
          id: 'cs-med-4',
          question: 'Kompüter yaddaşında "Stack" və "Heap" anlayışları arasında massivlərin yerləşmə fərqi nədir?',
          options: [
            'Lokal sabit ölçülü massivlər Stack-də, dinamik `new` və ya `malloc` ilə ayrılanlar isə Heap-də saxlanılır.',
            'Bütün massivlər yalnız diskdə (HDD) saxlanılır.',
            'Stack yalnız qrafikləri saxlayır.',
            'Heap və Stack tamamilə eyni anlayışlardır.',
          ],
          correctOptionIndex: 0,
          explanation: 'Dinamik yaddaş ayırmaları Heap sahəsində həyata keçirilir və sərbəst ölçülü idarə olunur.',
          conceptualHint: 'Dinamik yaddaş hansı bölgədə ayrılır?',
          mistakeExplanations: {
            1: 'Aktiv proqramlar RAM-da icra olunur.',
            2: 'Stack funksiya çağırışlarını və lokal dəyişənləri saxlayır.',
            3: 'Stack və Heap fərqli yaddaş strukturlarıdır.',
          },
        },
        {
          id: 'cs-med-5',
          question: 'Sıralanmış massivdə dublikat (təkrarlanan) elementləri O(N) zamanda necə tapmaq olar?',
          options: [
            'İki göstərici (Two Pointers) metodu ilə qonşu elementləri (arr[i] == arr[i+1]) müqayisə etməklə.',
            'Bütün cütlükləri O(N²) iç-içə dövrlə yoxlamaqla.',
            'İkili axtarışı hər element üçün sıfırdan çağırmaqla.',
            'Massivi yenidən qarışdırmaqla.',
          ],
          correctOptionIndex: 0,
          explanation: 'Massiv artıq sıralandığı üçün təkrarlanan elementlər mütləq yan-yana yerləşir, ona görə də bir keçidlə O(N) tapılır.',
          conceptualHint: 'Sıralanmış sırada eyni ədədlər harda yerləşər?',
          mistakeExplanations: {
            1: 'O(N²) daha yavaşdır və sıralanmış massiv üçün artıqdır.',
            2: 'Hər element üçün ikili axtarış O(N log N) vaxt aparır.',
            3: 'Qarışdırmaq sıralamanı pozar.',
          },
        },
      ];

      const hard: QuizQuestion[] = [
        {
          id: 'cs-hard-1',
          question: 'İkili axtarışda orta indeks hesablanarkən "mid = (low + high) / 2" əvəzinə niyə "mid = low + (high - low) / 2" yazmaq daha təhlükəsizdir?',
          options: [
            'low və high çox böyük tam ədədlər olduqda (low + high) cəminin Integer Overflow (daşma) yaratmasının qarşısını almaq üçün.',
            'Bu formula prosessorda bölmə əməliyyatını aradan qaldırır.',
            'Çünki birinci düstur mənfi ədədlərdə işləmir.',
            'Dillərin standart kitabxanası mötərizəli ifadələri icra edə bilmir.',
          ],
          correctOptionIndex: 0,
          explanation: 'Əgər massivin ölçüsü 2 milyarda yaxındırsa, low + high 32-bit `signed int` həddini (2³¹ - 1) aşaraq mənfi ədədə çevrilir və array index out of bounds xətası yaradır.',
          conceptualHint: 'İki çox böyük müsbət ədədin cəmi maksimum int limitini keçərsə nə baş verir?',
          mistakeExplanations: {
            1: 'Düsturda yenə də 2-yə bölmə əməliyyatı mövcuddur.',
            2: 'Məsələ mənfi ədədlər deyil, böyük müsbət ədədlərin daşmasıdır.',
            3: 'Kompilyatorlar bütün riyazi ifadələri tam dəstəkləyir.',
          },
        },
        {
          id: 'cs-hard-2',
          question: 'Sıralanmış və sonradan k dəfə dövrü sürüşdürülmüş (Rotated Sorted Array) massivdə hədəfi O(log N) vaxtda tapmaq üçün İkili Axtarış necə modifikasiya olunmalıdır?',
          options: [
            'Hər addımda massivin hansı yarısının (sol və ya sağ) nizamlı olduğunu yoxlayıb hədəfin həmin nizamlı intervalda olub-olmadığını yoxlamaqla.',
            'Massivi əvvəlcə O(N log N) ilə yenidən sıralamaqla.',
            'Sadəcə xətti axtarışdan istifadə etməklə.',
            'Massivi tərsinə çevirməklə.',
          ],
          correctOptionIndex: 0,
          explanation: 'Dövrü sürüşdürülmüş massivdə orta element massivi 2 hissəyə bölür və bu hissələrdən ən azı biri həmişə ciddi sıralanmış qalır. Həmin hissənin sərhədlərini yoxlamaqla O(log N) saxlanılır.',
          conceptualHint: '[4, 5, 6, 7, 0, 1, 2] massivində ortadakı 7 elementinə baxdıqda sol tərəf sıralıdır yoxsa sağ?',
          mistakeExplanations: {
            1: 'Yenidən sıralamaq O(N log N) xərc tələb edir və O(log N) hədəfini pozur.',
            2: 'Xətti axtarış O(N) vaxt aparır.',
            3: 'Tərsinə çevirmək nizamı bərpa etmir.',
          },
        },
        {
          id: 'cs-hard-3',
          question: 'Dinamik massivdə (məs: C++ vector, Java ArrayList) tutum (capacity) dolduqda 2 qat genişlənmə strategiyasının amortizasiya olunmuş mürəkkəbliyi (Amortized Complexity) nədir?',
          options: [
            'O(1) amortizasiya olunmuş sabit zaman.',
            'Hər `push_back` üçün O(N) xətti zaman.',
            'O(N²) kvadratik zaman.',
            'O(log N) loqarifmik zaman.',
          ],
          correctOptionIndex: 0,
          explanation: 'Ölçü 2 qat artırıldıqda N kopyalama əməliyyatı aparılır, lakin növbəti N element əlavəsi O(1) vaxt aparır. Ümumi xərc N element üçün 2N olur, yəni element başına amortizasiya xərci O(1)-dir.',
          conceptualHint: 'N sayda əlavə üçün ümumi kopyalama xərclərinin həndəsi silsilə cəmini düşünün: 1 + 2 + 4 + ... + N = 2N.',
          mistakeExplanations: {
            1: 'O(N) yalnız massiv dolduğu tək-tük anlarda baş verir, orta amortizasiya xərci O(1)-dir.',
            2: 'Kvadratik xərc yaranmır.',
            3: 'Dinamik massivə əlavə loqarifmik deyil, sabit amortizasiyalıdır.',
          },
        },
        {
          id: 'cs-hard-4',
          question: 'Massivdə Kadane Alqoritmi (Kadane\'s Algorithm) hansı məşhur məsələni O(N) vaxtda və O(1) əlavə yaddaşla həll edir?',
          options: [
            'Maksimum Cəmə malik kəsilməz alt-massiv (Maximum Subarray Sum) məsələsini.',
            'Massivin medianını tapmaq məsələsini.',
            'Massivdəki bütün sadə ədədləri tapmağı.',
            'Massivdə dövrləri aşkar etməyi.',
          ],
          correctOptionIndex: 0,
          explanation: 'Kadane alqoritmi hər addımda `current_max = max(arr[i], current_max + arr[i])` qaydası ilə dinamik proqramlaşdırma prinsipinə əsaslanaraq maksimum kəsilməz cəmi O(N) zamanında tapır.',
          conceptualHint: 'Əgər cari cəm mənfi olarsa, onu davam etdirmək yoxsa sıfırlamaq daha sərfəlidir?',
          mistakeExplanations: {
            1: 'Medianı tapmaq üçün Quickselect O(N) istifadə olunur.',
            2: 'Sadə ədədlər üçün Eratosfen xəlbiri tətbiq olunur.',
            3: 'Dövrləri aşkar etmək Floyd (Tısbağa və Dovşan) alqoritmidir.',
          },
        },
        {
          id: 'cs-hard-5',
          question: 'N ölçülü sıralanmış massivdə İkili Axtarışın ən pis halının O(log N) olmasının riyazi isbatı hansı rekurrent tənliyə əsaslanır?',
          options: [
            'T(N) = T(N/2) + O(1), burada Master Teoreminə görə T(N) = O(log N).',
            'T(N) = 2T(N/2) + O(N).',
            'T(N) = T(N - 1) + O(1).',
            'T(N) = T(N/2) + O(N).',
          ],
          correctOptionIndex: 0,
          explanation: 'İkili axtarış hər addımda məsələnin ölçüsünü yarıya endirir (T(N/2)) və yalnız 1 müqayisə (O(1)) aparır. Master teoreminin 2-ci halına görə həll O(log N)-dir.',
          conceptualHint: 'Hər addımda neçə alt məsələ həll olunur və nə qədər vaxt sərf edilir?',
          mistakeExplanations: {
            1: '2T(N/2) + O(N) Merge Sort alqoritminin tənliyidir və O(N log N) verir.',
            2: 'T(N - 1) + O(1) Xətti Axtarışın tənliyidir və O(N) verir.',
            3: 'T(N/2) + O(N) O(N) verir.',
          },
        },
      ];

      return selectQuestionsByDifficulty(easy, medium, hard, difficulty, count);
    }

    // English / Turkish / Russian CS Banks
    if (lang === 'en') {
      const easy: QuizQuestion[] = [
        {
          id: 'cs-easy-en-1',
          question: 'What is the primary characteristic of an Array data structure?',
          options: [
            'Stores contiguous elements of the same data type in memory.',
            'Can only store text characters.',
            'Elements are scattered randomly across memory without order.',
            'Automatically expands size with zero computational cost.',
          ],
          correctOptionIndex: 0,
          explanation: 'Arrays allocate a contiguous block in RAM, allowing constant time O(1) random access via index arithmetic.',
          conceptualHint: 'Why is index-based lookup instantaneous?',
          mistakeExplanations: {
            1: 'Arrays can store integers, floats, structs, and objects.',
            2: 'Scattered structures are Linked Lists.',
            3: 'Static arrays have fixed size upon initialization.',
          },
        },
        {
          id: 'cs-easy-en-2',
          question: 'In a 0-indexed array with N = 10 elements, what is the index of the last element?',
          options: ['9', '10', 'N', '11'],
          correctOptionIndex: 0,
          explanation: 'Because indexing starts at 0, the elements are indexed from 0 to N-1, which is 9.',
          conceptualHint: 'If the first element is at index 0, what is the index of the 10th element?',
          mistakeExplanations: {
            1: 'Index 10 causes an Off-by-one OutOfBounds exception.',
            2: 'N is the variable name representing length.',
            3: 'Index 11 exceeds array bounds.',
          },
        },
        {
          id: 'cs-easy-en-3',
          question: 'How does Linear Search operate on an array?',
          options: [
            'Sequentially checks each element from start to end until a match is found.',
            'Splits the array in half at every step.',
            'Only inspects even indices.',
            'Requires the array to be sorted first.',
          ],
          correctOptionIndex: 0,
          explanation: 'Linear search sequentially iterates through every element with O(N) worst-case time without requiring sorting.',
          conceptualHint: 'How do you search for a name in an unsorted list?',
          mistakeExplanations: {
            1: 'Halving the search space is Binary Search.',
            2: 'Target can be at any index.',
            3: 'Linear search works on unsorted collections.',
          },
        },
        {
          id: 'cs-easy-en-4',
          question: 'Which of the following Big-O notations represents the fastest (constant) time?',
          options: ['O(1)', 'O(log N)', 'O(N)', 'O(N²)'],
          correctOptionIndex: 0,
          explanation: 'O(1) denotes constant time complexity where runtime is independent of input size N.',
          conceptualHint: 'Think about accessing arr[i] by index.',
          mistakeExplanations: {
            1: 'O(log N) is fast but scales with input size.',
            2: 'O(N) scales linearly.',
            3: 'O(N²) is quadratic.',
          },
        },
        {
          id: 'cs-easy-en-5',
          question: 'What is typically required to swap two elements in an array?',
          options: [
            'A temporary helper variable (temp).',
            'Rebuilding the entire array from scratch.',
            'Reversing the entire array.',
            'Running a linear search.',
          ],
          correctOptionIndex: 0,
          explanation: 'Swapping two values without data loss requires a temporary holder: temp = a; a = b; b = temp;',
          conceptualHint: 'To swap liquid between two cups, do you need a 3rd empty cup?',
          mistakeExplanations: {
            1: 'Rebuilding the array is unnecessary.',
            2: 'Reversing affects all elements.',
            3: 'Search is not a mutation operation.',
          },
        },
      ];

      const medium: QuizQuestion[] = [
        {
          id: 'cs-med-en-1',
          question: 'What is the mandatory prerequisite for Binary Search to function correctly?',
          options: [
            'The array elements must be sorted in order.',
            'The array length must be an even number.',
            'All elements must be positive integers.',
            'Elements must be stored in binary format (0s and 1s).',
          ],
          correctOptionIndex: 0,
          explanation: 'Binary search relies on sorted ordering to reliably eliminate half of the remaining search space on each comparison.',
          conceptualHint: 'Would opening a dictionary in the middle help if words were not in alphabetical order?',
          mistakeExplanations: {
            1: 'Array length can be odd or even.',
            2: 'Values can be negative or real numbers.',
            3: 'Binary refers to splitting in two, not base-2 number representation.',
          },
        },
        {
          id: 'cs-med-en-2',
          question: 'In a sorted array of 1024 elements, what is the maximum number of comparisons in worst-case Binary Search?',
          options: ['10 comparisons', '512 comparisons', '1024 comparisons', '1 comparison'],
          correctOptionIndex: 0,
          explanation: 'Binary search runtime is O(log₂ N). Since 1024 = 2¹⁰, log₂(1024) = 10 comparisons.',
          conceptualHint: 'What power of 2 equals 1024?',
          mistakeExplanations: {
            1: '512 is the number of elements remaining after 1 step, not the count of comparisons.',
            2: '1024 comparisons is the worst-case for Linear Search.',
            3: '1 comparison only occurs in the best-case scenario.',
          },
        },
        {
          id: 'cs-med-en-3',
          question: 'How is the memory address of arr[i] computed in RAM?',
          options: [
            'Address = Base_Address + (i × Element_Size)',
            'Address = Base_Address + i',
            'Address = Base_Address ÷ i',
            'Address = (Base_Address + i)²',
          ],
          correctOptionIndex: 0,
          explanation: 'Direct index lookup computes the target memory byte offset by multiplying the index by the byte size of each element.',
          conceptualHint: 'If each box is 4 bytes wide, where does box #3 start?',
          mistakeExplanations: {
            1: 'Forgets to multiply by element byte size (e.g. 4 bytes for int).',
            2: 'Memory offsets are additive, not divided.',
            3: 'Memory addresses are linear, not quadratic.',
          },
        },
        {
          id: 'cs-med-en-4',
          question: 'What is the structural difference between Stack and Heap memory allocations for arrays?',
          options: [
            'Fixed local arrays live on the Stack, while dynamically allocated arrays (`malloc`/`new`) reside in the Heap.',
            'All arrays are stored exclusively on persistent disk.',
            'Stack only stores graphics buffers.',
            'Stack and Heap are identical memory regions.',
          ],
          correctOptionIndex: 0,
          explanation: 'Stack handles rapid automatic scope-bound allocations, whereas Heap manages dynamic, developer/GC-controlled memory.',
          conceptualHint: 'Where do dynamically sized buffers get allocated?',
          mistakeExplanations: {
            1: 'Active program memory resides in RAM, not disk.',
            2: 'Stack holds local variables and call frames.',
            3: 'Stack and Heap possess entirely different lifecycles and allocation mechanics.',
          },
        },
        {
          id: 'cs-med-en-5',
          question: 'How can duplicate elements be found in a sorted array in O(N) time and O(1) extra space?',
          options: [
            'By checking adjacent elements (arr[i] == arr[i+1]) in a single linear scan.',
            'By running nested loops comparing all pairs in O(N²).',
            'By executing binary search for every element.',
            'By shuffling the array randomly.',
          ],
          correctOptionIndex: 0,
          explanation: 'Because the array is already sorted, duplicate elements are guaranteed to be adjacent.',
          conceptualHint: 'Where do identical numbers end up in a sorted sequence?',
          mistakeExplanations: {
            1: 'O(N²) is suboptimal for sorted inputs.',
            2: 'Binary search per element takes O(N log N).',
            3: 'Shuffling destroys sorted order.',
          },
        },
      ];

      const hard: QuizQuestion[] = [
        {
          id: 'cs-hard-en-1',
          question: 'Why is `mid = low + (high - low) / 2` safer than `mid = (low + high) / 2` in binary search?',
          options: [
            'To prevent 32-bit signed Integer Overflow when `low + high` exceeds 2³¹ - 1.',
            'It eliminates hardware division instructions.',
            'Because the first formula fails on negative numbers.',
            'Compilers cannot parse parenthesized additions.',
          ],
          correctOptionIndex: 0,
          explanation: 'When arrays exceed 1 billion elements, `low + high` can overflow 32-bit signed integers, yielding a negative value and causing index out of bounds crashes.',
          conceptualHint: 'What happens when the sum of two large positive 32-bit integers exceeds INT_MAX?',
          mistakeExplanations: {
            1: 'Division by 2 is still executed.',
            2: 'The root cause is large positive integer overflow.',
            3: 'Compilers fully support standard mathematical expressions.',
          },
        },
        {
          id: 'cs-hard-en-2',
          question: 'How can target search be achieved in O(log N) on a Rotated Sorted Array?',
          options: [
            'By determining which half (left or right) is normally sorted, then testing if the target falls within that sorted sub-range.',
            'By re-sorting the entire array in O(N log N).',
            'By falling back to a full linear scan.',
            'By reversing the array.',
          ],
          correctOptionIndex: 0,
          explanation: 'In a rotated sorted array, the midpoint always divides the array into at least one monotonically ordered half.',
          conceptualHint: 'In [4, 5, 6, 7, 0, 1, 2], which side of the midpoint is cleanly sorted?',
          mistakeExplanations: {
            1: 'Re-sorting destroys the O(log N) time objective.',
            2: 'Linear scan degrades runtime to O(N).',
            3: 'Reversing does not fix rotation split points.',
          },
        },
        {
          id: 'cs-hard-en-3',
          question: 'What is the amortized time complexity of appending an element to a dynamically resizing array (e.g. C++ std::vector)?',
          options: [
            'O(1) amortized constant time.',
            'O(N) linear time on every push.',
            'O(N²) quadratic time.',
            'O(log N) logarithmic time.',
          ],
          correctOptionIndex: 0,
          explanation: 'Although resizing copies N elements, geometric doubling spreads this cost across N subsequent insertions, yielding O(1) amortized cost.',
          conceptualHint: 'Sum the doubling costs: 1 + 2 + 4 + ... + N = 2N total operations for N insertions.',
          mistakeExplanations: {
            1: 'O(N) only occurs infrequently during reallocation.',
            2: 'Cost is not quadratic.',
            3: 'Insertion does not involve logarithmic tree traversals.',
          },
        },
      ];

      return selectQuestionsByDifficulty(easy, medium, hard, difficulty, count);
    }

    if (lang === 'tr') {
      const easy: QuizQuestion[] = [
        {
          id: 'cs-easy-tr-1',
          question: 'Dizi (Array) veri yapısının en temel özelliği nedir?',
          options: [
            'Aynı türdeki elemanları bellekte ardışık ve kesintisiz blokta saklaması.',
            'Yalnızca metin karakterlerini depolayabilmesi.',
            'Elemanların belleğe rastgele dağıtılması.',
            'Boyutunun çalışma anında hiçbir maliyet olmadan sınırsız genişlemesi.',
          ],
          correctOptionIndex: 0,
          explanation: 'Diziler bellekte ardışık yerleşir; bu sayede indeks ile erişim O(1) sabit sürede gerçekleşir.',
          conceptualHint: 'İndeks ile doğrudan erişimin neden sabit sürede olduğunu düşünün.',
          mistakeExplanations: {
            1: 'Diziler tamsayı, ondalıklı sayı ve nesneleri de saklayabilir.',
            2: 'Belleğe dağıtılan yapılar Bağlı Listelerdir (Linked List).',
            3: 'Statik dizilerin boyutu sabittir.',
          },
        },
        {
          id: 'cs-easy-tr-2',
          question: '0 tabanlı indekslenen N = 10 elemanlı bir dizinin son elemanının indeksi kaçtır?',
          options: ['9', '10', 'N', '11'],
          correctOptionIndex: 0,
          explanation: 'İndeksler 0\'dan başladığı için son elemanın indeksi N - 1 = 9\'dur.',
          conceptualHint: 'İlk eleman 0 ise 10. elemanın indeksi ne olur?',
          mistakeExplanations: {
            1: '10 indeksi dizi sınırlarını aşar (IndexOutOfBounds).',
            2: 'N eleman sayısıdır.',
            3: '11 sınırların çok dışındadır.',
          },
        },
      ];

      const medium: QuizQuestion[] = [
        {
          id: 'cs-med-tr-1',
          question: 'İkili Arama (Binary Search) algoritmasının doğru çalışabilmesi için zorunlu şart nedir?',
          options: [
            'Dizi elemanlarının önceden sıralanmış olması.',
            'Dizi eleman sayısının mutlaka çift olması.',
            'Tüm elemanların pozitif olması.',
            'Elemanların ikilik (0 ve 1) sayı sisteminde olması.',
          ],
          correctOptionIndex: 0,
          explanation: 'İkili arama her adımda arama uzayını yarıya indirebilmek için sıralı düzene ihtiyaç duyar.',
          conceptualHint: 'Alfabetik olmayan bir sözlükte orta sayfayı açmanın faydası olur mu?',
          mistakeExplanations: {
            1: 'Eleman sayısı tek veya çift olabilir.',
            2: 'Negatif sayılar da sıralı olabilir.',
            3: 'İkili kelimesi ikiye bölmeyi ifade eder.',
          },
        },
        {
          id: 'cs-med-tr-2',
          question: '1024 elemanlı sıralı bir dizide İkili Arama en kötü durumda en fazla kaç karşılaştırma yapar?',
          options: ['10 karşılaştırma', '512 karşılaştırma', '1024 karşılaştırma', '1 karşılaştırma'],
          correctOptionIndex: 0,
          explanation: 'İkili aramanın karmaşıklığı O(log₂ N)\'dir. 1024 = 2¹⁰ olduğu için en fazla 10 adım sürer.',
          conceptualHint: '2\'nin hangi kuvveti 1024 eder?',
          mistakeExplanations: {
            1: '512 ilk adımdan sonra kalan eleman sayısıdır.',
            2: '1024 Lineer Arama için geçerlidir.',
            3: '1 sadece en iyi durumda mümkündür.',
          },
        },
      ];

      const hard: QuizQuestion[] = [
        {
          id: 'cs-hard-tr-1',
          question: 'İkili aramada `mid = (low + high) / 2` yerine neden `mid = low + (high - low) / 2` tercih edilir?',
          options: [
            'Büyük tamsayılarda `low + high` toplamının tamsayı taşmasına (Integer Overflow) yol açmasını önlemek için.',
            'Bölme işlemini hızlandırmak için.',
            'Negatif sayılarda çalışmadığı için.',
            'Derleyiciler parantezli toplama yapamadığı için.',
          ],
          correctOptionIndex: 0,
          explanation: 'Büyük dizilerde iki indeksin toplamı 32-bit işaretli tamsayı sınırını aşarak eksi değere dönüşebilir.',
          conceptualHint: 'İki çok büyük pozitif sayının toplamı maksimum sınırı aşarsa ne olur?',
          mistakeExplanations: {
            1: 'İki formülde de bölme işlemi vardır.',
            2: 'Asıl neden tamsayı taşmasıdır.',
            3: 'Derleyiciler tüm ifadeleri destekler.',
          },
        },
      ];

      return selectQuestionsByDifficulty(easy, medium, hard, difficulty, count);
    }

    if (lang === 'ru') {
      const easy: QuizQuestion[] = [
        {
          id: 'cs-easy-ru-1',
          question: 'Каково ключевое свойство структуры данных Массив (Array)?',
          options: [
            'Хранение однотипных элементов в непрерывном блоке оперативной памяти.',
            'Возможность хранить только символы.',
            'Случайное расположение элементов в памяти.',
            'Бесплатное динамическое расширение размера.',
          ],
          correctOptionIndex: 0,
          explanation: 'Массив располагается в непрерывной памяти, что обеспечивает доступ по индексу за константное время O(1).',
          conceptualHint: 'Почему доступ по индексу происходит мгновенно?',
          mistakeExplanations: {
            1: 'В массивах можно хранить любые типы данных.',
            2: 'Разрозненное хранение характерно для Связных списков.',
            3: 'Размер статического массива фиксирован.',
          },
        },
        {
          id: 'cs-easy-ru-2',
          question: 'В массиве из 10 элементов с индексацией от 0 каков индекс последнего элемента?',
          options: ['9', '10', 'N', '11'],
          correctOptionIndex: 0,
          explanation: 'Индексы нумеруются от 0 до N - 1, то есть последний индекс равен 9.',
          conceptualHint: 'Если первый элемент имеет индекс 0, какой индекс у 10-го?',
          mistakeExplanations: {
            1: 'Индекс 10 вызовет ошибку выхода за границы массива (OutOfBounds).',
            2: 'N — это размерность.',
            3: 'Индекс 11 выходит за пределы.',
          },
        },
      ];

      const medium: QuizQuestion[] = [
        {
          id: 'cs-med-ru-1',
          question: 'Каково обязательное условие для корректной работы бинарного поиска (Binary Search)?',
          options: [
            'Массив должен быть предварительно отсортирован.',
            'Количество элементов должно быть четным.',
            'Все числа должны быть положительными.',
            'Элементы должны быть в двоичной системе счисления.',
          ],
          correctOptionIndex: 0,
          explanation: 'Бинарный поиск основан на отсечении половины диапазона поиска на каждом шаге, что возможно только в отсортированном массиве.',
          conceptualHint: 'Имеет ли смысл открывать середину словаря, если слова расположены не по алфавиту?',
          mistakeExplanations: {
            1: 'Количество элементов может быть любым.',
            2: 'Значения могут быть отрицательными и дробными.',
            3: 'Термин "бинарный" означает деление пополам.',
          },
        },
        {
          id: 'cs-med-ru-2',
          question: 'Сколько сравнений максимум потребуется бинарному поиску в массиве из 1024 элементов в худшем случае?',
          options: ['10 сравнений', '512 сравнений', '1024 сравнения', '1 сравнение'],
          correctOptionIndex: 0,
          explanation: 'Сложность бинарного поиска O(log₂ N). Поскольку 1024 = 2¹⁰, необходимо максимум 10 сравнений.',
          conceptualHint: 'Какая степень двойки равна 1024?',
          mistakeExplanations: {
            1: '512 — это остаток элементов после 1 шага.',
            2: '1024 — худший случай для линейного поиска.',
            3: '1 — лучший случай.',
          },
        },
      ];

      const hard: QuizQuestion[] = [
        {
          id: 'cs-hard-ru-1',
          question: 'Почему в бинарном поиске безопаснее вычислять `mid = low + (high - low) / 2` вместо `mid = (low + high) / 2`?',
          options: [
            'Для предотвращения переполнения 32-битного знакового целого (Integer Overflow) при сложении больших индексов.',
            'Для ускорения операции деления процессором.',
            'Потому что первая формула не работает с отрицательными числами.',
            'Потому что компиляторы не поддерживают скобки.',
          ],
          correctOptionIndex: 0,
          explanation: 'При размерах массива свыше миллиарда сумма двух индексов превышает INT_MAX (2³¹ - 1), уходя в отрицательные значения.',
          conceptualHint: 'Что происходит, если сумма двух больших чисел превышает лимит типа данных?',
          mistakeExplanations: {
            1: 'Деление на 2 выполняется в обоих случаях.',
            2: 'Причина в переполнении диапазона.',
            3: 'Компиляторы поддерживают все стандартные формулы.',
          },
        },
      ];

      return selectQuestionsByDifficulty(easy, medium, hard, difficulty, count);
    }
  }

  // 2. PURE & APPLIED MATHEMATICS (FUNCTIONS, LIMITS, CALCULUS)
  if (
    searchStr.includes('math-functions') ||
    searchStr.includes('riyaziyyat') ||
    searchStr.includes('funksiya') ||
    searchStr.includes('limit') ||
    searchStr.includes('math') ||
    searchStr.includes('kəsilməzlik') ||
    searchStr.includes('calculus')
  ) {
    const easy: QuizQuestion[] = [
      {
        id: 'math-easy-1',
        question: 'Aşağıdakı funksiyalardan hansı CÜT funksiyadır (f(-x) = f(x))?',
        options: ['f(x) = x² + cos(x)', 'f(x) = x³ + sin(x)', 'f(x) = x + 1', 'f(x) = x³'],
        correctOptionIndex: 0,
        explanation: 'Həm x² ((-x)² = x²), həm də cos(x) (cos(-x) = cos(x)) cüt funksiyadır. İki cüt funksiyanın cəmi də cütdür.',
        conceptualHint: 'OY oxuna nəzərən simmetrik olan funksiyanı seçin.',
        mistakeExplanations: {
          1: 'x³ və sin(x) hər ikisi Tək funksiyadır.',
          2: 'x + 1 nə təkdir, nə də cüt.',
          3: 'x³ tək funksiyadır.',
        },
      },
      {
        id: 'math-easy-2',
        question: 'f(x) = 1 / (x - 3) funksiyasının təyin oblastında hansı nöqtə daxil DEYİL?',
        options: ['x = 3', 'x = 0', 'x = -3', 'x = 1'],
        correctOptionIndex: 0,
        explanation: 'x = 3 olduqda məxrəc 3 - 3 = 0 olur və sıfra bölmə təyin olunmadığı üçün x = 3 təyin oblastına daxil deyil.',
        conceptualHint: 'Kəsrin məxrəcini sıfıra çevirən qiyməti tapın.',
        mistakeExplanations: {
          1: 'x = 0 olduqda f(0) = -1/3 təyin olunub.',
          2: 'x = -3 olduqda f(-3) = -1/6 təyin olunub.',
          3: 'x = 1 olduqda f(1) = -1/2 təyin olunub.',
        },
      },
      {
        id: 'math-easy-3',
        question: 'lim_{x → 2} (3x + 4) sadə limitinin qiyməti nəyə bərabərdir?',
        options: ['10', '7', '6', '14'],
        correctOptionIndex: 0,
        explanation: 'Xətti funksiya hər yerdə kəsilməzdir. x = 2 qiymətini birbaşa yerinə qoyuruq: 3(2) + 4 = 6 + 4 = 10.',
        conceptualHint: 'Heç bir qeyri-müəyyənlik yoxdursa, x-in qiymətini birbaşa tənlikdə yerinə yazın.',
        mistakeExplanations: {
          1: '3 + 4 = 7 hesablanıb, 2-yə vurma unudulub.',
          2: 'Yalnız 3(2) götürülüb, 4 əlavə olunmayıb.',
          3: 'Hesablama xətası.',
        },
      },
      {
        id: 'math-easy-4',
        question: 'Sabit ədədin limiti nəyə bərabərdir: lim_{x → a} C?',
        options: ['C (sabit ədədin özünə)', '0', 'a', 'Sonsuzluq'],
        correctOptionIndex: 0,
        explanation: 'Sabit funksiya x dəyişənindən asılı olmadığı üçün istənilən nöqtədə limiti həmin sabitin özünə bərabərdir.',
        conceptualHint: 'Dəyişməyən kəmiyyətin son həddi nə olar?',
        mistakeExplanations: {
          1: 'Sabit ədəd sıfır deyilsə limit sıfır olmur.',
          2: 'Limit x-in yaxınlaşdığı a qiymətinə bərabər deyil.',
          3: 'Sabit ədəd sonsuzluğa getmir.',
        },
      },
      {
        id: 'math-easy-5',
        question: 'İkinci görkəmli limit lim_{x → ∞} (1 + 1/x)^x hansı sabiti təyin edir?',
        options: ['e ≈ 2.71828...', 'π ≈ 3.14159...', '0', '1'],
        correctOptionIndex: 0,
        explanation: 'Bu limit natural loqarifmin əsası olan fundamental Eyler sabitini e təyin edir.',
        conceptualHint: 'Mürəkkəb faiz artımının limitini xatırlayın.',
        mistakeExplanations: {
          1: 'Pi çevrənin diametrə nisbətidir.',
          2: 'Limit sıfır deyil.',
          3: '1^∞ qeyri-müəyyənlikdir və 1-ə bərabər deyil.',
        },
      },
    ];

    const medium: QuizQuestion[] = [
      {
        id: 'math-med-1',
        question: 'lim_{x → 0} (sin(5x) / x) limitinin qiyməti nəyə bərabərdir?',
        options: ['5', '1', '0', 'Sonsuzluq (∞)'],
        correctOptionIndex: 0,
        explanation: 'Birinci görkəmli limit xassəsinə görə: lim_{x → 0} (sin(5x) / x) = lim_{x → 0} 5 · (sin(5x) / (5x)) = 5 · 1 = 5.',
        conceptualHint: 'Arqumentdəki 5 əmsalını tamamlamaq üçün sürət və məxrəci 5-ə vurun.',
        mistakeExplanations: {
          1: '1 cavabı 5 əmsalını nəzərə almadıqda alınır.',
          2: '0/0 qeyri-müəyyənliyi açıldıqda 5 verir.',
          3: 'Limit sonlu ədəddir.',
        },
      },
      {
        id: 'math-med-2',
        question: 'f(x) = 1 / √(4 - x²) funksiyasının təyin oblastı (D(f)) hansı aralıqdır?',
        options: ['(-2, 2)', '[-2, 2]', '(-∞, 2)', '[0, 2]'],
        correctOptionIndex: 0,
        explanation: 'Kök məxrəcdə olduğu üçün 4 - x² > 0 ciddi bərabərsizliyi ödənməlidir. Buradan (-2, 2) açıq intervalı alınır.',
        conceptualHint: 'Kök məxrəcdədirsə sıfıra bərabər ola bilərmi? Qapalı yoxsa açıq interval?',
        mistakeExplanations: {
          1: '[-2, 2] variantında x = ±2 olduqda məxrəc sıfır olur və sıfra bölmə yaranır.',
          2: '(-∞, 2) intervalında mənfi ədədlərin kökü həqiqi ədədlərdə yoxdur.',
          3: 'Mənfi simmetrik hissə nəzərə alınmayıb.',
        },
      },
      {
        id: 'math-med-3',
        question: 'lim_{x → 2} (x² - 4) / (x - 2) limitinin qiyməti nədir?',
        options: ['4', '0', '2', 'Təyin olunmayıb'],
        correctOptionIndex: 0,
        explanation: 'Sürəti vuruqlara ayırırıq: (x - 2)(x + 2) / (x - 2) = x + 2. Limiti hesablayırıq: 2 + 2 = 4.',
        conceptualHint: 'Kvadratlar fərqi düsturunu tətbiq edin: a² - b² = (a - b)(a + b).',
        mistakeExplanations: {
          1: '0 yalnız sürət 0 olduqda alına bilərdi.',
          2: '2 yalnız x-in özüdür.',
          3: '0/0 qeyri-müəyyənliyi ixtisarla açılır və 4 verir.',
        },
      },
      {
        id: 'math-med-4',
        question: 'Funksiyanın x = x₀ nöqtəsində kəsilməz olması üçün hansı şərt mütləq ödənməlidir?',
        options: [
          'Sol limit, sağ limit və nöqtədəki qiymət bir-birinə bərabər olmalıdır: lim_{x→x₀⁻} f(x) = lim_{x→x₀⁺} f(x) = f(x₀)',
          'Yalnız f(x₀) qiymətinin mövcud olması kifayətdir.',
          'Yalnız törəməsinin sıfır olması kifayətdir.',
          'Funksiya mütləq düz xətt olmalıdır.',
        ],
        correctOptionIndex: 0,
        explanation: 'Kəsilməzliyin tərifi: Sol və sağ limitlər mövcud olub bərabər olmalı və bu ortaq limit f(x₀) funksiya qiymətinə bərabər olmalıdır.',
        conceptualHint: 'Qrafiki çəkərkən qələmi vərəqdən qaldırmamaq üçün hansı 3 kəmiyyət bərabər olmalıdır?',
        mistakeExplanations: {
          1: 'Təkcə qiymətin olması bəs deyil, limit də həmin qiymətə bərabər olmalıdır.',
          2: 'Törəmənin sıfır olması ekstremum üçündür.',
          3: 'Kəsilməz funksiyalar əyri xətlər də ola bilər.',
        },
      },
    ];

    const hard: QuizQuestion[] = [
      {
        id: 'math-hard-1',
        question: 'f(x) = sin(1/x) funksiyasının x → 0 limitinin davranışı necə xarakterizə olunur?',
        options: [
          'Limit mövcud deyil, çünki funksiya [-1, 1] aralığında sonsuz tezliklə rəqs edir (osilasiya).',
          'Limit 0-a bərabərdir.',
          'Limit 1-ə bərabərdir.',
          'Limit sonsuzluğa bərabərdir.',
        ],
        correctOptionIndex: 0,
        explanation: 'x → 0 yaxınlaşdıqda 1/x sonsuzluğa gedir və sin(1/x) -1 ilə +1 arasında sonsuz tezliklə dalğalanır. Tək bir sonlu limit nöqtəsi mövcud deyil.',
        conceptualHint: 'x sıfıra yaxınlaşdıqca arqument necə dəyişir?',
        mistakeExplanations: {
          1: 'Funksiya sabit 0 qiymətinə yığılmır.',
          2: 'Maksimum qiymət 1 olsa da, limit 1 deyil.',
          3: 'Sinus həmişə [-1, 1] aralığında məhduddur.',
        },
      },
      {
        id: 'math-hard-2',
        question: 'Kəsilməzlik üçün ε-δ (Kosi) tərifində "∀ ε > 0 ∃ δ > 0" ardıcıllığının dəqiq riyazi mənası nədir?',
        options: [
          'İstənilən ε xəta payı verildikdə elə bir δ ətrafı tapmaq olar ki, |x - x₀| < δ olduqda |f(x) - L| < ε şərti ödənir.',
          'δ həmişə ε-dan böyük olmalıdır.',
          'ε yalnız tam ədədlər ola bilər.',
          'δ-nın seçimi funksiyanın qiymətindən asılı deyil.',
        ],
        correctOptionIndex: 0,
        explanation: 'Kosi tərifində ε əvvəlcədən ixtiyari kiçik müsbət ədəd kimi verilir və ona uyğun δ radiusu müəyyən edilir.',
        conceptualHint: 'Kvantorların düzülüş ardıcıllığına diqqət yetirin.',
        mistakeExplanations: {
          1: 'δ adətən ε-dan qat-qat kiçik seçilir.',
          2: 'ε istənilən həqiqi müsbət ədəddir.',
          3: 'δ birbaşa funksiyanın qrafikinin meylindən asılıdır.',
        },
      },
    ];

    if (lang === 'az') {
      return selectQuestionsByDifficulty(easy, medium, hard, difficulty, count);
    }

    if (lang === 'ru') {
      const easyRu: QuizQuestion[] = [
        {
          id: 'math-easy-ru-1',
          question: 'Какая из следующих функций является ЧЕТНОЙ (f(-x) = f(x))?',
          options: ['f(x) = x² + cos(x)', 'f(x) = x³ + sin(x)', 'f(x) = x + 1', 'f(x) = x³'],
          correctOptionIndex: 0,
          explanation: 'И x² ((-x)² = x²), и cos(x) (cos(-x) = cos(x)) являются четными функциями. Сумма двух четных функций четна.',
          conceptualHint: 'Выберите функцию, график которой симметричен относительно оси OY.',
          mistakeExplanations: {
            1: 'x³ и sin(x) обе являются нечетными функциями.',
            2: 'x + 1 не является ни четной, ни нечетной функцией.',
            3: 'x³ — нечетная функция.',
          },
        },
        {
          id: 'math-easy-ru-2',
          question: 'Какая точка НЕ входит в область определения D(f) функции f(x) = 1 / (x - 3)?',
          options: ['x = 3', 'x = 0', 'x = -3', 'x = 1'],
          correctOptionIndex: 0,
          explanation: 'При x = 3 знаменатель равен 3 - 3 = 0. Деление на ноль не определено, поэтому x = 3 исключается из D(f).',
          conceptualHint: 'Найдите значение, при котором знаменатель дроби обращается в ноль.',
          mistakeExplanations: {
            1: 'При x = 0 f(0) = -1/3 определена.',
            2: 'При x = -3 f(-3) = -1/6 определена.',
            3: 'При x = 1 f(1) = -1/2 определена.',
          },
        },
        {
          id: 'math-easy-ru-3',
          question: 'Чему равен предел функции: lim_{x → 2} (3x + 4)?',
          options: ['10', '7', '6', '14'],
          correctOptionIndex: 0,
          explanation: 'Линейная функция непрерывна всюду. Подставляем напрямую x = 2: 3(2) + 4 = 6 + 4 = 10.',
          conceptualHint: 'При отсутствии неопределенности подставьте предельное значение аргумента.',
          mistakeExplanations: {
            1: '3 + 4 = 7, пропущено умножение на 2.',
            2: 'Учтено только 3(2), не прибавлено 4.',
            3: 'Арифметическая ошибка вычисления.',
          },
        },
        {
          id: 'math-easy-ru-4',
          question: 'Чему равен предел постоянной величины: lim_{x → a} C?',
          options: ['C (самой константе)', '0', 'a', 'Бесконечность'],
          correctOptionIndex: 0,
          explanation: 'Постоянная функция не зависит от переменной x, поэтому ее предел в любой точке равен значению константы.',
          conceptualHint: 'Как меняется константа при изменении переменной?',
          mistakeExplanations: {
            1: 'Если константа не ноль, предел не равен нулю.',
            2: 'Предел равен значению константы C, а не точке a.',
            3: 'Константа имеет конечное фиксированное значение.',
          },
        },
        {
          id: 'math-easy-ru-5',
          question: 'Какую фундаментальную математическую константу определяет второй замечательный предел: lim_{x → ∞} (1 + 1/x)^x?',
          options: ['e ≈ 2.71828...', 'π ≈ 3.14159...', '0', '1'],
          correctOptionIndex: 0,
          explanation: 'Этот предел раскрывает неопределенность [1^∞] и служит определением основания натурального логарифма e.',
          conceptualHint: 'Вспомните число Эйлера и модель непрерывного сложного процента.',
          mistakeExplanations: {
            1: 'Пи — отношение длины окружности к диаметру.',
            2: 'Предел отличен от нуля.',
            3: '1^∞ — это неопределенность, а не единица.',
          },
        },
      ];

      const mediumRu: QuizQuestion[] = [
        {
          id: 'math-med-ru-1',
          question: 'Чему равно значение предела: lim_{x → 0} (sin(5x) / x)?',
          options: ['5', '1', '0', 'Бесконечность (∞)'],
          correctOptionIndex: 0,
          explanation: 'По первому замечательному пределу: lim_{x → 0} (sin(5x) / x) = lim_{x → 0} 5 · (sin(5x) / (5x)) = 5 · 1 = 5.',
          conceptualHint: 'Умножьте числитель и знаменатель на 5 для выравнивания аргумента синуса.',
          mistakeExplanations: {
            1: 'Ответ 1 получается, если проигнорировать коэффициент 5 в аргументе.',
            2: 'Неопределенность 0/0 раскрывается в 5.',
            3: 'Предел конечен.',
          },
        },
        {
          id: 'math-med-ru-2',
          question: 'Каков интервал области определения D(f) функции f(x) = 1 / √(4 - x²)?',
          options: ['(-2, 2)', '[-2, 2]', '(-∞, 2)', '[0, 2]'],
          correctOptionIndex: 0,
          explanation: 'Поскольку корень находится в знаменателе, подкоренное выражение строго положительно: 4 - x² > 0 ⇒ x² < 4 ⇒ (-2, 2).',
          conceptualHint: 'Может ли знаменатель быть равен нулю? Интервал открытый или замкнутый?',
          mistakeExplanations: {
            1: 'В точках x = ±2 знаменатель обращается в 0, поэтому границы не включаются.',
            2: 'При x < -2 под корнем возникают отрицательные числа.',
            3: 'Отрицательная симметричная ветвь также входит в область определения.',
          },
        },
        {
          id: 'math-med-ru-3',
          question: 'Чему равен предел: lim_{x → 2} (x² - 4) / (x - 2)?',
          options: ['4', '0', '2', 'Не определен'],
          correctOptionIndex: 0,
          explanation: 'Раскладываем числитель по формуле разности квадратов: (x - 2)(x + 2) / (x - 2) = x + 2. Предел: 2 + 2 = 4.',
          conceptualHint: 'Разложите числитель на множители и сократите (x - 2).',
          mistakeExplanations: {
            1: '0 был бы, если бы только числитель стремился к 0 при ненулевом знаменателе.',
            2: '2 — это лишь значение точки x.',
            3: 'Неопределенность 0/0 устраняется сокращением.',
          },
        },
        {
          id: 'math-med-ru-4',
          question: 'Какое условие необходимо и достаточно для непрерывности функции в точке x = x₀?',
          options: [
            'Левый предел, правый предел и значение в точке равны между собой: lim_{x→x₀⁻} f(x) = lim_{x→x₀⁺} f(x) = f(x₀)',
            'Достаточно лишь существования значения f(x₀).',
            'Производная функции должна быть равна нулю.',
            'График функции обязан быть прямой линией.',
          ],
          correctOptionIndex: 0,
          explanation: 'Определение непрерывности требует совпадения обоих односторонних пределов и их равенства значению функции f(x₀).',
          conceptualHint: 'Какие 3 величины должны совпадать, чтобы провести график без отрыва карандаша?',
          mistakeExplanations: {
            1: 'Значение может существовать, но пределы могут терпеть скачок.',
            2: 'Равенство производной нулю — признак экстремума, а не непрерывности.',
            3: 'Непрерывные функции могут быть сколь угодно криволинейными.',
          },
        },
      ];

      const hardRu: QuizQuestion[] = [
        {
          id: 'math-hard-ru-1',
          question: 'Как ведет себя функция f(x) = sin(1/x) при x → 0?',
          options: [
            'Предел не существует из-за бесконечной осцилляции в диапазоне [-1, 1].',
            'Предел равен 0.',
            'Предел равен 1.',
            'Предел равен бесконечности.',
          ],
          correctOptionIndex: 0,
          explanation: 'При x → 0 аргумент 1/x стремится к бесконечности, и функция бесконечно часто колеблется между -1 и 1, не приближаясь к единому значению.',
          conceptualHint: 'Что происходит с частотой колебаний синуса вблизи нуля?',
          mistakeExplanations: {
            1: 'Функция не стабилизируется в нуле.',
            2: 'Значение 1 достигается многократно, но предела нет.',
            3: 'Синус строго ограничен отрезком [-1, 1].',
          },
        },
        {
          id: 'math-hard-ru-2',
          question: 'Каков точный математический смысл определения непрерывности Коши (ε-δ): "∀ ε > 0 ∃ δ > 0"?',
          options: [
            'Для любого заданного допуска ε можно найти окрестность δ, при которой из |x - x₀| < δ следует |f(x) - L| < ε.',
            'Число δ всегда должно быть строго больше ε.',
            'Число ε может быть только целым положительным.',
            'Выбор δ совершенно не зависит от наклона графика функции.',
          ],
          correctOptionIndex: 0,
          explanation: 'По определению предела по Коши, δ подбирается в зависимости от заранее заданного положительного ε и характера функции.',
          conceptualHint: 'Обратите внимание на порядок кванторов: для любого ε существует свое δ.',
          mistakeExplanations: {
            1: 'Обычно δ значительно меньше ε.',
            2: 'ε — произвольное положительное вещественное число.',
            3: 'Величина δ напрямую определяется крутизной изменения функции.',
          },
        },
      ];

      return selectQuestionsByDifficulty(easyRu, mediumRu, hardRu, difficulty, count);
    }

    if (lang === 'en') {
      const easyEn: QuizQuestion[] = [
        {
          id: 'math-easy-en-1',
          question: 'Which of the following functions is EVEN (f(-x) = f(x))?',
          options: ['f(x) = x² + cos(x)', 'f(x) = x³ + sin(x)', 'f(x) = x + 1', 'f(x) = x³'],
          correctOptionIndex: 0,
          explanation: 'Both x² and cos(x) satisfy f(-x) = f(x). The sum of two even functions is always even.',
          conceptualHint: 'Identify the function whose graph is symmetric across the vertical y-axis.',
          mistakeExplanations: {
            1: 'x³ and sin(x) are both odd functions.',
            2: 'x + 1 is neither even nor odd.',
            3: 'x³ is an odd function.',
          },
        },
        {
          id: 'math-easy-en-2',
          question: 'Which point is EXCLUDED from the domain D(f) of f(x) = 1 / (x - 3)?',
          options: ['x = 3', 'x = 0', 'x = -3', 'x = 1'],
          correctOptionIndex: 0,
          explanation: 'At x = 3, the denominator becomes 3 - 3 = 0. Division by zero is undefined, so x = 3 is excluded from D(f).',
          conceptualHint: 'Find the root where the denominator evaluates to zero.',
          mistakeExplanations: {
            1: 'At x = 0, f(0) = -1/3 is well-defined.',
            2: 'At x = -3, f(-3) = -1/6 is well-defined.',
            3: 'At x = 1, f(1) = -1/2 is well-defined.',
          },
        },
        {
          id: 'math-easy-en-3',
          question: 'Evaluate the basic limit: lim_{x → 2} (3x + 4):',
          options: ['10', '7', '6', '14'],
          correctOptionIndex: 0,
          explanation: 'Linear polynomials are continuous everywhere. Plug in directly: 3(2) + 4 = 10.',
          conceptualHint: 'Without indeterminate forms, direct substitution yields the limit.',
          mistakeExplanations: {
            1: 'Multiplication by 2 was omitted.',
            2: 'The constant + 4 was not added.',
            3: 'Arithmetic calculation error.',
          },
        },
      ];

      const medEn: QuizQuestion[] = [
        {
          id: 'math-med-en-1',
          question: 'What is the value of the limit: lim_{x → 0} (sin(5x) / x)?',
          options: ['5', '1', '0', 'Infinity (∞)'],
          correctOptionIndex: 0,
          explanation: 'Using the fundamental limit: lim_{x → 0} 5 · (sin(5x) / (5x)) = 5 · 1 = 5.',
          conceptualHint: 'Multiply top and bottom by 5 to match the sine argument.',
          mistakeExplanations: {
            1: '1 is obtained if the coefficient 5 is ignored.',
            2: 'The 0/0 form evaluates to 5.',
            3: 'The limit is finite.',
          },
        },
        {
          id: 'math-med-en-2',
          question: 'What is the domain D(f) of the function f(x) = 1 / √(4 - x²)?',
          options: ['(-2, 2)', '[-2, 2]', '(-∞, 2)', '[0, 2]'],
          correctOptionIndex: 0,
          explanation: 'Because the root is in the denominator: 4 - x² > 0 strictly, yielding open interval (-2, 2).',
          conceptualHint: 'Can the denominator equal zero? Is the interval open or closed?',
          mistakeExplanations: {
            1: 'At x = ±2, the denominator is zero, so endpoints cannot be included.',
            2: 'For x < -2, negative values occur under the radical.',
            3: 'Negative symmetric inputs are also valid in D(f).',
          },
        },
      ];

      const hardEn: QuizQuestion[] = [
        {
          id: 'math-hard-en-1',
          question: 'What is the behavior of f(x) = sin(1/x) as x → 0?',
          options: [
            'The limit does not exist due to infinite oscillation between [-1, 1].',
            'The limit is 0.',
            'The limit is 1.',
            'The limit is infinity.',
          ],
          correctOptionIndex: 0,
          explanation: 'As x → 0, 1/x grows unboundedly and sin(1/x) oscillates infinitely fast between -1 and 1 without converging to a single value.',
          conceptualHint: 'Think about the oscillation frequency as x approaches zero.',
          mistakeExplanations: {
            1: 'The function does not settle down at zero.',
            2: '1 is touched repeatedly but not converged upon.',
            3: 'The sine function is bounded within [-1, 1].',
          },
        },
      ];

      return selectQuestionsByDifficulty(easyEn, medEn, hardEn, difficulty, count);
    }

    if (lang === 'tr') {
      const easyTr: QuizQuestion[] = [
        {
          id: 'math-easy-tr-1',
          question: 'Aşağıdaki fonksiyonlardan hangisi ÇİFT fonksiyondur (f(-x) = f(x))?',
          options: ['f(x) = x² + cos(x)', 'f(x) = x³ + sin(x)', 'f(x) = x + 1', 'f(x) = x³'],
          correctOptionIndex: 0,
          explanation: 'Hem x² hem de cos(x) çift fonksiyondur. İki çift fonksiyonun toplamı daima çifttir.',
          conceptualHint: 'Grafiği y eksenine göre simetrik olan fonksiyonu bulunuz.',
          mistakeExplanations: {
            1: 'x³ ve sin(x) tek fonksiyonlardır.',
            2: 'x + 1 ne tek ne çifttir.',
            3: 'x³ tek fonksiyondur.',
          },
        },
        {
          id: 'math-easy-tr-2',
          question: 'f(x) = 1 / (x - 3) fonksiyonunun tanım kümesine (D(f)) hangi nokta dahil DEĞİLDİR?',
          options: ['x = 3', 'x = 0', 'x = -3', 'x = 1'],
          correctOptionIndex: 0,
          explanation: 'x = 3 noktasında payda 3 - 3 = 0 olur ve sıfıra bölme tanımsızdır.',
          conceptualHint: 'Paydayı sıfır yapan değeri bulunuz.',
          mistakeExplanations: {
            1: 'x = 0 için f(0) = -1/3 tanımlıdır.',
            2: 'x = -3 için f(-3) = -1/6 tanımlıdır.',
            3: 'x = 1 için f(1) = -1/2 tanımlıdır.',
          },
        },
      ];

      const medTr: QuizQuestion[] = [
        {
          id: 'math-med-tr-1',
          question: 'lim_{x → 0} (sin(5x) / x) limitinin değeri kaçtır?',
          options: ['5', '1', '0', 'Sonsuz (∞)'],
          correctOptionIndex: 0,
          explanation: 'Birinci önemli limit kuralına göre: lim_{x → 0} 5 · (sin(5x) / (5x)) = 5 · 1 = 5.',
          conceptualHint: 'Sinüsün içindeki 5 katsayısını paydada da oluşturmak için ifadeyi 5 ile çarpıp bölün.',
          mistakeExplanations: {
            1: '1 cevabı 5 katsayısı göz ardı edildiğinde çıkar.',
            2: '0/0 belirsizliği 5 sonucunu verir.',
            3: 'Limit sonlu bir sayıdır.',
          },
        },
        {
          id: 'math-med-tr-2',
          question: 'f(x) = 1 / √(4 - x²) fonksiyonunun tanım kümesi (D(f)) hangi aralıktır?',
          options: ['(-2, 2)', '[-2, 2]', '(-∞, 2)', '[0, 2]'],
          correctOptionIndex: 0,
          explanation: 'Kök paydada yer aldığından 4 - x² > 0 kesin eşitsizliği sağlanmalıdır: (-2, 2).',
          conceptualHint: 'Kök paydada iken sıfır olabilir mi? Aralık açık mı kapalı mı olmalı?',
          mistakeExplanations: {
            1: 'x = ±2 için payda sıfır olur, sınırlar dahil edilemez.',
            2: 'x < -2 için kök içi negatif olur.',
            3: 'Negatif simetrik kısım da tanım kümesine dahildir.',
          },
        },
      ];

      const hardTr: QuizQuestion[] = [
        {
          id: 'math-hard-tr-1',
          question: 'f(x) = sin(1/x) fonksiyonunun x → 0 limitinin davranışı nasıldır?',
          options: [
            '[-1, 1] aralığında sonsuz salınım yaptığından limit yoktur.',
            'Limit 0’dır.',
            'Limit 1’dir.',
            'Limit sonsuzdur.',
          ],
          correctOptionIndex: 0,
          explanation: 'x sıfıra yaklaşırken 1/x sonsuza gider ve sinüs -1 ile 1 arasında sonsuz sıklıkla salınır; tek bir değere yaklaşmaz.',
          conceptualHint: 'Sıfırın yakınında salınım frekansını düşünün.',
          mistakeExplanations: {
            1: 'Fonksiyon sıfıra yakınsamamaktadır.',
            2: '1 değeri alınır ama limit değildir.',
            3: 'Sinüs fonksiyonu [-1, 1] aralığında sınırlıdır.',
          },
        },
      ];

      return selectQuestionsByDifficulty(easyTr, medTr, hardTr, difficulty, count);
    }

    return selectQuestionsByDifficulty(easy, medium, hard, difficulty, count);
  }

  // 3. LINEAR ALGEBRA & MATRICES
  if (
    searchStr.includes('matris') ||
    searchStr.includes('matrix') ||
    searchStr.includes('algebra') ||
    searchStr.includes('determinant')
  ) {
    const easy: QuizQuestion[] = [
      {
        id: 'mat-easy-1',
        question: 'Vahid matrisin (Identity matrix, I) əsas diaqonal elementləri nəyə bərabərdir?',
        options: ['1', '0', '-1', 'İxtiyari ədədlər'],
        correctOptionIndex: 0,
        explanation: 'Vahid matrisin əsas diaqonalındakı bütün elementlər 1, digər bütün elementləri isə 0-dır.',
        conceptualHint: 'Ədədlərdə 1 nədirsə, matrislərdə də vahid matris odur.',
        mistakeExplanations: {
          1: 'Bütün elementləri 0 olan matris Sıfır matrisdir.',
          2: 'Mənfi bir deyil, müsbət 1-dir.',
          3: 'Diaqonal sabit 1-lərdən ibarətdir.',
        },
      },
      {
        id: 'mat-easy-2',
        question: 'A = [[2, 0], [0, 3]] diaqonal matrisinin determinantı det(A) nədir?',
        options: ['6', '5', '0', '1'],
        correctOptionIndex: 0,
        explanation: 'Diaqonal matrisin determinantı əsas diaqonal elementlərinin hasilinə bərabərdir: 2 · 3 = 6.',
        conceptualHint: 'Əsas diaqonal elementlərini bir-birinə vurun.',
        mistakeExplanations: {
          1: '2 + 3 = 5 toplanıb, lakin determinant hasildir.',
          2: 'Determinant sıfır deyil.',
          3: '1 vahid matrisin determinantıdır.',
        },
      },
    ];

    const medium: QuizQuestion[] = [
      {
        id: 'mat-med-1',
        question: 'İki A (m x n) və B (p x q) matrisinin vurulması (A · B) üçün hansı zəruri şərt ödənməlidir?',
        options: [
          'Birinci matrisin sütunlarının sayı ikinci matrisin sətirlərinin sayına bərabər olmalıdır (n = p).',
          'Hər iki matrisin ölçüləri tamamilə eyni olmalıdır (m = p və n = q).',
          'Hər iki matris mütləq kvadrat matris olmalıdır.',
          'Matrislərin determinantları bərabər olmalıdır.',
        ],
        correctOptionIndex: 0,
        explanation: 'Sətirin sütuna vurulması qaydasına görə A-nın sütun sayı B-nin sətir sayına (n = p) bərabər olmalıdır.',
        conceptualHint: 'Sətir elementlərinin sayı ilə sütun elementlərinin sayı bərabər olmalıdır.',
        mistakeExplanations: {
          1: 'Ölçülərin eyni olması yalnız toplama və çıxma üçündür.',
          2: 'Düzbucaqlı matrisləri də vurmaq olar.',
          3: 'Determinant vurma üçün tələb olunmur.',
        },
      },
      {
        id: 'mat-med-2',
        question: 'Kvadrat matrisin tərsinin (A⁻¹) mövcud olması üçün zəruri və kafi şərt nədir?',
        options: [
          'Matrisin determinantı sıfırdan fərqli olmalıdır (det A ≠ 0).',
          'Matrisin bütün elementləri müsbət olmalıdır.',
          'Matris simmetrik olmalıdır.',
          'Matrisin determinantı mütləq 1 olmalıdır.',
        ],
        correctOptionIndex: 0,
        explanation: 'A⁻¹ = (1 / det A) · Adj(A) düsturuna görə det A = 0 olduqda sıfra bölmə yaranır və tərs matris mövcud olmur.',
        conceptualHint: 'Tərs matris düsturunda məxrəcdə hansı kəmiyyət dayanır?',
        mistakeExplanations: {
          1: 'Elementlər mənfi və ya sıfır da ola bilər.',
          2: 'Simmetrik olmayan matrislərin də tərsi var.',
          3: 'Determinant istənilən qeyri-sıfır ədəd ola bilər.',
        },
      },
    ];

    const hard: QuizQuestion[] = [
      {
        id: 'mat-hard-1',
        question: 'Matrisin məxsusi ədədləri (Eigenvalues, λ) hansı xarakteristik tənlikdən tapılır?',
        options: [
          'det(A - λI) = 0',
          'det(A + λI) = 1',
          'A · λ = I',
          'Trace(A) = λ²',
        ],
        correctOptionIndex: 0,
        explanation: 'Av = λv tənliyindən (A - λI)v = 0 alınır. Sıfırdan fərqli v vektorunun olması üçün xarakteristik determinant det(A - λI) = 0 olmalıdır.',
        conceptualHint: 'Vektorun istiqamətini dəyişmədən yalnız uzanmasını təsvir edən tənliyi düşünün.',
        mistakeExplanations: {
          1: 'Sağ tərəf 0 olmalıdır.',
          2: 'Matris ədədə deyil, vektora vurulur.',
          3: 'İz (Trace) bütün λ-ların cəminə bərabərdir.',
        },
      },
    ];

    return selectQuestionsByDifficulty(easy, medium, hard, difficulty, count);
  }

  // 4. DEFAULT UNIVERSAL ACADEMIC QUESTIONS
  const easy: QuizQuestion[] = [
    {
      id: 'gen-easy-1',
      question: `"${docTitle || 'Dərs'}" mövzusunun ən təməl anlayışı nəyi hədəfləyir?`,
      options: [
        'Fundamental tərifləri və ilkin qanunauyğunluqları öyrənməyi.',
        'Yalnız mürəkkəb xüsusi istisnaları əzbərləməyi.',
        'Bütün nəzəriyyəni ləğv etməyi.',
        'Mövzunu təcrübədən təcrid etməyi.',
      ],
      correctOptionIndex: 0,
      explanation: 'Hər bir akademik mövzu ilk növbədə baza anlayışların dəqiq dərk edilməsinə əsaslanır.',
      conceptualHint: 'Dərsin giriş hissəsindəki tərifləri xatırlayın.',
      mistakeExplanations: {
        1: 'İstisnalar bazanı bildikdən sonra öyrənilir.',
        2: 'Nəzəriyyə elmin əsasıdır.',
        3: 'Nəzəriyyə və tətbiq vəhdətdədir.',
      },
    },
    {
      id: 'gen-easy-2',
      question: 'Bu fənn üzrə dərsləri öyrənərkən ən birinci hansı addım atılmalıdır?',
      options: [
        'Əsas anlayış və terminlərin mənasını dəqiq mənimsəmək.',
        'Heç oxumadan birbaşa imtahana girmək.',
        'Yalnız son nəticəni təxmin etmək.',
        'Düsturları məntiqsiz əzbərləmək.',
      ],
      correctOptionIndex: 0,
      explanation: 'Terminologiyanı və konseptual təməli bilmədən məsələ həllinə keçmək olmaz.',
      conceptualHint: 'Öyrənmə piramidasının ilk pilləsi nədir?',
      mistakeExplanations: {
        1: 'Oxumadan imtahan vermək qeyri-mümkündür.',
        2: 'Təxmin etmək elmdə qəbul edilmir.',
        3: 'Məntiqsiz əzbər tez unudulur.',
      },
    },
  ];

  const medium: QuizQuestion[] = [
    {
      id: 'gen-med-1',
      question: 'Bu mövzuda tələbələrin imtahanlarda ən çox etdiyi konseptual səhv hansıdır?',
      options: [
        'Şərtdəki əsas məhdudiyyət və ya istisna hallarını nəzərə almadan ümumi qaydanı tələsik tətbiq etmək.',
        'Bütün anlayışları addım-addım yazmaq.',
        'Yoxlama üsullarından istifadə etmək.',
        'Terminlərin dəqiq tərifini bilmək.',
      ],
      correctOptionIndex: 0,
      explanation: 'İmtahan suallarında əsas tələlər məhz sərhəd şərtlərini və xüsusi istisnaları nəzərdən qaçırmaqdan yaranır.',
      conceptualHint: 'İstisna hallarını və tərifdəki məhdudiyyətləri düşünün.',
      mistakeExplanations: {
        1: 'Addım-addım yazmaq düzgün yanaşmadır.',
        2: 'Yoxlama üsulu xətaları tapmağa kömək edir.',
        3: 'Tərifləri bilmək uğurun əsasıdır.',
      },
    },
    {
      id: 'gen-med-2',
      question: 'Mövzudakı əsas modelin praktiki tətbiqində ən mühüm mərhələ nədir?',
      options: [
        'İlkin verilənlərin doğruluğunu və tələb olunan vahidləri uyğunlaşdırmaq.',
        'Yalnız son nəticəni təxmin etmək.',
        'Nəzəriyyəni oxumadan birbaşa test həll etmək.',
        'Formuladakı dəyişənləri ixtiyari ədədlərlə əvəz etmək.',
      ],
      correctOptionIndex: 0,
      explanation: 'Düzgün həll üçün ilkin parametrlərin və ölçü vahidlərinin uyğunluğu mütləq yoxlanmalıdır.',
      conceptualHint: 'Məsələ həllinə başlamazdan əvvəl nəyi yoxlayırsınız?',
      mistakeExplanations: {
        1: 'Təxmin etmək dəqiq elmlərdə yolverilməzdir.',
        2: 'Nəzəriyyəni bilmədən test həll etmək xətalara səbəb olur.',
        3: 'Dəyişənlər məsələnin şərtinə uyğun olmalıdır.',
      },
    },
  ];

  const hard: QuizQuestion[] = [
    {
      id: 'gen-hard-1',
      question: 'Mürəkkəb elmi problemlərin həllində analitik modelin sərhəd şərtlərinin rolu nədir?',
      options: [
        'Modelin yalnız hansı fiziki/riyazi diapazonda etibarlı olduğunu və kənarlaşmaları müəyyən edir.',
        'Sərhəd şərtləri yalnız təxmini xarakter daşıyır və nəticəyə təsir etmir.',
        'Bütün parametrləri sonsuzluğa çevirir.',
        'Sistemdəki dəyişənlərin sayını sıfıra endirir.',
      ],
      correctOptionIndex: 0,
      explanation: 'İstənilən nəzəri model yalnız müəyyən sərhəd şərtləri çərçivəsində dəqiq işləyir; bu hədlərdən kənarda model korrelyasiyasını itirir.',
      conceptualHint: 'Modelin keçərlilik diapazonunu düşünün.',
      mistakeExplanations: {
        1: 'Sərhəd şərtləri həllin unikallığını təmin edir.',
        2: 'Parametrlər sonsuzluğa getmir.',
        3: 'Dəyişənlərin sayı sıfırlanmır.',
      },
    },
  ];

  return selectQuestionsByDifficulty(easy, medium, hard, difficulty, count);
}

export function shuffleQuestionOptions(q: QuizQuestion): QuizQuestion {
  const oldMistakes = q.mistakeExplanations || {};

  const mapped = q.options.map((optText, origIdx) => ({
    text: optText,
    isCorrect: origIdx === q.correctOptionIndex,
    mistake: oldMistakes[origIdx],
  }));

  // Fisher-Yates shuffle
  for (let i = mapped.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [mapped[i], mapped[j]] = [mapped[j], mapped[i]];
  }

  const newOptions = mapped.map((m) => m.text);
  const newCorrectIndex = mapped.findIndex((m) => m.isCorrect);
  const newMistakes: Record<number, string> = {};
  mapped.forEach((m, idx) => {
    if (!m.isCorrect && m.mistake) {
      newMistakes[idx] = m.mistake;
    }
  });

  return {
    ...q,
    id: `${q.id}-${Math.random().toString(36).slice(2, 7)}`,
    options: newOptions,
    correctOptionIndex: newCorrectIndex,
    mistakeExplanations: newMistakes,
  };
}

function selectQuestionsByDifficulty(
  easy: QuizQuestion[],
  medium: QuizQuestion[],
  hard: QuizQuestion[],
  difficulty: QuizDifficulty,
  count: number
): QuizQuestion[] {
  // Prioritize questions from the specifically selected difficulty level
  let primaryPool: QuizQuestion[] = [];
  let secondaryPool: QuizQuestion[] = [];

  if (difficulty === 'easy') {
    primaryPool = [...easy].sort(() => Math.random() - 0.5);
    secondaryPool = [...medium, ...hard].sort(() => Math.random() - 0.5);
  } else if (difficulty === 'hard') {
    primaryPool = [...hard].sort(() => Math.random() - 0.5);
    secondaryPool = [...medium, ...easy].sort(() => Math.random() - 0.5);
  } else {
    // medium (orta)
    primaryPool = [...medium].sort(() => Math.random() - 0.5);
    secondaryPool = [...easy, ...hard].sort(() => Math.random() - 0.5);
  }

  const combined = [...primaryPool, ...secondaryPool];
  const unique: QuizQuestion[] = [];
  for (const q of combined) {
    if (!unique.some((item) => item.question === q.question)) {
      unique.push(shuffleQuestionOptions(q));
    }
    if (unique.length >= count) break;
  }

  return unique.slice(0, count);
}

export function getDocumentQuiz(
  docId: string,
  lang: 'az' | 'en' | 'tr' | 'ru',
  fallbackQuestions: QuizQuestion[] = [],
  count = 5,
  docTitle = '',
  docSubject = '',
  docText = '',
  difficulty: QuizDifficulty = 'medium'
): QuizQuestion[] {
  // Always query curriculum questions tailored by difficulty, count, and language with option shuffling!
  return getSubjectCurriculumQuiz(docId, docTitle, docSubject, docText, count, difficulty, lang);
}

export function getDocumentFlashcards(
  docId: string,
  lang: 'az' | 'en' | 'tr' | 'ru',
  fallbackCards: Flashcard[] = []
): Flashcard[] {
  const docCards = LOCALIZED_FLASHCARDS[docId];
  if (docCards && docCards[lang] && docCards[lang]!.length > 0) {
    return docCards[lang]!;
  }
  if (docCards && docCards.az && docCards.az!.length > 0 && lang === 'az') {
    return docCards.az!;
  }
  if (lang === 'az') {
    return [
      {
        id: `${docId}-fc-az-1`,
        category: 'Tədqiqat',
        front: 'Bu risalənin əsas elmi postulatı nədir?',
        back: 'Sistemin analitik modeli sərhəd şərtləri və qorunma qanunları çərçivəsində təcrid olunur.',
        hint: 'Əsas aksiom və mexanizm.',
      },
      {
        id: `${docId}-fc-az-2`,
        category: 'Analiz',
        front: 'Tələbələrin ən çox etdiyi konseptual xəta hansıdır?',
        back: 'Riyazi korrelyasiyanı birbaşa fiziki səbəbiyyət ilə qarışdırmaq və sərhəd kəsilmələrini nəzərə almamaq.',
        hint: 'Sərhəd şərtləri və operator kommutatorları.',
      },
    ];
  }
  if (lang === 'en') {
    return [
      {
        id: `${docId}-fc-en-1`,
        category: 'Research',
        front: 'What is the core postulate of this treatise?',
        back: 'The analytical model is isolated within defined boundary conditions and conservation laws.',
        hint: 'Core axiom and governing mechanism.',
      },
      {
        id: `${docId}-fc-en-2`,
        category: 'Analysis',
        front: 'What is the most common conceptual misconception?',
        back: 'Confusing statistical correlation with direct physical causation and ignoring boundary singularities.',
        hint: 'Boundary conditions and commutators.',
      },
    ];
  }
  if (lang === 'tr') {
    return [
      {
        id: `${docId}-fc-tr-1`,
        category: 'Araştırma',
        front: 'Bu risalenin temel bilimsel postülası nedir?',
        back: 'Sistemin analitik modeli tanımlı sınır koşulları ve korunum yasaları çerçevesinde incelenir.',
        hint: 'Temel aksiyom ve mekanizma.',
      },
    ];
  }
  if (lang === 'ru') {
    return [
      {
        id: `${docId}-fc-ru-1`,
        category: 'Исследование',
        front: 'В чем заключается основной постулат данного трактата?',
        back: 'Аналитическая модель системы изолируется в рамках граничных условий и законов сохранения.',
        hint: 'Базовая аксиома и механизм.',
      },
    ];
  }
  if (docCards && docCards.en && docCards.en!.length > 0) {
    return docCards.en!;
  }
  return fallbackCards;
}
