import { AcademicDocument, TeacherPersona } from '../types/academic';

export const TEACHER_PERSONAS: TeacherPersona[] = [
  {
    id: 'intuitive',
    name: 'Dr. Marcus Sterling',
    title: 'Professor of Applied Conceptual Models',
    specialty: 'Vizual Metaforalar & İntuitiv Modellər',
    pedagogy: 'Mürəkkəb abstraksiyaları və quru düsturları canlı həyati modellərə və aydın diaqramlara çevirir.',
    avatarBg: 'from-cyan-600 to-blue-900',
    greeting: "Salam! Əgər bir düstur və ya qayda sənə qəliz görünürsə, narahat olma — gəl onun vizual modelini birlikdə addım-addım açaq!",
    suggestedPrompts: [
      "Fırlanma cisimlərinin düsturlarını əzbərləmədən necə yadda saxlaya bilərəm?",
      "Nyutonun 3 qanununu gündəlik həyatdan nümunələrlə izah et.",
      "İqtisadiyyatda tələb və təklif tarazlığını sadə dillə başa sal.",
      "Bu mövzunun ən vacib vizual məntiqi nədir?",
    ],
  },
  {
    id: 'exam-prep',
    name: 'Coach Leo Rivera',
    title: 'Master Academic Examiner & Strategist',
    specialty: 'İmtahan Taktikaları & Tələ Səhvlər',
    pedagogy: 'Testlərdə ən çox düşən kritik qaydaları və tələbələrin çaşdığı məqamları dərhal aşkar edir.',
    avatarBg: 'from-rose-600 to-purple-900',
    greeting: "İmtahana hazırlaşırıq! Bütün test tələlərini və vaxt qazandıran qısa yolları birlikdə məşq edək.",
    suggestedPrompts: [
      "Bu mövzuda abituriyent və tələbələr ən çox hansı səhvləri edirlər?",
      "İmtahanda vaxt qazandıran 3 qızıl qaydanı yaz.",
      "Məni yoxlamaq üçün çətin bir sınaq sualı ver.",
      "Yan səth ilə tam səthi qarışdırmamaq üçün qısa yol nədir?",
    ],
  },
  {
    id: 'socratic',
    name: 'Prof. Eleanor Vance',
    title: 'Chair of Dialectical Pedagogy',
    specialty: 'Tənqidi Düşüncə & Sokratik Sorğu',
    pedagogy: 'Hazır cavab vermir, yönləndirici suallarla nəticəni sənin özünün tapmağına kömək edir.',
    avatarBg: 'from-amber-600 to-amber-900',
    greeting: "Xoş gəldin! Əzbərləməyə ehtiyac yoxdur, hər bir düsturun bir yaranış məntiqi var. Hansı hissə səndə sual doğurur?",
    suggestedPrompts: [
      "Niyə konusun həcmində 1/3 əmsalı var?",
      "Elektrik cərəyanı su axınına necə bənzəyir?",
      "DNT-də məlumat necə kodlaşdırılır?",
      "Sual verərək biliklərimi yoxla.",
    ],
  },
  {
    id: 'rigorous',
    name: 'Dr. Sarah Chen',
    title: 'Senior Fellow in Theoretical Foundations',
    specialty: 'Dəqiq Riyazi İsbatlar & Qanunauyğunluqlar',
    pedagogy: 'Qaydaları riyazi dəqiqliklə, ardıcıl çıxarışlarla və qüsursuz məntiqlə izah edir.',
    avatarBg: 'from-emerald-600 to-teal-900',
    greeting: "Salam. Dəqiqlik hər bir elmin bünövrəsidir. Gəl teoremləri və tərifləri pillə-pillə təhlil edək.",
    suggestedPrompts: [
      "Pifaqor teoreminin həndəsi çıxarışını göstər.",
      "Termodinamikanın 2-ci qanununun fiziki mənasını dəqiq ifadə et.",
      "Bul cəbrində De Morqan qanununu isbat et.",
      "Limit anlayışının dəqiq riyazi tərifini ver.",
    ],
  },
];

export const INITIAL_LIBRARY_DOCUMENTS: AcademicDocument[] = [
  // 1. HƏNDƏSƏ: Fırlanma Cisimləri (Silindr, Konus, Kürə, Tor)
  {
    id: 'hendese-firlanma-cisimleri',
    title: 'Həndəsə: Fırlanma Cisimləri Atlası',
    subtitle: 'Silindr, Konus, Kəsik Konus, Kürə və Hissələri: Canlı vizual modellər, fırlanma oxu, düsturlar və imtahan tələləri',
    courseName: 'Məktəb & İmtahan Hazırlığı Kursu',
    courseYear: '1-ci Kurs',
    semester: 'II Semestr',
    lessonNumber: 1,
    targetMajors: ['Bütün İxtisaslar', 'Dəqiq Elmlər', 'Mühəndislik', 'Abituriyent'],
    subject: 'Pure & Applied Mathematics',
    difficulty: 'Introductory',
    readingTime: 12,
    author: 'Riyaziyyat & Həndəsə Kafedrası',
    institutionOrSource: 'Universal Təhsil Fondu',
    year: '2026',
    accentColor: 'border-blue-500/50 shadow-blue-950/40 text-blue-400',
    iconName: 'Calculator',
    abstract: 'Tələbələrin ən çox çətinlik çəkdiyi fırlanma cisimlərinin (silindr, konus, kəsik konus, kürə və tor) tam vizual bələdçisi: fırlanma oxu nədir, oturacaq və yan səth necə açılır, bütün həcm düsturları, kəsiklər və testlərdə ən çox edilən tipik səhvlər.',
    tableOfContents: [
      { id: 'sec-1', title: '1. Fırlanma Cismi Nədir? Təməl Məntiq' },
      { id: 'sec-2', title: '2. Silindr (Düzbucaqlının fırlanması)' },
      { id: 'sec-3', title: '3. Konus və Kəsik Konus' },
      { id: 'sec-4', title: '4. Kürə və Sfera (Hissələri və Kəsikləri)' },
      { id: 'sec-5', title: '5. Tor (Simit Forması)' },
      { id: 'sec-6', title: '6. Qızıl Düsturlar Müqayisə Cədvəli' },
      { id: 'sec-7', title: '7. İmtahanda Edilən Tipik Səhvlər' },
    ],
    fullText: `1. Fırlanma Cismi Nədir? Təməl Məntiq
Fırlanma cismi — hər hansı müstəvi fiqurun (düzbucaqlı, düzbucaqlı üçbucaq, yarımçevrə) bir ox ətrafında 360° tam fırlanmasından yaranan fəza fiqurudur.
- Düzbucaqlı bir tərəfi ətrafında fırlananda -> Silindr yaranır.
- Düzbucaqlı üçbucaq kateti ətrafında fırlananda -> Konus yaranır.
- Yarımçevrə və ya dairə diametri ətrafında fırlananda -> Kürə və sfera yaranır.

2. Silindr
Silindr iki paralel bərabər dairəvi oturacaqdan və əyilmiş düzbucaqlı formalı yan səthdən ibarətdir.
- Radius: r, Hündürlük / Doğuran: h = l
- Oturacağın sahəsi: S_ot = π·r²
- Yan səthin sahəsi (açılışı düzbucaqlıdır, eni h, uzunluğu 2πr): S_yan = 2π·r·h
- Tam səthin sahəsi: S_tam = 2π·r·h + 2π·r² = 2π·r·(h + r)
- Həcmi: V = S_ot · h = π·r²·h

3. Konus və Kəsik Konus
Konus təpə nöqtəsindən və dairəvi oturacaqdan ibarətdir. Doğuranı l, hündürlüyü h, oturacaq radiusu r-dir.
Pifaqor əlaqəsi: l² = h² + r²
- S_yan = π·r·l
- S_tam = π·r·(l + r)
- Həcm: V = (1/3)·π·r²·h (Eyni ölçülü silindrin tam üçdə biridir!)

4. Kürə və Sfera
Sfera — kürənin xarici qabığıdır (yalnız sahəsi var). Kürə isə içi dolu fəza cismidir.
- Sferanın səthinin sahəsi: S = 4π·R²
- Kürənin həcmi: V = (4/3)·π·R³

5. İmtahanda Ən Çox Edilən Tipik Səhvlər
1) Doğuran (l) ilə Hündürlüyü (h) qarışdırmaq: Konusda yan səth düsturunda h yox, məhz doğuran l iştirak edir: S_yan = π·r·l!
2) Kürə ilə sferanı qarışdırmaq: Sfera içi boşdur (futbol topunun dərisi kimi), kürə içi doludur.
3) Konus həcmində 1/3 əmsalını unutmaq: Həmişə yadda saxlayın — ucu şiş olan piramida və konuslarda həcm həmişə 1/3 ilə başlayır!`,
    richHtml: `
<div class="rich-article">
  <div class="def">
    <b class="lbl">Tərif və Əsas Anlayış</b>
    Müstəvi fiqurunun hər hansı tərpənməz ox ətrafında <b>360° tam fırlanmasından</b> alınan həndəsi cismə <b>fırlanma cismi</b> deyilir.
  </div>

  <h2>1. Silindr (Silindrik Səth və Cisim)</h2>
  <div class="cols">
    <div class="card">
      <h4>Necə Yaranır?</h4>
      <p>Düzbucaqlının bir tərəfi ətrafında 360° fırlanmasından alınır. Həmin tərəf silindrin <b>hündürlüyü (h)</b> və <b>oxu</b> olur, digər tərəf isə <b>oturacağın radiusu (r)</b> olur.</p>
      <div class="formula">S_yan = 2π · r · h</div><br/>
      <div class="formula">S_tam = 2π · r · (r + h)</div><br/>
      <div class="formula">V = π · r² · h</div>
    </div>
    <div class="card vis">
      <svg viewBox="0 0 260 200">
        <ellipse cx="130" cy="40" rx="70" ry="22" fill="#E0E7FF" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="60" y1="40" x2="60" y2="150" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="200" y1="40" x2="200" y2="150" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="130" y1="40" x2="130" y2="150" stroke="#94A3B8" stroke-dasharray="4" stroke-width="2" />
        <ellipse cx="130" cy="150" rx="70" ry="22" fill="#EEF2FF" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="130" y1="150" x2="200" y2="150" stroke="#EF4444" stroke-width="2" />
        <text x="165" y="142" font-size="12" fill="#EF4444" font-weight="bold">r</text>
        <text x="45" y="95" font-size="12" fill="#3B82F6" font-weight="bold">h = l</text>
        <text x="135" y="95" font-size="11" fill="#64748B">Ox</text>
      </svg>
      <p style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:6px">Silindr və fırlanma oxu</p>
    </div>
  </div>

  <h2>2. Konus və Kəsik Konus</h2>
  <div class="cols">
    <div class="card">
      <h4>Necə Yaranır?</h4>
      <p>Düzbucaqlı üçbucağın bir <b>kateti</b> ətrafında fırlanmasından <b>konus</b> yaranır. Fırlanan katet — hündürlük <span class="formula" style="font-size:0.9rem;padding:2px 6px">h</span>, digər katet — radius <span class="formula" style="font-size:0.9rem;padding:2px 6px">r</span>, hipotenuz isə <b>doğurandır (l)</b>.</p>
      <div class="note"><b>Pifaqor Əlaqəsi:</b> l² = h² + r²</div>
      <div class="formula">S_yan = π · r · l</div><br/>
      <div class="formula">S_tam = π · r · (l + r)</div><br/>
      <div class="formula">V = (1/3) · π · r² · h</div>
    </div>
    <div class="card vis">
      <svg viewBox="0 0 260 200">
        <polygon points="130,25 60,150 200,150" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5" />
        <line x1="130" y1="25" x2="60" y2="150" stroke="#D97706" stroke-width="2.5" />
        <line x1="130" y1="25" x2="200" y2="150" stroke="#D97706" stroke-width="2.5" />
        <line x1="130" y1="25" x2="130" y2="150" stroke="#64748B" stroke-dasharray="4" stroke-width="2" />
        <ellipse cx="130" cy="150" rx="70" ry="20" fill="#FFFBEB" stroke="#D97706" stroke-width="2.5" />
        <line x1="130" y1="150" x2="200" y2="150" stroke="#EF4444" stroke-width="2" />
        <text x="165" y="142" font-size="12" fill="#EF4444" font-weight="bold">r</text>
        <text x="135" y="85" font-size="12" fill="#64748B" font-weight="bold">h</text>
        <text x="175" y="85" font-size="12" fill="#D97706" font-weight="bold">l (doğuran)</text>
      </svg>
      <p style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:6px">Konus: Doğuran, hündürlük və radius</p>
    </div>
  </div>

  <h2>3. Kürə və Sfera</h2>
  <div class="cols">
    <div class="card">
      <h4>Səth və Həcm</h4>
      <p>Yarımçevrənin (və ya dairənin) diametri ətrafında 360° fırlanmasından <b>kürə</b> yaranır. Sfera isə kürənin boş xarici qabığıdır.</p>
      <div class="formula">S_sfera = 4π · R²</div><br/>
      <div class="formula">V_kürə = (4/3)π · R³</div>
      <div class="note"><b>Böyük Dairə:</b> Kürənin mərkəzindən keçən müstəvi kəsiyinə böyük dairə deyilir (Sahəsi = πR²). Sferanın səthi böyük dairənin sahəsindən <b>tam 4 dəfə</b> böyükdür!</div>
    </div>
    <div class="card vis">
      <svg viewBox="0 0 260 200">
        <circle cx="130" cy="100" r="75" fill="#ECFDF5" stroke="#10B981" stroke-width="2.5" />
        <ellipse cx="130" cy="100" rx="75" ry="24" fill="none" stroke="#059669" stroke-dasharray="4" stroke-width="2" />
        <circle cx="130" cy="100" r="4" fill="#047857" />
        <line x1="130" y1="100" x2="205" y2="100" stroke="#EF4444" stroke-width="2" />
        <text x="165" y="93" font-size="12" fill="#EF4444" font-weight="bold">R</text>
        <text x="135" y="115" font-size="11" fill="#047857">O (Mərkəz)</text>
      </svg>
      <p style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:6px">Kürə: Mərkəz və radius</p>
    </div>
  </div>

  <h2>4. Qızıl Düsturlar və Müqayisə Cədvəli</h2>
  <table>
    <thead>
      <tr>
        <th>Fiqur</th>
        <th>Yan Səth (S_yan)</th>
        <th>Tam Səth (S_tam)</th>
        <th>Həcm (V)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>Silindr</b></td>
        <td>2π · r · h</td>
        <td>2π · r · (h + r)</td>
        <td>π · r² · h</td>
      </tr>
      <tr>
        <td><b>Konus</b></td>
        <td>π · r · l</td>
        <td>π · r · (l + r)</td>
        <td>(1/3) · π · r² · h</td>
      </tr>
      <tr>
        <td><b>Kürə / Sfera</b></td>
        <td>— (Yan səthi yoxdur)</td>
        <td>4π · R²</td>
        <td>(4/3) · π · R³</td>
      </tr>
    </tbody>
  </table>

  <h2>5. İmtahanda Edilən Tipik Səhvlər (Tələlər)</h2>
  <ol class="steps">
    <li><b>Konusda yan səth sahəsində hündürlük (h) istifadə etmək:</b> Çox tələbə səhvən S_yan = π·r·h yazır. Düzgün qayda: <b>S_yan = π·r·l</b> (doğuranla hesablanır).</li>
    <li><b>Kürənin diametri ilə radiusunu qarışdırmaq:</b> Məsələdə çox vaxt "diametri 10 sm olan kürə" deyilir. Dərhal radiusu R = 5 sm götürməlisiniz!</li>
    <li><b>Həcm düsturunda 1/3 əmsalını yaddan çıxarmaq:</b> Konus və piramidalarda həcm həmişə (1/3) ilə hasil olunur.</li>
    <li><b>Ox kəsiyinin nə olduğunu bilməmək:</b> Silindrin ox kəsiyi düzbucaqlıdır (tərəfləri 2r və h). Konusun ox kəsiyi isə bərabəryanlı üçbucaqdır (tərəfləri l, l və 2r).</li>
  </ol>
</div>
`,
    preloadedQuiz: [
      {
        id: 'q-geo-1',
        question: 'Konusun oturacaq radiusu r = 3 sm, hündürlüyü h = 4 sm olarsa, yan səthinin sahəsi nə qədər olar?',
        options: ['15π sm²', '12π sm²', '20π sm²', '24π sm²'],
        correctOptionIndex: 0,
        explanation: 'Pifaqor teoreminə görə doğuran l = √(r² + h²) = √(9 + 16) = 5 sm. Yan səth sahəsi S_yan = π·r·l = π · 3 · 5 = 15π sm².',
        conceptualHint: 'Yan səth düsturunda hündürlük yox, doğuran (l) iştirak edir: l² = r² + h².',
        mistakeExplanations: {
          1: '12π — hündürlüyü (h=4) doğuran kimi səhv götürəndə alınan nəticədir.',
          2: '20π səhv doğuran hesablanmasıdır.',
          3: '24π tam səth və ya silindr düsturu qarışdırılanda alınır.',
        },
      },
      {
        id: 'q-geo-2',
        question: 'Silindrin oturacaq radiusu 2 dəfə artırılarsa və hündürlüyü dəyişməz qalarsa, həcmi necə dəyişər?',
        options: ['4 dəfə artar', '2 dəfə artar', 'Dəyişməz qalar', '8 dəfə artar'],
        correctOptionIndex: 0,
        explanation: 'Silindrin həcmi V = π·r²·h düsturu ilə hesablanır. Radius r iki dəfə artdıqda r² dörd dəfə artır, deməli həcm də 4 dəfə artar.',
        conceptualHint: 'Həcm radiusun kvadratı (r²) ilə düz mütənasibdir.',
      },
    ],
    localizedContent: {
      en: {
        title: 'Geometry: Solids of Revolution Atlas',
        subtitle: 'Cylinder, Cone, Frustum, Sphere and Torus: Interactive models, axis of rotation, formulas, and common exam pitfalls',
        abstract: 'A complete visual guide for students on solids of revolution: what is an axis of revolution, how lateral surfaces unfold, volume equations, planar cross-sections, and deceptive exam traps.',
        fullText: `1. What is a Solid of Revolution?
A solid of revolution is a 3D geometric figure obtained by rotating a 2D planar figure (rectangle, right triangle, semicircle) 360° around an axis.
- Rotating a rectangle around one side produces a Cylinder.
- Rotating a right triangle around a leg produces a Cone.
- Rotating a semicircle around its diameter produces a Sphere.`,
        richHtml: `
<div class="rich-article">
  <div class="def">
    <b class="lbl">Definition & Core Concept</b>
    A <b>solid of revolution</b> is a three-dimensional figure generated by rotating a two-dimensional plane figure <b>360° around a fixed axis</b>.
  </div>

  <h2>1. Cylinder (Cylindrical Surface & Solid)</h2>
  <div class="cols">
    <div class="card">
      <h4>How is it Generated?</h4>
      <p>Formed by rotating a rectangle 360° around one of its sides. That side forms the <b>height (h)</b> and the <b>axis of rotation</b>, while the adjacent side becomes the <b>base radius (r)</b>.</p>
      <div class="formula">S_lat = 2π · r · h</div><br/>
      <div class="formula">S_total = 2π · r · (r + h)</div><br/>
      <div class="formula">V = π · r² · h</div>
    </div>
    <div class="card vis">
      <svg viewBox="0 0 260 200">
        <ellipse cx="130" cy="40" rx="70" ry="22" fill="#E0E7FF" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="60" y1="40" x2="60" y2="150" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="200" y1="40" x2="200" y2="150" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="130" y1="40" x2="130" y2="150" stroke="#94A3B8" stroke-dasharray="4" stroke-width="2" />
        <ellipse cx="130" cy="150" rx="70" ry="22" fill="#EEF2FF" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="130" y1="150" x2="200" y2="150" stroke="#EF4444" stroke-width="2" />
        <text x="165" y="142" font-size="12" fill="#EF4444" font-weight="bold">r</text>
        <text x="45" y="95" font-size="12" fill="#3B82F6" font-weight="bold">h = l</text>
        <text x="135" y="95" font-size="11" fill="#64748B">Axis</text>
      </svg>
      <p style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:6px">Cylinder and axis of revolution</p>
    </div>
  </div>

  <h2>2. Cone and Frustum</h2>
  <div class="cols">
    <div class="card">
      <h4>How is it Generated?</h4>
      <p>Formed by rotating a right-angled triangle around one of its <b>legs</b>. The stationary leg is height <span class="formula" style="font-size:0.9rem;padding:2px 6px">h</span>, the base leg is radius <span class="formula" style="font-size:0.9rem;padding:2px 6px">r</span>, and the hypotenuse is the <b>slant height (l)</b>.</p>
      <div class="note"><b>Pythagorean Relation:</b> l² = h² + r²</div>
      <div class="formula">S_lat = π · r · l</div><br/>
      <div class="formula">S_total = π · r · (l + r)</div><br/>
      <div class="formula">V = (1/3) · π · r² · h</div>
    </div>
    <div class="card vis">
      <svg viewBox="0 0 260 200">
        <polygon points="130,25 60,150 200,150" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5" />
        <line x1="130" y1="25" x2="60" y2="150" stroke="#D97706" stroke-width="2.5" />
        <line x1="130" y1="25" x2="200" y2="150" stroke="#D97706" stroke-width="2.5" />
        <line x1="130" y1="25" x2="130" y2="150" stroke="#64748B" stroke-dasharray="4" stroke-width="2" />
        <ellipse cx="130" cy="150" rx="70" ry="20" fill="#FFFBEB" stroke="#D97706" stroke-width="2.5" />
        <line x1="130" y1="150" x2="200" y2="150" stroke="#EF4444" stroke-width="2" />
        <text x="165" y="142" font-size="12" fill="#EF4444" font-weight="bold">r</text>
        <text x="135" y="85" font-size="12" fill="#64748B" font-weight="bold">h</text>
        <text x="175" y="85" font-size="12" fill="#D97706" font-weight="bold">l (slant)</text>
      </svg>
      <p style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:6px">Cone: Slant height, height and radius</p>
    </div>
  </div>

  <h2>3. Sphere and Spherical Shell</h2>
  <div class="cols">
    <div class="card">
      <h4>Surface Area & Volume</h4>
      <p>Formed by rotating a semicircle 360° around its diameter. A sphere is a solid ball; a spherical shell is hollow.</p>
      <div class="formula">S_sphere = 4π · R²</div><br/>
      <div class="formula">V_sphere = (4/3)π · R³</div>
      <div class="note"><b>Great Circle:</b> A plane section passing directly through the center of the sphere is a great circle (Area = πR²). The entire surface area of the sphere is <b>exactly 4 times</b> the area of this circle!</div>
    </div>
    <div class="card vis">
      <svg viewBox="0 0 260 200">
        <circle cx="130" cy="100" r="75" fill="#ECFDF5" stroke="#10B981" stroke-width="2.5" />
        <ellipse cx="130" cy="100" rx="75" ry="24" fill="none" stroke="#059669" stroke-dasharray="4" stroke-width="2" />
        <circle cx="130" cy="100" r="4" fill="#047857" />
        <line x1="130" y1="100" x2="205" y2="100" stroke="#EF4444" stroke-width="2" />
        <text x="165" y="93" font-size="12" fill="#EF4444" font-weight="bold">R</text>
        <text x="135" y="115" font-size="11" fill="#047857">O (Center)</text>
      </svg>
      <p style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:6px">Sphere: Center and radius</p>
    </div>
  </div>

  <h2>4. Golden Formulas Reference Table</h2>
  <table>
    <thead>
      <tr>
        <th>Solid</th>
        <th>Lateral Area (S_lat)</th>
        <th>Total Surface Area (S_total)</th>
        <th>Volume (V)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>Cylinder</b></td>
        <td>2π · r · h</td>
        <td>2π · r · (h + r)</td>
        <td>π · r² · h</td>
      </tr>
      <tr>
        <td><b>Cone</b></td>
        <td>π · r · l</td>
        <td>π · r · (l + r)</td>
        <td>(1/3) · π · r² · h</td>
      </tr>
      <tr>
        <td><b>Sphere</b></td>
        <td>— (No lateral surface)</td>
        <td>4π · R²</td>
        <td>(4/3) · π · R³</td>
      </tr>
    </tbody>
  </table>

  <h2>5. Typical Student Exam Traps</h2>
  <ol class="steps">
    <li><b>Using height (h) instead of slant height (l) in cone lateral area:</b> Students mistakenly write S_lat = π·r·h. The correct formula is always <b>S_lat = π·r·l</b>.</li>
    <li><b>Confusing diameter with radius:</b> Problems often say "a sphere with diameter 10 cm". Immediately write R = 5 cm before calculating!</li>
    <li><b>Forgetting the 1/3 factor in cone volume:</b> Any pointed shape (cones, pyramids) always begins with a 1/3 factor.</li>
  </ol>
</div>
`,
        tableOfContents: [
          { id: 'sec-1', title: '1. What is a Solid of Revolution?' },
          { id: 'sec-2', title: '2. Cylinder (Rotating a rectangle)' },
          { id: 'sec-3', title: '3. Cone and Frustum' },
          { id: 'sec-4', title: '4. Sphere and Spherical Shell' },
          { id: 'sec-5', title: '5. Golden Formulas Reference Table' },
          { id: 'sec-6', title: '6. Typical Student Exam Traps' },
        ],
      },
      ru: {
        title: 'Геометрия: Атлас тел вращения',
        subtitle: 'Цилиндр, конус, усеченный конус, шар и сфера: Наглядные модели, ось вращения, формулы и типичные ловушки',
        abstract: 'Полное визуальное руководство по телам вращения: как формируется фигура, развертка боковой поверхности, формулы объема, осевые сечения и частые ошибки на экзаменах.',
        fullText: `1. Что такое тело вращения?
Тело вращения — это пространственная геометрическая фигура, образующаяся при вращении плоской фигуры на 360° вокруг неподвижной оси.
- Вращение прямоугольника вокруг стороны -> Цилиндр.
- Вращение прямоугольного треугольника вокруг катета -> Конус.
- Вращение полукруга вокруг диаметра -> Шар и сфера.`,
        richHtml: `
<div class="rich-article">
  <div class="def">
    <b class="lbl">Определение и суть концепции</b>
    <b>Тело вращения</b> — это трехмерное тело, полученное в результате вращения плоской фигуры <b>на 360° вокруг неподвижной оси</b>.
  </div>

  <h2>1. Цилиндр (Цилиндрическое тело)</h2>
  <div class="cols">
    <div class="card">
      <h4>Как образуется?</h4>
      <p>Образуется при вращении прямоугольника вокруг одной из сторон. Эта сторона становится <b>высотой (h)</b> и <b>осью вращения</b>, а смежная — <b>радиусом основания (r)</b>.</p>
      <div class="formula">S_бок = 2π · r · h</div><br/>
      <div class="formula">S_полн = 2π · r · (r + h)</div><br/>
      <div class="formula">V = π · r² · h</div>
    </div>
    <div class="card vis">
      <svg viewBox="0 0 260 200">
        <ellipse cx="130" cy="40" rx="70" ry="22" fill="#E0E7FF" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="60" y1="40" x2="60" y2="150" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="200" y1="40" x2="200" y2="150" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="130" y1="40" x2="130" y2="150" stroke="#94A3B8" stroke-dasharray="4" stroke-width="2" />
        <ellipse cx="130" cy="150" rx="70" ry="22" fill="#EEF2FF" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="130" y1="150" x2="200" y2="150" stroke="#EF4444" stroke-width="2" />
        <text x="165" y="142" font-size="12" fill="#EF4444" font-weight="bold">r</text>
        <text x="45" y="95" font-size="12" fill="#3B82F6" font-weight="bold">h = l</text>
        <text x="135" y="95" font-size="11" fill="#64748B">Ось</text>
      </svg>
      <p style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:6px">Цилиндр и ось вращения</p>
    </div>
  </div>

  <h2>2. Конус и усеченный конус</h2>
  <div class="cols">
    <div class="card">
      <h4>Как образуется?</h4>
      <p>Образуется при вращении прямоугольного треугольника вокруг <b>катета</b>. Неподвижный катет — высота <span class="formula" style="font-size:0.9rem;padding:2px 6px">h</span>, другой катет — радиус <span class="formula" style="font-size:0.9rem;padding:2px 6px">r</span>, а гипотенуза — <b>образующая (l)</b>.</p>
      <div class="note"><b>Связь по теореме Пифагора:</b> l² = h² + r²</div>
      <div class="formula">S_бок = π · r · l</div><br/>
      <div class="formula">S_полн = π · r · (l + r)</div><br/>
      <div class="formula">V = (1/3) · π · r² · h</div>
    </div>
    <div class="card vis">
      <svg viewBox="0 0 260 200">
        <polygon points="130,25 60,150 200,150" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5" />
        <line x1="130" y1="25" x2="60" y2="150" stroke="#D97706" stroke-width="2.5" />
        <line x1="130" y1="25" x2="200" y2="150" stroke="#D97706" stroke-width="2.5" />
        <line x1="130" y1="25" x2="130" y2="150" stroke="#64748B" stroke-dasharray="4" stroke-width="2" />
        <ellipse cx="130" cy="150" rx="70" ry="20" fill="#FFFBEB" stroke="#D97706" stroke-width="2.5" />
        <line x1="130" y1="150" x2="200" y2="150" stroke="#EF4444" stroke-width="2" />
        <text x="165" y="142" font-size="12" fill="#EF4444" font-weight="bold">r</text>
        <text x="135" y="85" font-size="12" fill="#64748B" font-weight="bold">h</text>
        <text x="175" y="85" font-size="12" fill="#D97706" font-weight="bold">l (образующая)</text>
      </svg>
      <p style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:6px">Конус: Образующая, высота и радиус</p>
    </div>
  </div>

  <h2>3. Шар и сфера</h2>
  <div class="cols">
    <div class="card">
      <h4>Площадь поверхности и объем</h4>
      <p>Образуется при вращении полукруга на 360° вокруг диаметра. Сфера — это полая оболочка, шар — сплошное тело.</p>
      <div class="formula">S_сферы = 4π · R²</div><br/>
      <div class="formula">V_шара = (4/3)π · R³</div>
      <div class="note"><b>Большой круг:</b> Сечение, проходящее через центр шара, называется большим кругом (S = πR²). Площадь сферы <b>ровно в 4 раза больше</b> площади большого круга!</div>
    </div>
    <div class="card vis">
      <svg viewBox="0 0 260 200">
        <circle cx="130" cy="100" r="75" fill="#ECFDF5" stroke="#10B981" stroke-width="2.5" />
        <ellipse cx="130" cy="100" rx="75" ry="24" fill="none" stroke="#059669" stroke-dasharray="4" stroke-width="2" />
        <circle cx="130" cy="100" r="4" fill="#047857" />
        <line x1="130" y1="100" x2="205" y2="100" stroke="#EF4444" stroke-width="2" />
        <text x="165" y="93" font-size="12" fill="#EF4444" font-weight="bold">R</text>
        <text x="135" y="115" font-size="11" fill="#047857">O (Центр)</text>
      </svg>
      <p style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:6px">Шар: Центр и радиус</p>
    </div>
  </div>

  <h2>4. Сводная таблица золотых формул</h2>
  <table>
    <thead>
      <tr>
        <th>Фигура</th>
        <th>Боковая поверхность (S_бок)</th>
        <th>Полная поверхность (S_полн)</th>
        <th>Объем (V)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>Цилиндр</b></td>
        <td>2π · r · h</td>
        <td>2π · r · (h + r)</td>
        <td>π · r² · h</td>
      </tr>
      <tr>
        <td><b>Конус</b></td>
        <td>π · r · l</td>
        <td>π · r · (l + r)</td>
        <td>(1/3) · π · r² · h</td>
      </tr>
      <tr>
        <td><b>Шар / Сфера</b></td>
        <td>— (Нет боковой)</td>
        <td>4π · R²</td>
        <td>(4/3) · π · R³</td>
      </tr>
    </tbody>
  </table>

  <h2>5. Типичные ошибки на экзаменах</h2>
  <ol class="steps">
    <li><b>Использование высоты (h) вместо образующей (l) в конусе:</b> Площадь боковой поверхности конуса всегда вычисляется через образующую: <b>S_бок = π·r·l</b>.</li>
    <li><b>Путаница диаметра и радиуса:</b> Если в задаче дан диаметр 10 см, сразу находите радиус R = 5 см!</li>
    <li><b>Забытый коэффициент 1/3 в объеме конуса:</b> Объем всех фигур с заостренной вершиной содержит коэффициент 1/3.</li>
  </ol>
</div>
`,
        tableOfContents: [
          { id: 'sec-1', title: '1. Что такое тело вращения?' },
          { id: 'sec-2', title: '2. Цилиндр (Вращение прямоугольника)' },
          { id: 'sec-3', title: '3. Конус и усеченный конус' },
          { id: 'sec-4', title: '4. Шар и сфера' },
          { id: 'sec-5', title: '5. Сводная таблица золотых формул' },
          { id: 'sec-6', title: '6. Типичные ошибки на экзаменах' },
        ],
      },
      tr: {
        title: 'Geometri: Dönel Cisimler Atlası',
        subtitle: 'Silindir, Koni, Kesik Koni, Küre ve Tor: Etkileşimli modeller, dönme ekseni, formüller ve sınav tuzakları',
        abstract: 'Dönel cisimler üzerine öğrenciler için eksiksiz görsel rehber: dönme ekseni nedir, yanal yüzey açınımı, hacim formülleri ve sınavlarda sıkça düşülen tuzaklar.',
        fullText: `1. Dönel Cisim Nedir?
Bir düzlemsel şeklin bir eksen etrafında 360° döndürülmesiyle oluşan 3 boyutlu geometrik cisme dönel cisim denir.
- Dikdörtgenin kenarı etrafında dönmesi -> Silindir.
- Dik üçgenin dik kenarı etrafında dönmesi -> Koni.
- Yarım dairenin çapı etrafında dönmesi -> Küre.`,
        richHtml: `
<div class="rich-article">
  <div class="def">
    <b class="lbl">Tanım ve Temel Kavram</b>
    Düzlemsel bir şeklin sabit bir eksen etrafında <b>360° tam döndürülmesiyle</b> elde edilen geometrik cisme <b>dönel cisim</b> denir.
  </div>

  <h2>1. Silindir (Dönel Silindir)</h2>
  <div class="cols">
    <div class="card">
      <h4>Nasıl Oluşur?</h4>
      <p>Bir dikdörtgenin bir kenarı etrafında 360° döndürülmesiyle oluşur. Bu kenar <b>yükseklik (h)</b> ve <b>dönme ekseni</b>, diğer kenar ise <b>taban yarıçapı (r)</b> olur.</p>
      <div class="formula">S_yan = 2π · r · h</div><br/>
      <div class="formula">S_toplam = 2π · r · (r + h)</div><br/>
      <div class="formula">V = π · r² · h</div>
    </div>
    <div class="card vis">
      <svg viewBox="0 0 260 200">
        <ellipse cx="130" cy="40" rx="70" ry="22" fill="#E0E7FF" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="60" y1="40" x2="60" y2="150" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="200" y1="40" x2="200" y2="150" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="130" y1="40" x2="130" y2="150" stroke="#94A3B8" stroke-dasharray="4" stroke-width="2" />
        <ellipse cx="130" cy="150" rx="70" ry="22" fill="#EEF2FF" stroke="#3B82F6" stroke-width="2.5" />
        <line x1="130" y1="150" x2="200" y2="150" stroke="#EF4444" stroke-width="2" />
        <text x="165" y="142" font-size="12" fill="#EF4444" font-weight="bold">r</text>
        <text x="45" y="95" font-size="12" fill="#3B82F6" font-weight="bold">h = l</text>
        <text x="135" y="95" font-size="11" fill="#64748B">Eksen</text>
      </svg>
      <p style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:6px">Silindir ve dönme ekseni</p>
    </div>
  </div>

  <h2>2. Koni ve Kesik Koni</h2>
  <div class="cols">
    <div class="card">
      <h4>Nasıl Oluşur?</h4>
      <p>Bir dik üçgenin <b>dik kenarı</b> etrafında döndürülmesiyle koni oluşur. Sabit kenar yükseklik <span class="formula" style="font-size:0.9rem;padding:2px 6px">h</span>, taban dik kenarı yarıçap <span class="formula" style="font-size:0.9rem;padding:2px 6px">r</span>, hipotenüs ise <b>ana doğrudur (l)</b>.</p>
      <div class="note"><b>Pisagor Bağıntısı:</b> l² = h² + r²</div>
      <div class="formula">S_yan = π · r · l</div><br/>
      <div class="formula">S_toplam = π · r · (l + r)</div><br/>
      <div class="formula">V = (1/3) · π · r² · h</div>
    </div>
    <div class="card vis">
      <svg viewBox="0 0 260 200">
        <polygon points="130,25 60,150 200,150" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5" />
        <line x1="130" y1="25" x2="60" y2="150" stroke="#D97706" stroke-width="2.5" />
        <line x1="130" y1="25" x2="200" y2="150" stroke="#D97706" stroke-width="2.5" />
        <line x1="130" y1="25" x2="130" y2="150" stroke="#64748B" stroke-dasharray="4" stroke-width="2" />
        <ellipse cx="130" cy="150" rx="70" ry="20" fill="#FFFBEB" stroke="#D97706" stroke-width="2.5" />
        <line x1="130" y1="150" x2="200" y2="150" stroke="#EF4444" stroke-width="2" />
        <text x="165" y="142" font-size="12" fill="#EF4444" font-weight="bold">r</text>
        <text x="135" y="85" font-size="12" fill="#64748B" font-weight="bold">h</text>
        <text x="175" y="85" font-size="12" fill="#D97706" font-weight="bold">l (ana doğru)</text>
      </svg>
      <p style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:6px">Koni: Ana doğru, yükseklik ve yarıçap</p>
    </div>
  </div>

  <h2>3. Küre</h2>
  <div class="cols">
    <div class="card">
      <h4>Yüzey Alanı ve Hacim</h4>
      <p>Bir yarım dairenin çapı etrafında 360° döndürülmesiyle küre oluşur.</p>
      <div class="formula">S_küre = 4π · R²</div><br/>
      <div class="formula">V_küre = (4/3)π · R³</div>
      <div class="note"><b>Büyük Daire:</b> Kürenin merkezinden geçen düzlem kesitine büyük daire denir (Alan = πR²). Kürenin yüzey alanı bu dairenin alanının <b>tam 4 katıdır</b>!</div>
    </div>
    <div class="card vis">
      <svg viewBox="0 0 260 200">
        <circle cx="130" cy="100" r="75" fill="#ECFDF5" stroke="#10B981" stroke-width="2.5" />
        <ellipse cx="130" cy="100" rx="75" ry="24" fill="none" stroke="#059669" stroke-dasharray="4" stroke-width="2" />
        <circle cx="130" cy="100" r="4" fill="#047857" />
        <line x1="130" y1="100" x2="205" y2="100" stroke="#EF4444" stroke-width="2" />
        <text x="165" y="93" font-size="12" fill="#EF4444" font-weight="bold">R</text>
        <text x="135" y="115" font-size="11" fill="#047857">O (Merkez)</text>
      </svg>
      <p style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:6px">Küre: Merkez ve yarıçap</p>
    </div>
  </div>

  <h2>4. Altın Formüller Tablosu</h2>
  <table>
    <thead>
      <tr>
        <th>Cisim</th>
        <th>Yanal Alan (S_yan)</th>
        <th>Toplam Alan (S_toplam)</th>
        <th>Hacim (V)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>Silindir</b></td>
        <td>2π · r · h</td>
        <td>2π · r · (h + r)</td>
        <td>π · r² · h</td>
      </tr>
      <tr>
        <td><b>Koni</b></td>
        <td>π · r · l</td>
        <td>π · r · (l + r)</td>
        <td>(1/3) · π · r² · h</td>
      </tr>
      <tr>
        <td><b>Küre</b></td>
        <td>— (Yanal alanı yok)</td>
        <td>4π · R²</td>
        <td>(4/3) · π · R³</td>
      </tr>
    </tbody>
  </table>

  <h2>5. Sınavlarda En Çok Yapılan Hatalar</h2>
  <ol class="steps">
    <li><b>Konide yanal alan hesaplarken ana doğru (l) yerine yüksekliği (h) kullanmak:</b> Yanal alan formülü her zaman <b>S_yan = π·r·l</b>'dir.</li>
    <li><b>Çap ile yarıçapı karıştırmak:</b> Sorularda sıkça çapı 10 cm olan küre denir. Hemen R = 5 cm almalısınız!</li>
    <li><b>Koni hacminde 1/3 katsayısını unutmak:</b> Ucu sivri olan tüm şekillerin hacmi 1/3 ile başlar.</li>
  </ol>
</div>
`,
        tableOfContents: [
          { id: 'sec-1', title: '1. Dönel Cisim Nedir?' },
          { id: 'sec-2', title: '2. Silindir (Dikdörtgenin dönmesi)' },
          { id: 'sec-3', title: '3. Koni ve Kesik Koni' },
          { id: 'sec-4', title: '4. Küre' },
          { id: 'sec-5', title: '5. Altın Formüller Tablosu' },
          { id: 'sec-6', title: '6. Sınavlarda En Çok Yapılan Hatalar' },
        ],
      },
    },
  },

  // 2. CƏBR: Funksiyalar, Qrafiklər və Tənliklər
  {
    id: 'cebr-funksiyalar-qrafikler',
    title: 'Cəbr: Funksiyalar və Qrafiklər Bələdçisi',
    subtitle: 'Xətti, Kvadratik və Tərs Mütənasiblik: Qrafiklərin oxunması, təyin oblastı, parabolanın təpə nöqtəsi və test qızıl qaydaları',
    courseName: 'Məktəb & İmtahan Hazırlığı Kursu',
    courseYear: '1-ci Kurs',
    semester: 'I Semestr',
    lessonNumber: 2,
    targetMajors: ['Bütün İxtisaslar', 'Riyaziyyat', 'İqtisadiyyat', 'Abituriyent'],
    subject: 'Pure & Applied Mathematics',
    difficulty: 'Introductory',
    readingTime: 10,
    author: 'Cəbr Kafedrası',
    institutionOrSource: 'Universal Təhsil Fondu',
    year: '2026',
    accentColor: 'border-indigo-500/50 shadow-indigo-950/40 text-indigo-400',
    iconName: 'Calculator',
    abstract: 'Riyaziyyatın sütunu olan funksiyalar: x arqumenti və y asılılığı, xətti funksiya (y=kx+b), parabolanın qolları və təpə nöqtəsi (m, n), hiperbola və qrafiklərin sürüşməsi. Testlərdə qrafikləri gözlə oxumaq sirləri.',
    tableOfContents: [
      { id: 'sec-1', title: '1. Funksiya Nədir? Təyin və Qiymətlər Oblastı' },
      { id: 'sec-2', title: '2. Xətti Funksiya (y = kx + b)' },
      { id: 'sec-3', title: '3. Kvadratik Funksiya və Parabola (y = ax² + bx + c)' },
      { id: 'sec-4', title: '4. Tərs Mütənasiblik (y = k/x)' },
      { id: 'sec-5', title: '5. Tipik İmtahan Səhvləri' },
    ],
    fullText: `1. Funksiya Nədir?
Funksiya — hər bir x arqumentinə yeganə bir y qiymətinin uyğun qoyulması qaydasıdır.
- D(f) — Təyin oblastı: x-in ala biləcəyi bütün mümkün qiymətlər.
- E(f) — Qiymətlər çoxluğu: y-in aldığı qiymətlər.

Əsas Məhdudiyyətlər:
- Məxrəc sıfır ola bilməz (a / 0 təyin olunmayıb).
- Cüt dərəcəli kökaltı mənfi ola bilməz (√f(x) üçün f(x) ≥ 0).

2. Xətti Funksiya: y = kx + b
- Qrafiki düz xətdir.
- k — bucaq əmsalıdır (k > 0 artan, k < 0 azalan).
- b — Oy oxu ilə kəsişmə nöqtəsidir (0; b).

3. Kvadratik Funksiya: y = ax² + bx + c
- Qrafiki paraboladır.
- a > 0 olduqda qollar yuxarı, a < 0 olduqda qollar aşağı baxır.
- Təpə nöqtəsinin koordinatları: m = -b / (2a), n = -(b² - 4ac) / (4a) = (4ac - b²) / (4a).`,
    richHtml: `
<div class="rich-article">
  <div class="def">
    <b class="lbl">Tərif</b>
    X çoxluğunun hər bir elementinə müəyyən qayda ilə Y çoxluğunun yeganə bir elementinin qarşı qoyulmasına <b>funksiya</b> deyilir: <b>y = f(x)</b>.
  </div>

  <h2>1. Xətti Funksiya: y = kx + b</h2>
  <div class="cols">
    <div class="card">
      <p>Qrafiki <b>düz xətdir</b>. İki parametr ilə tam müəyyən olunur:</p>
      <ul>
        <li><b>k (Bucaq əmsalı):</b> Xəttin mailliyini təyin edir. Əgər k > 0 olarsa funksiya <b>artandır</b>, k < 0 olarsa <b>azalandır</b>.</li>
        <li><b>b sərbəst hədd:</b> Qrafikin <b>y oxunu kəsdiyi nöqtədir</b> (0; b).</li>
      </ul>
      <div class="note"><b>Paralellik şərti:</b> İki düz xətt paraleldirsə, onların bucaq əmsalları bərabərdir: <b>k₁ = k₂</b>. Perpendikulyardırsa: <b>k₁ · k₂ = -1</b>.</div>
    </div>
    <div class="card vis">
      <svg viewBox="0 0 240 180">
        <line x1="20" y1="90" x2="220" y2="90" stroke="#94A3B8" stroke-width="1.5" />
        <line x1="120" y1="10" x2="120" y2="170" stroke="#94A3B8" stroke-width="1.5" />
        <text x="215" y="85" font-size="11" fill="#64748B">x</text>
        <text x="125" y="20" font-size="11" fill="#64748B">y</text>
        <line x1="30" y1="150" x2="210" y2="30" stroke="#3B82F6" stroke-width="2.5" />
        <circle cx="120" cy="90" r="3" fill="#64748B" />
        <circle cx="120" cy="70" r="3" fill="#EF4444" />
        <text x="128" y="72" font-size="11" fill="#EF4444" font-weight="bold">(0, b)</text>
        <text x="170" y="50" font-size="12" fill="#3B82F6" font-weight="bold">k > 0 (Artan)</text>
      </svg>
      <p style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:6px">Xətti funksiyanın qrafiki</p>
    </div>
  </div>

  <h2>2. Kvadratik Funksiya: y = ax² + bx + c</h2>
  <div class="cols">
    <div class="card">
      <p>Qrafiki <b>paraboladır</b>.</p>
      <ul>
        <li><b>a > 0:</b> Qolları yuxarı baxır (ən kiçik qiyməti var).</li>
        <li><b>a < 0:</b> Qolları aşağı baxır (ən böyük qiyməti var).</li>
      </ul>
      <div class="formula">Təpə nöqtəsi: m = -b / (2a), n = f(m)</div>
      <div class="note"><b>Diskriminant (D = b² - 4ac):</b><br/>
      • D > 0: Parabola Ox oxunu 2 nöqtədə kəsir.<br/>
      • D = 0: Parabola Ox oxuna toxunur (1 ortaq nöqtə).<br/>
      • D < 0: Ox oxunu kəsmir.</div>
    </div>
    <div class="card vis">
      <svg viewBox="0 0 240 180">
        <line x1="20" y1="120" x2="220" y2="120" stroke="#94A3B8" stroke-width="1.5" />
        <line x1="120" y1="10" x2="120" y2="170" stroke="#94A3B8" stroke-width="1.5" />
        <path d="M 40,30 Q 120,160 200,30" fill="none" stroke="#10B981" stroke-width="2.5" />
        <circle cx="120" cy="95" r="4" fill="#EF4444" />
        <text x="125" y="105" font-size="11" fill="#EF4444" font-weight="bold">T(m; n)</text>
        <text x="170" y="45" font-size="12" fill="#10B981" font-weight="bold">a > 0</text>
      </svg>
      <p style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:6px">Parabolanın qolları və təpə nöqtəsi</p>
    </div>
  </div>

  <h2>3. Tipik İmtahan Tələləri</h2>
  <ol class="steps">
    <li><b>Təyin oblastında məxrəci sıfıra bərabər edən x-ləri silməmək:</b> f(x) = 1 / (x - 3) funksiyasında x = 3 nöqtəsi mütləq atılmalıdır!</li>
    <li><b>Cüt dərəcəli kökaltını mənfi qəbul etmək:</b> √(x - 2) üçün x ≥ 2 olmalıdır.</li>
    <li><b>Parabolanın ən kiçik və ən böyük qiymətini qarışdırmaq:</b> Ən kiçik və ya ən böyük qiymət həmişə təpə nöqtəsinin ordinatıdır (n = y).</li>
  </ol>
</div>
`,
    preloadedQuiz: [
      {
        id: 'q-cebr-1',
        question: 'y = 2x² - 8x + 5 parabolasının təpə nöqtəsinin absisi (m) nəyə bərabərdir?',
        options: ['m = 2', 'm = -2', 'm = 4', 'm = -4'],
        correctOptionIndex: 0,
        explanation: 'Kvadratik funksiyanın təpə nöqtəsinin absisi m = -b / (2a) düsturu ilə tapılır: m = -(-8) / (2 · 2) = 8 / 4 = 2.',
        conceptualHint: 'm = -b / (2a) düsturundan istifadə edin.',
      },
    ],
  },

  // 3. FİZİKA: Mexanika və Nyuton Qanunları
  {
    id: 'fizika-mexanika-nyuton',
    title: 'Fizika: Mexanika və Nyuton Qanunları',
    subtitle: 'Hərəkət, Qüvvə, İmpuls və Enerji: Nyutonun 3 əsas qanunu, sürtünmə, ağırlıq qüvvəsi və qorunma qanunları',
    courseName: 'Ümumi Fizika Kursu',
    courseYear: '1-ci Kurs',
    semester: 'I Semestr',
    lessonNumber: 3,
    targetMajors: ['Bütün İxtisaslar', 'Mühəndislik', 'Fizika', 'Təbiət Elmləri'],
    subject: 'Quantum & Physics',
    difficulty: 'Introductory',
    readingTime: 11,
    author: 'Ümumi Fizika Kafedrası',
    institutionOrSource: 'Universal Təhsil Fondu',
    year: '2026',
    accentColor: 'border-amber-500/50 shadow-amber-950/40 text-amber-400',
    iconName: 'Atom',
    abstract: 'Kainatdakı bütün mexaniki hərəkətlərin bünövrəsi: Nyutonun I (Ətalət), II (F = ma) və III (Təsir əks-təsirə bərabərdir) qanunları, ağırlıq və sürtünmə qüvvəsi, mexaniki iş, impuls və enerjinin saxlanması qanunu.',
    tableOfContents: [
      { id: 'sec-1', title: '1. Nyutonun I Qanunu: Ətalət Prinsipi' },
      { id: 'sec-2', title: '2. Nyutonun II Qanunu: F = m·a' },
      { id: 'sec-3', title: '3. Nyutonun III Qanunu: Təsir və Əks-təsir' },
      { id: 'sec-4', title: '4. İmpuls və Tam Mexaniki Enerjinin Saxlanması' },
      { id: 'sec-5', title: '5. İmtahanda Çıxan Tipik Səhvlər' },
    ],
    fullText: `1. Nyutonun I Qanunu (Ətalət)
Cismə başqa cisimlər təsir etmirsə və ya onların təsirləri bir-birini tarazlaşdırırsa, o öz sükunət və ya düzxətli bərabərsürətli hərəkət halını saxlayır.

2. Nyutonun II Qanunu
Cismin aldığı təcil ona təsir edən əvəzləyici qüvvə ilə düz, kütləsi ilə tərs mütənasibdir:
a = F / m  =>  F = m·a

3. Nyutonun III Qanunu
Cisimlər həmişə bir-birinə qiymətcə bərabər, istiqamətcə əks olan qüvvələrlə təsir göstərirlər:
F₁ = -F₂`,
    richHtml: `
<div class="rich-article">
  <div class="def">
    <b class="lbl">Təməl Qanun</b>
    Mexanika — cisimlərin fəzada zaman keçdikcə bir-birinə nəzərən vəziyyətinin dəyişməsini və buna səbəb olan qüvvələri öyrənən elm sahəsidir.
  </div>

  <h2>1. Nyutonun 3 Qızıl Qanunu</h2>
  <div class="cols">
    <div class="card">
      <h4>I Qanun (Ətalət)</h4>
      <p>Əgər əvəzləyici qüvvə <b>F_əv = 0</b> olarsa, cisim ya <b>sükunətdə qalır</b>, ya da <b>sabit sürətlə (v = const)</b> düzxətli hərəkət edir.</p>
    </div>
    <div class="card">
      <h4>II Qanun (Dinamikanın Əsası)</h4>
      <div class="formula">F = m · a</div>
      <p>Kütləsi <span class="formula" style="font-size:0.9rem;padding:2px 6px">m</span> olan cismə <span class="formula" style="font-size:0.9rem;padding:2px 6px">F</span> qüvvəsi təsir edərsə, o həmin istiqamətdə <span class="formula" style="font-size:0.9rem;padding:2px 6px">a</span> təcili qazanır.</p>
    </div>
    <div class="card">
      <h4>III Qanun (Təsir və Əks-təsir)</h4>
      <div class="formula">F₁ = -F₂</div>
      <p>Təbiətdə təkbaşına qüvvə yoxdur — qüvvələr həmişə <b>cüt-cüt yaranır</b>. Sən divarı itələdikdə, divar da səni eyni qüvvə ilə əks istiqamətə itələyir.</p>
    </div>
  </div>

  <h2>2. İmpuls və Enerjinin Saxlanması</h2>
  <div class="cols">
    <div class="card">
      <h4>İmpuls (Hərəkət Miqdarı)</h4>
      <div class="formula">p = m · v</div>
      <p>Qapalı sistemdə cisimlərin impulslarının vektorial cəmi sabit qalır: <b>m₁v₁ + m₂v₂ = const</b>.</p>
    </div>
    <div class="card">
      <h4>Kinetik və Potensial Enerji</h4>
      <div class="formula">E_k = (m · v²) / 2</div><br/>
      <div class="formula">E_p = m · g · h</div>
      <p>Sürtünmə olmayan qapalı sistemdə tam enerji heç vaxt itmir, yalnız formadan formaya keçir: <b>E_tam = E_k + E_p = const</b>.</p>
    </div>
  </div>

  <h2>3. Tipik İmtahan Səhvləri</h2>
  <ol class="steps">
    <li><b>Kütlə ilə Çəkini qarışdırmaq:</b> Kütlə (m) cismin maddə miqdarıdır və skalyardır (kq). Çəki (P) isə dayaq və ya asqıya göstərilən qüvvədir və Nyutonla (N) ölçülür. Çəkisizlikdə kütlə itmir!</li>
    <li><b>III qanundakı qüvvələrin bir-birini tarazlaşdırdığını zənn etmək:</b> Təsir və əks-təsir qüvvələri <b>müxtəlif cisimlərə tətbiq olunur</b>, ona görə bir-birini tarazlaşdıra bilməz!</li>
  </ol>
</div>
`,
    preloadedQuiz: [
      {
        id: 'q-fiz-1',
        question: 'Kütləsi 4 kq olan cismə 12 N qüvvə təsir edərsə, cismin təcili nə qədər olar?',
        options: ['3 m/san²', '48 m/san²', '0.33 m/san²', '8 m/san²'],
        correctOptionIndex: 0,
        explanation: 'Nyutonun II qanununa görə a = F / m = 12 / 4 = 3 m/san².',
        conceptualHint: 'F = m·a düsturundan a-nı tapın.',
      },
    ],
  },

  // 4. KOMPÜTER ELMLƏRİ: Alqoritmlər və Məlumat Strukturları
  {
    id: 'cs-alqoritmler-strukturlar',
    title: 'Kompüter Elmləri: Alqoritmlər və Big-O Analizi',
    subtitle: 'Zaman və Yaddaş Mürəkkəbliyi: Xətti axtarış, ikili axtarış (Binary Search), massivlər, bağlı siyahılar və ağaclar',
    courseName: 'Kompüter Elmləri & Proqramlaşdırma',
    courseYear: '1-ci Kurs',
    semester: 'I Semestr',
    lessonNumber: 4,
    targetMajors: ['Kompüter Mühəndisliyi', 'İnformasiya Texnologiyaları', 'Proqram Təminatı'],
    subject: 'AI & Computer Science',
    difficulty: 'Introductory',
    readingTime: 12,
    author: 'Kompüter Mühəndisliyi Kafedrası',
    institutionOrSource: 'Universal Təhsil Fondu',
    year: '2026',
    accentColor: 'border-emerald-500/50 shadow-emerald-950/40 text-emerald-400',
    iconName: 'Cpu',
    abstract: 'Bütün proqram təminatının və sistemlərin təməli: Alqoritmin effektivliyi necə ölçülür (Big-O Asimptotik Notasiyası: O(1), O(log N), O(N), O(N²)), İkili axtarışın sehrli gücü, Massiv (Array) və Bağlı Siyahı (Linked List) fərqləri.',
    tableOfContents: [
      { id: 'sec-1', title: '1. Big-O Asimptotik Notasiyası Nədir?' },
      { id: 'sec-2', title: '2. İkili Axtarış (Binary Search) və O(log N)' },
      { id: 'sec-3', title: '3. Əsas Məlumat Strukturları: Massiv vs Bağlı Siyahı' },
      { id: 'sec-4', title: '4. Çeşidləmə Alqoritmləri (Sorting)' },
      { id: 'sec-5', title: '5. Texniki Müsahibə Tələləri' },
    ],
    fullText: `1. Big-O Asimptotik Analizi
Giriş verilənlərinin həcmi (N) sonsuz böyüdükdə alqoritmin icra müddətinin necə artdığını xarakterizə edir.
- O(1): Sabit zaman (İndekslə massivə müraciət).
- O(log N): Loqarifmik zaman (İkili axtarış).
- O(N): Xətti zaman (Sadə axtarış).
- O(N²): Kvadratik zaman (İç-içə dövrlər, Bubble Sort).

2. İkili Axtarış (Binary Search)
Çeşidlənmiş massivdə hər addımda axtarış sahəsini düz yarıya bölür. 1 milyard element içindən axtarılan ədəd cəmi 30 addımda tapılır!`,
    richHtml: `
<div class="rich-article">
  <div class="def">
    <b class="lbl">Tərif</b>
    Alqoritm — qarşıya qoyulmuş məsələni sonlu sayda addımlarla həll etmək üçün dəqiq və ardıcıl təlimatlar toplusudur.
  </div>

  <h2>1. Big-O Zaman Mürəkkəbliyi Cədvəli</h2>
  <table>
    <thead>
      <tr>
        <th>Mürəkkəblik</th>
        <th>Adı</th>
        <th>Nümunə Əməliyyat</th>
        <th>Effektivlik</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>O(1)</b></td>
        <td>Sabit (Constant)</td>
        <td>Massivdə indekslə element oxumaq: arr[0]</td>
        <td>🟢 Ən yaxşı</td>
      </tr>
      <tr>
        <td><b>O(log N)</b></td>
        <td>Loqarifmik</td>
        <td>Sıralanmış massivdə İkili Axtarış (Binary Search)</td>
        <td>🟢 Əla</td>
      </tr>
      <tr>
        <td><b>O(N)</b></td>
        <td>Xətti (Linear)</td>
        <td>Bütün massivi başdan ayağa yoxlamaq (For loop)</td>
        <td>🟡 Orta</td>
      </tr>
      <tr>
        <td><b>O(N²)</b></td>
        <td>Kvadratik</td>
        <td>İç-içə dövrlər (Nested loops, Bubble Sort)</td>
        <td>🔴 Zəif</td>
      </tr>
    </tbody>
  </table>

  <h2>2. Massiv (Array) vs Bağlı Siyahı (Linked List)</h2>
  <div class="cols">
    <div class="card">
      <h4>Massiv (Array)</h4>
      <ul>
        <li>Yaddaşda ardıcıl xanalar tutur.</li>
        <li>İndekslə müraciət inanılmaz sürətlidir: <b>O(1)</b>.</li>
        <li>Ortaya yeni element əlavə etmək üçün bütün elementləri sürüşdürmək lazımdır: <b>O(N)</b>.</li>
      </ul>
    </div>
    <div class="card">
      <h4>Bağlı Siyahı (Linked List)</h4>
      <ul>
        <li>Düyünlər (Nodes) göstəricilər (Pointers) vasitəsilə bir-birinə bağlanır.</li>
        <li>İstənilən yerə yeni element qoşmaq çox asandır: <b>O(1)</b>.</li>
        <li>K-cı elementi tapmaq üçün başdan gəzmək lazımdır: <b>O(N)</b>.</li>
      </ul>
    </div>
  </div>

  <h2>3. Tipik Tələbə və Müsahibə Səhvləri</h2>
  <ol class="steps">
    <li><b>Binary Search-ü sıralanmamış massivdə işlətmək:</b> İkili axtarışın işləməsi üçün massiv MÜTLƏQ əvvəlcədən kiçikdən böyüyə sıralanmış olmalıdır.</li>
    <li><b>Big-O ilə dəqiq saniyəni qarışdırmaq:</b> Big-O saniyə ölçmür, giriş verilənləri (N) artdıqca addım sayının artma sürətini ölçür.</li>
  </ol>
</div>
`,
    preloadedQuiz: [
      {
        id: 'q-cs-1',
        question: '1024 elementdən ibarət çeşidlənmiş massivdə ən pis halda İkili Axtarış (Binary Search) neçə addımda elementi tapar?',
        options: ['10 addım', '1024 addım', '512 addım', '100 addım'],
        correctOptionIndex: 0,
        explanation: 'İkili axtarışın mürəkkəbliyi O(log₂ N)-dir. log₂(1024) = 10, çünki 2¹⁰ = 1024. Cəmi 10 addım kifayətdir!',
        conceptualHint: '2-nin hansı qüvvəti 1024 edir?',
      },
    ],
  },

  // 5. KİMYA: Maddənin Quruluşu və Dövri Cədvəl
  {
    id: 'kimya-dovri-qanun-rabiteler',
    title: 'Kimya: Dövri Qanun və Kimyəvi Rabitələr',
    subtitle: 'Atomun Quruluşu, Kovalent və İon Rabitələri: Elektron konfiqurasiyası, Mendeleyev cədvəli qanunauyğunluqları və reaksiyalar',
    courseName: 'Ümumi Kimya Kursu',
    courseYear: '1-ci Kurs',
    semester: 'I Semestr',
    lessonNumber: 5,
    targetMajors: ['Kimya Mühəndisliyi', 'Tibb', 'Biologiya', 'Abituriyent'],
    subject: 'Biomedical & Genetics',
    difficulty: 'Introductory',
    readingTime: 10,
    author: 'Ümumi Kimya Kafedrası',
    institutionOrSource: 'Universal Təhsil Fondu',
    year: '2026',
    accentColor: 'border-rose-500/50 shadow-rose-950/40 text-rose-400',
    iconName: 'FlaskConical',
    abstract: 'Maddələrin mikrodünyası: Proton, neytron və elektron, Dövri cədvəldə dövrlər və qruplar üzrə radiusun, elektromənfiliyin dəyişməsi, İon və Kovalent (polyar/qeyri-polyar) rabitələrin sadə dildə fərqləri.',
    tableOfContents: [
      { id: 'sec-1', title: '1. Atomun Quruluşu və Nüvə' },
      { id: 'sec-2', title: '2. Dövri Cədvəlin Qızıl Qanunauyğunluqları' },
      { id: 'sec-3', title: '3. Kimyəvi Rabitə Növləri (İon, Kovalent, Metal)' },
      { id: 'sec-4', title: '4. İmtahanda Çıxan Tipik Səhvlər' },
    ],
    fullText: `1. Atomun Quruluşu
Atom müsbət yüklü nüvədən (protonlar və neytronlar) və onun ətrafında hərəkət edən mənfi yüklü elektronlardan ibarətdir.
- Proton sayı = Elektron sayı = Sıra nömrəsi (Z).
- Nisbi atom kütləsi (A) = Proton sayı + Neytron sayı.

2. Kimyəvi Rabitələr:
- İon rabitəsi: Tipik metal və qeyri-metal arasında elektronun tam verilməsi ilə yaranır (NaCl).
- Kovalent qeyri-polyar: Eyni növ qeyri-metallar arasında ortaq elektron cütü ilə yaranır (H₂, O₂, Cl₂).
- Kovalent polyar: Müxtəlif növ qeyri-metallar arasında yaranır (HCl, H₂O).`,
    richHtml: `
<div class="rich-article">
  <div class="def">
    <b class="lbl">Tərif</b>
    Kimyəvi rabitə — atomların bir-biri ilə qarşılıqlı təsirdə olaraq daha stabil energetik vəziyyətə (tamamlanmış xarici oktet qatına) keçməsi prosesidir.
  </div>

  <h2>1. Dövri Cədvəldə Qızıl Qanunlar (Soldan Sağa və Yuxarıdan Aşağı)</h2>
  <table>
    <thead>
      <tr>
        <th>Xassə</th>
        <th>Dövrdə (Soldan Sağa ➡️)</th>
        <th>Qrupda (Yuxarıdan Aşağı ⬇️)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><b>Atom Radiusu</b></td>
        <td>Kiçilir (Nüvə elektronları daha bərk çəkir)</td>
        <td>Böyüyür (Yeni elektron qatları əlavə olunur)</td>
      </tr>
      <tr>
        <td><b>Elektromənfilik</b></td>
        <td>Artır (Ən güclü: Ftor - F)</td>
        <td>Azalır</td>
      </tr>
      <tr>
        <td><b>Metallıq (Elektron vermək)</b></td>
        <td>Zəifləyir</td>
        <td>Güclənir (Ən güclü: Sezium - Cs)</td>
      </tr>
      <tr>
        <td><b>Qeyri-metallıq</b></td>
        <td>Güclənir</td>
        <td>Zəifləyir</td>
      </tr>
    </tbody>
  </table>

  <h2>2. Rabitə Növlərini 5 Saniyədə Təyin Etməyin Qısa Yolu</h2>
  <div class="cols">
    <div class="card">
      <h4>İon Rabitəsi</h4>
      <p><b>Metal + Qeyri-metal</b> (məs: Na və Cl, K və Br). Biri elektronu tam verir, o biri tam alır.</p>
    </div>
    <div class="card">
      <h4>Kovalent Qeyri-polyar</h4>
      <p><b>Eyni qeyri-metallar</b> (məs: O₂, N₂, H₂, Cl₂). Heç kim elektronu özünə daha çox çəkə bilmir.</p>
    </div>
    <div class="card">
      <h4>Kovalent Polyar</h4>
      <p><b>Müxtəlif qeyri-metallar</b> (məs: H₂O, NH₃, CO₂). Elektromənfiliyi çox olan elektron cütünü özünə daha çox çəkir.</p>
    </div>
  </div>

  <h2>3. Tipik İmtahan Səhvləri</h2>
  <ol class="steps">
    <li><b>Neytron sayını sıra nömrəsi ilə qarışdırmaq:</b> Neytron sayı = Kütlə ədədi (A) - Sıra nömrəsi (Z).</li>
    <li><b>Təsirsiz qazların elektromənfiliyini yüksək zənn etmək:</b> Helyum, Neon kimi təsirsiz qazların xarici qatı doludur, onlar elektron qəbul etmirlər.</li>
  </ol>
</div>
`,
    preloadedQuiz: [
      {
        id: 'q-chem-1',
        question: 'Aşağıdakı maddələrdən hansında kovalent polyar rabitə mövcuddur?',
        options: ['HCl (Xlorid turşusu)', 'O₂ (Oksigen qazı)', 'NaCl (Xörək duzu)', 'K (Kalium metalı)'],
        correctOptionIndex: 0,
        explanation: 'HCl iki fərqli qeyri-metal (Hidrogen və Xlor) arasında yarandığı üçün kovalent polyardır. NaCl ion, O₂ qeyri-polyar kovalentdir.',
        conceptualHint: 'Müxtəlif növ qeyri-metallar arasında yaranan rabitəni axtarın.',
      },
    ],
  },

  // 6. İQTİSADİYYAT: Tələb, Təklif və Bazar Tarazlığı
  {
    id: 'iqtisadiyyat-teleb-teklif',
    title: 'İqtisadiyyat: Tələb, Təklif və Bazar Mexanizmi',
    subtitle: 'Mikroiqtisadiyyatın Əsası: Qiymət formalaşması, elastiklik, tələb-təklif əyriləri və bazar tarazlığı nöqtəsi',
    courseName: 'İqtisadiyyatın Əsasları Kursu',
    courseYear: '1-ci Kurs',
    semester: 'I Semestr',
    lessonNumber: 6,
    targetMajors: ['İqtisadiyyat', 'Maliyyə', 'Biznes İdarəetməsi', 'Bütün İxtisaslar'],
    subject: 'Economics & Game Theory',
    difficulty: 'Introductory',
    readingTime: 10,
    author: 'İqtisadi Nəzəriyyə Kafedrası',
    institutionOrSource: 'Universal Təhsil Fondu',
    year: '2026',
    accentColor: 'border-yellow-500/50 shadow-yellow-950/40 text-yellow-400',
    iconName: 'TrendingUp',
    abstract: 'Dünya iqtisadiyyatını idarə edən "Görünməz Əl": Qiymət qalxanda tələb niyə düşür? Təklif qanunu nə deyir? Tələb və təklifin kəsişdiyi Tarazlıq Qiyməti (Equilibrium Price) necə yaranır və qiymət elastikliyi nədir?',
    tableOfContents: [
      { id: 'sec-1', title: '1. Tələb Qanunu (Law of Demand)' },
      { id: 'sec-2', title: '2. Təklif Qanunu (Law of Supply)' },
      { id: 'sec-3', title: '3. Bazar Tarazlığı və Tarazlıq Qiyməti' },
      { id: 'sec-4', title: '4. Tələbin Qiymət Elastikliyi' },
      { id: 'sec-5', title: '5. Tipik İqtisadi Tələlər' },
    ],
    fullText: `1. Tələb Qanunu
Digər şərtlər sabit qalmaqla (Ceteris Paribus), məhsulun qiyməti artdıqca ona olan tələbin həcmi azalır (Tərs mütənasiblik).

2. Təklif Qanunu
Digər şərtlər sabit qalmaqla, məhsulun qiyməti artdıqca istehsalçıların bazara çıxarmaq istədiyi təklifin həcmi artır (Düz mütənasiblik).

3. Bazar Tarazlığı
Tələb və təklif əyrilərinin kəsişdiyi nöqtədə bazar tarazlığı yaranır (Q_d = Q_s). Burada formalaşan qiymətə Tarazlıq Qiyməti deyilir.`,
    richHtml: `
<div class="rich-article">
  <div class="def">
    <b class="lbl">Tərif</b>
    Bazar — alıcıların (tələb) və satıcıların (təklif) qarşılıqlı təsirdə olaraq qiyməti və mübadilə olunan əmtəə həcmini müəyyən etdiyi mexanizmdir.
  </div>

  <h2>1. Tələb və Təklif Qrafiki (Bazar Tarazlığı)</h2>
  <div class="cols">
    <div class="card">
      <h4>Bazar Tarazlığı (E nöqtəsi)</h4>
      <p>Alıcıların almaq istədiyi miqdar ilə satıcıların satmaq istədiyi miqdarın bərabər olduğu nöqtədir:</p>
      <div class="formula">Q_tələb = Q_təklif</div>
      <ul>
        <li><b>Qiymət tarazlıqdan yuxarı olarsa:</b> Artıq istehsal (Defisit yox, izafilik) yaranır.</li>
        <li><b>Qiymət tarazlıqdan aşağı olarsa:</b> Qıtlıq (Defisit) yaranır.</li>
      </ul>
    </div>
    <div class="card vis">
      <svg viewBox="0 0 240 180">
        <line x1="30" y1="150" x2="220" y2="150" stroke="#94A3B8" stroke-width="1.5" />
        <line x1="30" y1="20" x2="30" y2="150" stroke="#94A3B8" stroke-width="1.5" />
        <text x="215" y="145" font-size="11" fill="#64748B">Miqdar (Q)</text>
        <text x="35" y="25" font-size="11" fill="#64748B">Qiymət (P)</text>
        <line x1="50" y1="40" x2="190" y2="130" stroke="#EF4444" stroke-width="2.5" />
        <text x="180" y="120" font-size="12" fill="#EF4444" font-weight="bold">Tələb (D)</text>
        <line x1="50" y1="130" x2="190" y2="40" stroke="#10B981" stroke-width="2.5" />
        <text x="180" y="55" font-size="12" fill="#10B981" font-weight="bold">Təklif (S)</text>
        <circle cx="120" cy="85" r="4" fill="#3B82F6" />
        <text x="125" y="80" font-size="11" fill="#3B82F6" font-weight="bold">E (Tarazlıq)</text>
      </svg>
      <p style="text-align:center;font-size:0.85rem;color:var(--text-muted);margin-top:6px">Tələb və təklif əyrilərinin kəsişməsi</p>
    </div>
  </div>

  <h2>2. Tipik İmtahan Səhvləri</h2>
  <ol class="steps">
    <li><b>"Tələbin dəyişməsi" ilə "Tələb həcminin dəyişməsi"ni qarışdırmaq:</b> Yalnız qiymət dəyişəndə tələb əyrisi üzərində nöqtə hərəkət edir (tələb həcmi dəyişir). Əhali gəliri və ya dəb dəyişəndə isə bütün tələb əyrisi sağa və ya sola sürüşür!</li>
  </ol>
</div>
`,
    preloadedQuiz: [
      {
        id: 'q-econ-1',
        question: 'Bazarda məhsulun qiyməti tarazlıq qiymətindən xeyli aşağı salınarsa bazarda nə baş verər?',
        options: ['Qıtlıq (Defisit) yaranar', 'Artıq məhsul bolluğu (İzafilik) yaranar', 'Tələb azalar', 'Təklif kəskin artar'],
        correctOptionIndex: 0,
        explanation: 'Qiymət çox aşağı düşdükdə alıcıların almaq istədiyi həcm artır, satıcıların isə satmaq istədiyi həcm azalır. Nəticədə tələb təklifi üstələyir və qıtlıq yaranır.',
        conceptualHint: 'Qiymət ucuz olanda hamı almağa qaçır, amma satıcı ucuz satmaq istəmir.',
      },
    ],
  },
];
