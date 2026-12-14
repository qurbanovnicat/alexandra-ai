import React, { useState, useEffect } from 'react';
import {
  X,
  Moon,
  Sun,
  Palette,
  Globe,
  GraduationCap,
  Check,
  Building2,
  Search,
  Type,
  Sparkles,
  ChevronDown,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
  BookOpen,
  Headphones,
  Sliders,
  CheckCircle2,
  Play,
  Square,
  Flame,
  Waves,
  Wind,
  CloudRain,
} from 'lucide-react';
import { ThemeId, AcademicDifficulty } from '../types/academic';
import { StudentProfile } from '../lib/firebase';
import { UNIVERSITIES, getUniversityById } from '../data/universities';
import { ambientSound, AmbientSoundType } from '../lib/ambientSound';
import { renderBionicText } from '../lib/bionicReader';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: ThemeId;
  onSelectTheme: (theme: ThemeId) => void;
  language: 'az' | 'en' | 'tr' | 'ru';
  setLanguage: (lang: 'az' | 'en' | 'tr' | 'ru') => void;
  academicLevel: AcademicDifficulty;
  setAcademicLevel: (level: AcademicDifficulty) => void;
  fontSize: 'normal' | 'comfortable' | 'large';
  setFontSize: (size: 'normal' | 'comfortable' | 'large') => void;
  onOpenSubscription: () => void;
  currentUser?: StudentProfile | null;
  onUpdateUniversity?: (uniId: string) => void;
}

export const SETTINGS_UPDATED_EVENT = 'alexandria_settings_updated';

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  currentTheme,
  onSelectTheme,
  language,
  setLanguage,
  academicLevel,
  setAcademicLevel,
  fontSize,
  setFontSize,
  onOpenSubscription,
  currentUser,
  onUpdateUniversity,
}) => {
  const [activeTab, setActiveTab] = useState<'themes' | 'typography' | 'university' | 'ambient' | 'general'>('themes');

  // Extended typography & study settings with resilient localStorage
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

  // Ambient sound state
  const [ambientMode, setAmbientMode] = useState<AmbientSoundType>(ambientSound.getMode());
  const [volume, setVolume] = useState<number>(ambientSound.getVolume());

  // University selector state
  const [isUniListOpen, setIsUniListOpen] = useState(false);
  const [uniSearchQuery, setUniSearchQuery] = useState('');
  const [uniRegionTab, setUniRegionTab] = useState<'all' | 'az' | 'tr' | 'world'>('all');

  useEffect(() => {
    try {
      localStorage.setItem('alexandria_font_family', fontFamily);
      localStorage.setItem('alexandria_bionic_reading', bionicReading ? 'true' : 'false');
      localStorage.setItem('alexandria_line_spacing', lineSpacing);
      window.dispatchEvent(new CustomEvent(SETTINGS_UPDATED_EVENT, {
        detail: { fontFamily, bionicReading, lineSpacing }
      }));
    } catch (e) {
      console.error(e);
    }
  }, [fontFamily, bionicReading, lineSpacing]);

  if (!isOpen) return null;

  const currentUniId = currentUser?.universityId || 'beu';
  const currentUni = getUniversityById(currentUniId);

  const t = {
    az: {
      title: 'Kitabxana və Oxu Mərkəzi',
      subtitle: 'Fərdiləşdirilmiş oxu mühiti, göz qoruması, bionik oxu və akademik ayarlar.',
      tabThemes: '🎨 Mövzular',
      tabTypography: '📖 Oxu & Şrift',
      tabUni: '🏛️ Universitet',
      tabAmbient: '🎧 Fokus Səsləri',
      tabGeneral: '🌐 Dil & Səviyyə',
      themes: [
        { id: 'parchment', name: 'Arxiv Kağızı', desc: 'İsti fil sümüyü, gözü yormayan yumşaq tonlar', swatch: '#F8F5EE', icon: '📜' },
        { id: 'dark', name: 'Gecə Oxu Zalı', desc: 'Dərin obsidian qara, gecə mütaliəsi üçün ideal', swatch: '#090A0D', icon: '🌙' },
        { id: 'oxford', name: 'Oksford Göyü', desc: 'Dərin akademik göy, nüfuzlu universitet tonları', swatch: '#060B17', icon: '🏛️' },
        { id: 'forest', name: 'Zümrüd Arxiv', desc: 'Sakitləşdirici meşə yaşılı və tünd zümrüd', swatch: '#07120E', icon: '🌲' },
        { id: 'sepia', name: 'Klassik Sepiya', desc: 'Klassik qədim kitabxana və isti perqament', swatch: '#EDE6D8', icon: '🕯️' },
      ],
      bionicTitle: 'Bionik Oxu Rejimi (Bionic Speed Reading)',
      bionicDesc: 'Hər sözün ilk hərflərini qalınlaşdıraraq göz hərəkətini istiqamətləndirir və oxu sürətini 2x artırır.',
      bionicActive: 'Aktivdir',
      bionicInactive: 'Deaktivdir',
      previewHeading: 'Canlı Mətn Önizləməsi:',
      previewText: 'Kvant mexanikası və alqoritmik komplekslik müasir tədqiqatların əsas təməlini təşkil edir. Dəqiq riyazi analiz elmin inkişafını sürətləndirir.',
      fontStyleHeader: 'Şrift Üslubu',
      fontSans: 'Müasir Sans (Inter / Plus Jakarta)',
      fontSerif: 'Klassik Serif (Newsreader Editorial)',
      fontMono: 'Mühəndislik (JetBrains Mono)',
      lineSpacingHeader: 'Sətirarası Məsafə',
      spacingCompact: 'Sıx',
      spacingNormal: 'Optimal',
      spacingRelaxed: 'Rahat',
      sizeHeader: 'Mətn Ölçüsü',
      ambientTitle: 'Kitabxana Fon Səsləri (Ambient Study Audio)',
      ambientDesc: 'Dərin elmi konsentrasiya üçün Web Audio vasitəsilə sintez olunan 5 unikal və rahatlaşdırıcı fon mühiti.',
      ambientOff: 'Səssiz (Off)',
      ambientRain: '🌧️ Oksfordda Yağış & Pəncərə Dammaları',
      ambientFireplace: '🔥 Şöminə & Yanar Odun Çıtırtısı',
      ambientWaves: '🌊 Sakit Okean & Dəniz Dalğaları',
      ambientAlpha432: '🪐 432Hz Dərin Zəka & Fokus Melodiyası',
      ambientBreeze: '🍃 Sərin Dağ Küləyi & Meşə',
      volumeLabel: 'Səs Səviyyəsi:',
      systemLanguageLabel: 'Sistem Dili',
      targetLevelLabel: 'Hədəf Akademik Təhsil Səviyyəsi',
      levelIntroductory: 'Giriş (Introductory)',
      levelUndergraduate: 'Bakalavr (Undergraduate)',
      levelGraduate: 'Magistratura (Graduate)',
      levelAdvancedResearch: 'Elmi Tədqiqat (Research)',
      saveBtn: 'Yadda Saxla və Bağla',
    },
    en: {
      title: 'Library & Reading Center',
      subtitle: 'Customized reading atmosphere, eye care, bionic speed reading, and academic settings.',
      tabThemes: '🎨 Themes',
      tabTypography: '📖 Typography',
      tabUni: '🏛️ University',
      tabAmbient: '🎧 Ambient Audio',
      tabGeneral: '🌐 Language & Level',
      themes: [
        { id: 'parchment', name: 'Warm Parchment', desc: 'Soft ivory tones, eliminates harsh white glare', swatch: '#F8F5EE', icon: '📜' },
        { id: 'dark', name: 'Midnight Obsidian', desc: 'Deep soothing dark slate, zero eye strain at night', swatch: '#090A0D', icon: '🌙' },
        { id: 'oxford', name: 'Oxford Navy', desc: 'Prestigious deep academic blue with amber accents', swatch: '#060B17', icon: '🏛️' },
        { id: 'forest', name: 'Scholarly Forest', desc: 'Calming deep emerald and pine tones', swatch: '#07120E', icon: '🌲' },
        { id: 'sepia', name: 'Vintage Sepia', desc: 'Antique library bookshop aesthetic', swatch: '#EDE6D8', icon: '🕯️' },
      ],
      bionicTitle: 'Bionic Speed Reading Mode',
      bionicDesc: 'Boldens initial fixation points in words to guide eye saccades and increase reading comprehension speed by 2x.',
      bionicActive: 'Enabled',
      bionicInactive: 'Disabled',
      previewHeading: 'Live Reading Preview:',
      previewText: 'Quantum superposition and mathematical limits form the absolute bedrock of theoretical research.',
      fontStyleHeader: 'Font Family',
      fontSans: 'Modern Sans (Inter / Plus Jakarta)',
      fontSerif: 'Classic Serif (Newsreader Editorial)',
      fontMono: 'Engineering (JetBrains Mono)',
      lineSpacingHeader: 'Line Height Spacing',
      spacingCompact: 'Compact',
      spacingNormal: 'Balanced',
      spacingRelaxed: 'Relaxed',
      sizeHeader: 'Font Size Scale',
      ambientTitle: 'Ambient Study Audio',
      ambientDesc: 'Calming synthetic acoustic atmospheres generated locally via Web Audio API for deep uninterrupted focus.',
      ambientOff: 'Mute (Off)',
      ambientRain: '🌧️ Oxford Rain Shower',
      ambientFireplace: '🔥 Hearth & Crackling Firewood',
      ambientWaves: '🌊 Ocean & Rhythmic Waves',
      ambientAlpha432: '🪐 432Hz Deep Focus Alpha Tone',
      ambientBreeze: '🍃 Alpine Breeze & Pine Woods',
      volumeLabel: 'Ambient Volume:',
      systemLanguageLabel: 'System Language',
      targetLevelLabel: 'Target Academic Education Level',
      levelIntroductory: 'Foundational (Introductory)',
      levelUndergraduate: 'Undergraduate',
      levelGraduate: 'Graduate',
      levelAdvancedResearch: 'Advanced Research',
      saveBtn: 'Save & Close',
    },
    tr: {
      title: 'Kütüphane ve Okuma Merkezi',
      subtitle: 'Özelleştirilmiş okuma ortamı, göz koruması, biyonik okuma ve akademik ayarlar.',
      tabThemes: '🎨 Temalar',
      tabTypography: '📖 Tipografi',
      tabUni: '🏛️ Üniversite',
      tabAmbient: '🎧 Odak Sesleri',
      tabGeneral: '🌐 Dil & Düzey',
      themes: [
        { id: 'parchment', name: 'Arşiv Parşömeni', desc: 'Gözü dinlendiren fildişi tonları', swatch: '#F8F5EE', icon: '📜' },
        { id: 'dark', name: 'Gece Okuma Salonu', desc: 'Gece çalışmaları için derin karanlık mod', swatch: '#090A0D', icon: '🌙' },
        { id: 'oxford', name: 'Oxford Laciverti', desc: 'Prestijli derin akademik mavi tonları', swatch: '#060B17', icon: '🏛️' },
        { id: 'forest', name: 'Zümrüt Arşiv', desc: 'Sakinleştirici orman yeşili', swatch: '#07120E', icon: '🌲' },
        { id: 'sepia', name: 'Klasik Sepya', desc: 'Eski kütüphane ve sıcak perşömen tonu', swatch: '#EDE6D8', icon: '🕯️' },
      ],
      bionicTitle: 'Biyonik Hızlı Okuma Modu',
      bionicDesc: 'Kelimelerin ilk harflerini vurgulayarak okuma hızını iki katına çıkarır.',
      bionicActive: 'Etkin',
      bionicInactive: 'Kapalı',
      previewHeading: 'Canlı Metin Önizlemesi:',
      previewText: 'Kuantum mekaniği ve matematiksel analiz modern bilimsel araştırmaların temelini oluşturur.',
      fontStyleHeader: 'Yazı Tipi Stili',
      fontSans: 'Modern Sans (Inter)',
      fontSerif: 'Klasik Serif (Newsreader)',
      fontMono: 'Mühendislik (Mono)',
      lineSpacingHeader: 'Satır Aralığı',
      spacingCompact: 'Sıkı',
      spacingNormal: 'Dengeli',
      spacingRelaxed: 'Geniş',
      sizeHeader: 'Yazı Boyutu',
      ambientTitle: 'Kütüphane Ortam Sesleri',
      ambientDesc: 'Derin odaklanma için Web Audio ile oluşturulan sakinleştirici arka plan sesleri.',
      ambientOff: 'Kapalı',
      ambientRain: '🌧️ Yağmur Sesi',
      ambientFireplace: '🔥 Şömine & Odun Çıtırtısı',
      ambientWaves: '🌊 Okyanus & Dalga Sesleri',
      ambientAlpha432: '🪐 432Hz Derin Odak Tınısı',
      ambientBreeze: '🍃 Dağ Rüzgarı & Orman',
      volumeLabel: 'Ses Düzeyi:',
      systemLanguageLabel: 'Sistem Dili',
      targetLevelLabel: 'Hedef Akademik Düzey',
      levelIntroductory: 'Temel (Giriş)',
      levelUndergraduate: 'Lisans',
      levelGraduate: 'Yüksek Lisans',
      levelAdvancedResearch: 'İleri Araştırma',
      saveBtn: 'Kaydet ve Kapat',
    },
    ru: {
      title: 'Центр чтения и настроек',
      subtitle: 'Персонализация чтения, защита зрения, бионический режим и параметры обучения.',
      tabThemes: '🎨 Темы',
      tabTypography: '📖 Типографика',
      tabUni: '🏛️ Университет',
      tabAmbient: '🎧 Звуки фокуса',
      tabGeneral: '🌐 Язык и уровень',
      themes: [
        { id: 'parchment', name: 'Архивный пергамент', desc: 'Мягкий цвет слоновой кости', swatch: '#F8F5EE', icon: '📜' },
        { id: 'dark', name: 'Ночной зал', desc: 'Глубокий темный тон без утомления глаз', swatch: '#090A0D', icon: '🌙' },
        { id: 'oxford', name: 'Оксфордский синий', desc: 'Академический темно-синий тон', swatch: '#060B17', icon: '🏛️' },
        { id: 'forest', name: 'Изумрудный архив', desc: 'Успокаивающий лесной зеленый', swatch: '#07120E', icon: '🌲' },
        { id: 'sepia', name: 'Классическая сепия', desc: 'Винтажный тон старинной библиотеки', swatch: '#EDE6D8', icon: '🕯️' },
      ],
      bionicTitle: 'Бионический режим чтения',
      bionicDesc: 'Выделяет первые буквы слов жирным шрифтом, ускоряя чтение в 2 раза.',
      bionicActive: 'Включен',
      bionicInactive: 'Выключен',
      previewHeading: 'Предварительный просмотр:',
      previewText: 'Квантовая механика и математический анализ образуют основу современных исследований.',
      fontStyleHeader: 'Семейство шрифтов',
      fontSans: 'Современный Sans (Inter)',
      fontSerif: 'Классический Serif (Newsreader)',
      fontMono: 'Инженерный (Mono)',
      lineSpacingHeader: 'Межстрочный интервал',
      spacingCompact: 'Компактный',
      spacingNormal: 'Оптимальный',
      spacingRelaxed: 'Свободный',
      sizeHeader: 'Размер шрифта',
      ambientTitle: 'Фоновые звуки для концентрации',
      ambientDesc: 'Синтез мягких звуков дождя, библиотеки и шума для глубокого погружения.',
      ambientOff: 'Без звука',
      ambientRain: '🌧️ Дождь в Оксфорде',
      ambientFireplace: '🔥 Камин и потрескивание дров',
      ambientWaves: '🌊 Океан и шум волн',
      ambientAlpha432: '🪐 432 Гц альфа-волны фокуса',
      ambientBreeze: '🍃 Горный ветерок и лес',
      volumeLabel: 'Громкость:',
      systemLanguageLabel: 'Системный язык',
      targetLevelLabel: 'Целевой академический уровень',
      levelIntroductory: 'Базовый (Вводный)',
      levelUndergraduate: 'Бакалавриат',
      levelGraduate: 'Магистратура',
      levelAdvancedResearch: 'Научные исследования',
      saveBtn: 'Сохранить и закрыть',
    },
  }[language];

  const handleAmbientChange = (mode: AmbientSoundType) => {
    setAmbientMode(mode);
    ambientSound.play(mode);
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    ambientSound.setVolume(newVol);
  };

  const filteredUniversities = UNIVERSITIES.filter((uni) => {
    if (uniRegionTab !== 'all' && uni.country !== uniRegionTab) return false;
    if (uniSearchQuery.trim()) {
      const q = uniSearchQuery.toLowerCase();
      return (
        uni.name.toLowerCase().includes(q) ||
        uni.shortName.toLowerCase().includes(q) ||
        uni.city.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md animate-fade-in text-[var(--text-primary)]">
      <div className="relative w-full max-w-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-3xl shadow-2xl overflow-hidden text-[var(--text-primary)] max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="relative px-6 pt-5 pb-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-xl text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] transition-colors"
            title="Bağla"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[var(--text-primary)] text-[var(--accent-contrast)] flex items-center justify-center shadow-xs shrink-0">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif-academic text-xl font-bold text-[var(--text-primary)]">
                {t.title}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                {t.subtitle}
              </p>
            </div>
          </div>

          {/* Segmented Tab Navigator */}
          <div className="flex items-center gap-1 mt-4 p-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl overflow-x-auto text-xs font-medium no-scrollbar">
            <button
              onClick={() => setActiveTab('themes')}
              className={`px-3 py-1.5 rounded-xl transition-all shrink-0 ${
                activeTab === 'themes'
                  ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-semibold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.tabThemes}
            </button>
            <button
              onClick={() => setActiveTab('typography')}
              className={`px-3 py-1.5 rounded-xl transition-all shrink-0 ${
                activeTab === 'typography'
                  ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-semibold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.tabTypography}
            </button>
            <button
              onClick={() => setActiveTab('university')}
              className={`px-3 py-1.5 rounded-xl transition-all shrink-0 ${
                activeTab === 'university'
                  ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-semibold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.tabUni}
            </button>
            <button
              onClick={() => setActiveTab('ambient')}
              className={`px-3 py-1.5 rounded-xl transition-all shrink-0 flex items-center gap-1 ${
                activeTab === 'ambient'
                  ? 'bg-amber-500 text-stone-950 font-bold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>{t.tabAmbient}</span>
              {ambientMode !== 'off' && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('general')}
              className={`px-3 py-1.5 rounded-xl transition-all shrink-0 ${
                activeTab === 'general'
                  ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-semibold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.tabGeneral}
            </button>
          </div>
        </div>

        {/* Modal Body Container */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1">
          
          {/* TAB 1: THEMES & EYE CARE */}
          {activeTab === 'themes' && (
            <div className="space-y-3">
              <span className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider block">
                Oxu Mövzuları & Göz Qoruması
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {t.themes.map((th) => {
                  const isSelected = currentTheme === th.id;
                  return (
                    <div
                      key={th.id}
                      onClick={() => onSelectTheme(th.id as ThemeId)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'border-[var(--text-primary)] bg-[var(--bg-surface-muted)] shadow-sm ring-1 ring-[var(--text-primary)]/40'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--text-muted)]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xl">{th.icon}</span>
                          <div>
                            <h4 className="font-semibold text-xs sm:text-sm text-[var(--text-primary)]">
                              {th.name}
                            </h4>
                            <p className="text-[11px] text-[var(--text-muted)] mt-0.5 leading-snug">
                              {th.desc}
                            </p>
                          </div>
                        </div>

                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: TYPOGRAPHY & BIONIC SPEED READING */}
          {activeTab === 'typography' && (
            <div className="space-y-4">
              {/* Bionic Reading Toggle Switch */}
              <div className="p-4 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-[var(--bg-surface-muted)] to-amber-500/5 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
                    <h4 className="font-bold text-xs sm:text-sm text-[var(--text-primary)]">
                      {t.bionicTitle}
                    </h4>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed max-w-md">
                    {t.bionicDesc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setBionicReading(!bionicReading)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    bionicReading ? 'bg-amber-500' : 'bg-[var(--border-subtle)]'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                      bionicReading ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Font Family Selector */}
              <div>
                <span className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider block mb-2">
                  {t.fontStyleHeader}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setFontFamily('sans')}
                    className={`p-2.5 rounded-xl border text-xs text-center transition-all ${
                      fontFamily === 'sans'
                        ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-bold shadow-xs'
                        : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="font-sans block text-sm font-semibold">Sans-Serif</span>
                    <span className="text-[10px] opacity-80">Inter / Modern</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFontFamily('serif')}
                    className={`p-2.5 rounded-xl border text-xs text-center transition-all ${
                      fontFamily === 'serif'
                        ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-bold shadow-xs'
                        : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="font-serif block text-sm font-semibold">Classic Serif</span>
                    <span className="text-[10px] opacity-80">Newsreader</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFontFamily('mono')}
                    className={`p-2.5 rounded-xl border text-xs text-center transition-all ${
                      fontFamily === 'mono'
                        ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-bold shadow-xs'
                        : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="font-mono block text-sm font-semibold">Monospace</span>
                    <span className="text-[10px] opacity-80">JetBrains</span>
                  </button>
                </div>
              </div>

              {/* Font Size & Line Height Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider block mb-2">
                    {t.sizeHeader}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 bg-[var(--bg-surface-muted)] p-1 rounded-xl border border-[var(--border-subtle)]">
                    {(['normal', 'comfortable', 'large'] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setFontSize(s)}
                        className={`py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          fontSize === s
                            ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-xs'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {s === 'normal' ? 'Standart' : s === 'comfortable' ? 'Rahat' : 'Böyük'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider block mb-2">
                    {t.lineSpacingHeader}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5 bg-[var(--bg-surface-muted)] p-1 rounded-xl border border-[var(--border-subtle)]">
                    {(['compact', 'normal', 'relaxed'] as const).map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        onClick={() => setLineSpacing(sp)}
                        className={`py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          lineSpacing === sp
                            ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-xs'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {sp === 'compact' ? t.spacingCompact : sp === 'normal' ? t.spacingNormal : t.spacingRelaxed}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Preview Box */}
              <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] font-semibold block">
                  {t.previewHeading}
                </span>
                <p
                  className={`text-[var(--text-primary)] transition-all ${
                    fontFamily === 'sans' ? 'font-sans' : fontFamily === 'mono' ? 'font-mono' : 'font-serif-academic'
                  } ${
                    fontSize === 'large' ? 'text-base' : fontSize === 'comfortable' ? 'text-sm' : 'text-xs sm:text-sm'
                  } ${
                    lineSpacing === 'compact' ? 'leading-normal' : lineSpacing === 'relaxed' ? 'leading-loose' : 'leading-relaxed'
                  }`}
                >
                  {bionicReading ? renderBionicText(t.previewText) : t.previewText}
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: UNIVERSITY & LEAGUE */}
          {activeTab === 'university' && (
            <div className="space-y-3">
              <span className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider block">
                Akademik Mənsubiyyət & Universitet Seçimi
              </span>

              <div className="p-3.5 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-2xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-2xl">{currentUni.countryFlag}</span>
                  <div className="min-w-0">
                    <h4 className="font-serif-academic text-sm font-bold text-[var(--text-primary)] truncate">
                      {currentUni.name}
                    </h4>
                    <p className="text-xs text-[var(--text-muted)] truncate">
                      {currentUni.city} · {currentUni.shortName} · #{currentUni.initialRank} Liqa Reytinqi
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsUniListOpen(!isUniListOpen)}
                  className="px-3 py-1.5 bg-[var(--text-primary)] text-[var(--accent-contrast)] text-xs font-medium rounded-xl hover:opacity-90 transition-opacity shrink-0"
                >
                  {isUniListOpen ? 'Bağla' : 'Dəyişdir'}
                </button>
              </div>

              {isUniListOpen && (
                <div className="p-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl space-y-2.5 shadow-md animate-fade-in">
                  <div className="flex items-center gap-1 bg-[var(--bg-surface-muted)] p-1 rounded-xl text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => setUniRegionTab('all')}
                      className={`flex-1 py-1 rounded-lg transition-colors ${
                        uniRegionTab === 'all'
                          ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      Hamısı
                    </button>
                    <button
                      type="button"
                      onClick={() => setUniRegionTab('az')}
                      className={`flex-1 py-1 rounded-lg transition-colors ${
                        uniRegionTab === 'az'
                          ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      🇦🇿 Azərbaycan
                    </button>
                    <button
                      type="button"
                      onClick={() => setUniRegionTab('tr')}
                      className={`flex-1 py-1 rounded-lg transition-colors ${
                        uniRegionTab === 'tr'
                          ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      🇹🇷 Türkiyə
                    </button>
                    <button
                      type="button"
                      onClick={() => setUniRegionTab('world')}
                      className={`flex-1 py-1 rounded-lg transition-colors ${
                        uniRegionTab === 'world'
                          ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] font-bold shadow-xs'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      🌐 Qlobal
                    </button>
                  </div>

                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                    <input
                      type="text"
                      value={uniSearchQuery}
                      onChange={(e) => setUniSearchQuery(e.target.value)}
                      placeholder="Universitet axtarın..."
                      className="w-full pl-8 pr-3 py-1.5 text-xs bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl text-[var(--text-primary)] focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="max-h-48 overflow-y-auto space-y-1 pr-1">
                    {filteredUniversities.map((uni) => (
                      <button
                        key={uni.id}
                        type="button"
                        onClick={() => {
                          if (onUpdateUniversity) onUpdateUniversity(uni.id);
                          setIsUniListOpen(false);
                        }}
                        className={`w-full flex items-center justify-between p-2 rounded-xl text-left text-xs transition-colors border ${
                          currentUni.id === uni.id
                            ? 'bg-amber-500/10 border-amber-500/40 text-[var(--text-primary)] font-bold'
                            : 'bg-[var(--bg-surface-muted)] border-transparent hover:border-[var(--border-subtle)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0 pr-2">
                          <span>{uni.countryFlag}</span>
                          <span className="truncate font-medium">{uni.name} ({uni.shortName})</span>
                        </div>
                        {currentUni.id === uni.id && (
                          <Check className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: AMBIENT FOCUS AUDIO */}
          {activeTab === 'ambient' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider block">
                  {t.ambientTitle}
                </span>
                <p className="text-xs text-[var(--text-muted)]">
                  {t.ambientDesc}
                </p>
              </div>

              {/* Sound Mode Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'off' as AmbientSoundType, label: t.ambientOff, icon: VolumeX },
                  { id: 'rain' as AmbientSoundType, label: t.ambientRain, icon: CloudRain },
                  { id: 'fireplace' as AmbientSoundType, label: t.ambientFireplace, icon: Flame },
                  { id: 'waves' as AmbientSoundType, label: t.ambientWaves, icon: Waves },
                  { id: 'alpha432' as AmbientSoundType, label: t.ambientAlpha432, icon: Sparkles },
                  { id: 'breeze' as AmbientSoundType, label: t.ambientBreeze, icon: Wind },
                ].map((sound) => {
                  const isPlaying = ambientMode === sound.id;
                  const Icon = sound.icon;

                  return (
                    <div
                      key={sound.id}
                      onClick={() => handleAmbientChange(sound.id)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                        isPlaying
                          ? 'border-amber-500 bg-amber-500/10 text-[var(--text-primary)] shadow-sm ring-1 ring-amber-500/30'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] hover:border-[var(--text-muted)]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${isPlaying ? 'text-amber-500' : 'text-[var(--text-muted)]'}`} />
                        <span className="text-xs font-semibold">{sound.label}</span>
                      </div>

                      {isPlaying && (
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500 text-stone-950 animate-pulse">
                          PLAYING
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Volume Slider */}
              {ambientMode !== 'off' && (
                <div className="p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] space-y-2 animate-fade-in">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span>{t.volumeLabel}</span>
                    <span className="font-mono text-amber-600 dark:text-amber-400 font-bold">{Math.round(volume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={volume}
                    onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              )}
            </div>
          )}

          {/* TAB 5: LANGUAGE & ACADEMIC LEVEL */}
          {activeTab === 'general' && (
            <div className="space-y-4">
              {/* Language Selector */}
              <div>
                <span className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider block mb-2">
                  {t.systemLanguageLabel}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { code: 'az', name: 'Azərbaycan', flag: '🇦🇿' },
                    { code: 'en', name: 'English', flag: '🇬🇧' },
                    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
                    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
                  ].map((l) => (
                    <button
                      key={l.code}
                      onClick={() => setLanguage(l.code as any)}
                      className={`p-2.5 rounded-xl border text-xs flex items-center justify-center gap-2 transition-all ${
                        language === l.code
                          ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-bold shadow-xs'
                          : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span>{l.flag}</span>
                      <span>{l.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Academic Level */}
              <div>
                <span className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider block mb-2">
                  {t.targetLevelLabel}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(['Introductory', 'Undergraduate', 'Graduate', 'Advanced Research'] as const).map((lvl) => {
                    const label =
                      lvl === 'Introductory'
                        ? t.levelIntroductory
                        : lvl === 'Undergraduate'
                        ? t.levelUndergraduate
                        : lvl === 'Graduate'
                        ? t.levelGraduate
                        : t.levelAdvancedResearch;

                    return (
                      <button
                        key={lvl}
                        onClick={() => setAcademicLevel(lvl)}
                        className={`p-2.5 rounded-xl border text-xs text-left transition-all ${
                          academicLevel === lvl
                            ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-bold shadow-xs'
                            : 'bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="block font-semibold">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-[var(--bg-surface-muted)] border-t border-[var(--border-subtle)] flex items-center justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[var(--text-primary)] text-[var(--accent-contrast)] text-xs font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-sm"
          >
            {t.saveBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
