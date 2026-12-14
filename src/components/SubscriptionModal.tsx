import React, { useState } from 'react';
import { X, Check, Award, Sparkles, BookOpen, GraduationCap, FileCode, ShieldCheck, HeartHandshake, ArrowRight, CreditCard } from 'lucide-react';
import { StudentProfile, updateStudentSubscription } from '../lib/firebase';
import { SubscriptionTier } from '../types/academic';
import { PaymentCheckoutModal } from './PaymentCheckoutModal';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: StudentProfile | null;
  onSubscriptionUpdated: (updatedUser: StudentProfile) => void;
  onOpenAuth: () => void;
  language: 'az' | 'en' | 'tr' | 'ru';
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onSubscriptionUpdated,
  onOpenAuth,
  language,
}) => {
  const [selectedBilling, setSelectedBilling] = useState<'monthly' | 'semester'>('monthly');
  const [checkoutTier, setCheckoutTier] = useState<SubscriptionTier | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const t = {
    az: {
      badge: 'Akademik İnkişaf & Tələbə Təqaüdü Modeli',
      title: 'Tələbə Abunəliyi və Akademik Planlar',
      subtitle: 'Məqsədimiz təhsildə bərabər və yüksək səviyyəli gələcək qurmaqdır. Özəl seçimlərlə dərslərinizə və imtahanlarınıza daha dərindən hazırlaşın.',
      billingMonthly: 'Aylıq Ödəniş',
      billingSemester: 'Semestr Paketi (-25% Tələbə Endirimi)',
      currentPlanBadge: 'Cari Planınız',
      activateBtn: 'Bu Planı Seç',
      activeBtn: 'Hazırda Aktivdir',
      plan1Title: 'Standart Tələbə',
      plan1Price: '0 ₼',
      plan1Period: '/ ömürlük pulsuz',
      plan1Desc: 'Bütün tələbələr üçün açıq baza elmi mütaliə və araşdırma zalı.',
      plan1Features: [
        'Bütün elmi fond risalələrinə limitsiz baxış',
        'Gündəlik 5 akademik icraçı sintez',
        'Baza kafedra seminar sualları',
        'Standart tələbə qeydləri və haşiyələr',
      ],
      plan2Title: 'Tələbə Pro (Ən Populyar)',
      plan2Price: selectedBilling === 'monthly' ? '9.90 ₼' : '7.40 ₼',
      plan2Period: '/ ay',
      plan2Desc: 'Semestr imtahanlarında yüksək GPA və kolokviumlarda maksimum nəticə üçün.',
      plan2Features: [
        'Limitsiz Sİ Kafedra seminarları və professor rəyləri',
        'Bütün dillərdə fərdi kolokvium və sınaq simulyasiyası',
        'Aktiv yaddaş vərəqələrinin limitsiz tərtibatı',
        'Audio mühazirələrin tam səsləndirilməsi',
        'Konspekt və sintezlərin PDF/LaTeX formatında ixracı',
        'Tələbə profilində rəsmi "Pro Scholar" status nişanı',
      ],
      plan3Title: 'Tədqiqatçı & Magistratura',
      plan3Price: selectedBilling === 'monthly' ? '19.90 ₼' : '14.90 ₼',
      plan3Period: '/ ay',
      plan3Desc: 'Elmi məqalə, diplom işi və dissertasiya hazırlayan akademik tədqiqatçılar üçün.',
      plan3Features: [
        'Limitsiz xüsusi fənn və syllabus modulu sintezi',
        'Məqalə və tezislərin dərin elmi metodoloji analizi',
        'Biblioqrafik sitat generatoru (APA 7, IEEE, Harvard, MLA)',
        'Fərdi elmi rəhbər professor mentorluğu',
        'Bütün fənlər üzrə prioritet analitik hesablama gücü',
      ],
      missionNote: 'Alexandria Elmi Fondundan gələn vəsaitin bir hissəsi az təminatlı tələbələrin rəqəmsal təhsil resurslarına pulsuz çıxışına yönəldilir.',
      loginRequired: 'Planı aktivləşdirmək üçün əvvəlcə tələbə hesabınıza daxil olmalısınız.',
      successPrompt: 'Planınız uğurla aktivləşdirildi! Tələbə statusunuz yeniləndi.',
    },
    en: {
      badge: 'Academic Excellence & Student Opportunity',
      title: 'Student Membership & Academic Tiers',
      subtitle: 'Empowering students to excel in coursework and scholarly research with high-yield university tooling.',
      billingMonthly: 'Monthly',
      billingSemester: 'Semester Pass (-25% Student Discount)',
      currentPlanBadge: 'Active Plan',
      activateBtn: 'Select Plan',
      activeBtn: 'Currently Active',
      plan1Title: 'Standard Scholar',
      plan1Price: '0 ₼',
      plan1Period: '/ forever free',
      plan1Desc: 'Foundational reading hall and general collection access.',
      plan1Features: [
        'Unlimited reading across the core library corpus',
        '5 executive scholarly syntheses daily',
        'Standard faculty seminar inquiries',
        'Personal marginalia & research notes',
      ],
      plan2Title: 'Scholar Pro (Most Popular)',
      plan2Price: selectedBilling === 'monthly' ? '9.90 ₼' : '7.40 ₼',
      plan2Period: '/ month',
      plan2Desc: 'Optimized for high course examination grades and active conceptual recall.',
      plan2Features: [
        'Unlimited faculty seminars and multi-perspective guidance',
        'Personalized diagnostic colloquium quizzes across all languages',
        'Unlimited active recall flashcards',
        'Complete high-fidelity lecture audio narration',
        'One-click PDF / LaTeX export of syntheses and notes',
        'Official "Pro Scholar" badge on matriculation profile',
      ],
      plan3Title: 'Fellow & Graduate Research',
      plan3Price: selectedBilling === 'monthly' ? '19.90 ₼' : '14.90 ₼',
      plan3Period: '/ month',
      plan3Desc: 'For thesis writers, graduate fellows, and faculty researchers.',
      plan3Features: [
        'Unlimited topic synthesis & custom course readings',
        'Deep methodological review of student papers and drafts',
        'Citation & bibliography engine (APA, IEEE, Chicago, MLA)',
        'Priority computational bandwidth for mathematical derivations',
      ],
      missionNote: 'A portion of proceeds funds digital library grants for underserved university students.',
      loginRequired: 'Please sign in to your student account to activate a subscription.',
      successPrompt: 'Your scholar subscription was successfully upgraded!',
    },
    tr: {
      badge: 'Akademik Başarı & Öğrenci Bursu Modeli',
      title: 'Öğrenci Aboneliği ve Akademik Planlar',
      subtitle: 'Derslerinize ve sınavlarınıza en iyi şekilde hazırlanmanız için özel seçenekler.',
      billingMonthly: 'Aylık',
      billingSemester: 'Dönemlik Paket (%25 İndirimli)',
      currentPlanBadge: 'Mevcut Plan',
      activateBtn: 'Planı Seç',
      activeBtn: 'Aktif',
      plan1Title: 'Standart Öğrenci',
      plan1Price: '0 ₼',
      plan1Period: '/ ücretsiz',
      plan1Desc: 'Tüm öğrenciler için açık temel okuma salonu.',
      plan1Features: [
        'Tüm temel arşive sınırsız erişim',
        'Günde 5 akademik özet sentezi',
        'Standart kürsü seminerleri',
      ],
      plan2Title: 'Öğrenci Pro',
      plan2Price: selectedBilling === 'monthly' ? '9.90 ₼' : '7.40 ₼',
      plan2Period: '/ ay',
      plan2Desc: 'Sınav başarısı ve yüksek not ortalaması için özel araçlar.',
      plan2Features: [
        'Sınırsız kürsü hocası semineri',
        'Bireysel sınav ve kolokyum simülasyonları',
        'Sesli ders anlatımları',
        'PDF ve LaTeX olarak not indirme',
      ],
      plan3Title: 'Araştırmacı & Tez',
      plan3Price: selectedBilling === 'monthly' ? '19.90 ₼' : '14.90 ₼',
      plan3Period: '/ ay',
      plan3Desc: 'Yüksek lisans ve tez hazırlığı yapanlar için.',
      plan3Features: [
        'Sınırsız yeni araştırma konusu oluşturma',
        'Tez ve makale analizi',
        'Otomatik akademik kaynakça oluşturucu',
      ],
      missionNote: 'Gelirin bir kısmı dezavantajlı öğrencilerin eğitim materyallerine erişimine ayrılmaktadır.',
      loginRequired: 'Abonelik seçmek için lütfen önce giriş yapın.',
      successPrompt: 'Abonelik planınız başarıyla etkinleştirildi!',
    },
    ru: {
      badge: 'Академическое развитие студентов',
      title: 'Студенческие тарифы и подписка',
      subtitle: 'Специальные возможности для успешной сдачи экзаменов и научных исследований.',
      billingMonthly: 'Ежемесячно',
      billingSemester: 'Семестровый тариф (скидка 25%)',
      currentPlanBadge: 'Текущий план',
      activateBtn: 'Выбрать тариф',
      activeBtn: 'Активен',
      plan1Title: 'Стандарт',
      plan1Price: '0 ₼',
      plan1Period: '/ бесплатно',
      plan1Desc: 'Базовый доступ к фондам библиотеки.',
      plan1Features: [
        'Доступ ко всем материалам читального зала',
        '5 академических синтезов в день',
        'Базовые вопросы на семинарах',
      ],
      plan2Title: 'Студент Pro',
      plan2Price: selectedBilling === 'monthly' ? '9.90 ₼' : '7.40 ₼',
      plan2Period: '/ мес',
      plan2Desc: 'Для максимального балла на сессии и коллоквиумах.',
      plan2Features: [
        'Безлимитные семинары с преподавателями кафедры',
        'Персональные тесты и коллоквиумы',
        'Генерация карточек памяти на всех языках',
        'Аудио-лекции полного формата',
        'Экспорт конспектов в PDF/LaTeX',
      ],
      plan3Title: 'Исследователь & Магистр',
      plan3Price: selectedBilling === 'monthly' ? '19.90 ₼' : '14.90 ₼',
      plan3Period: '/ мес',
      plan3Desc: 'Для подготовки дипломных работ и диссертаций.',
      plan3Features: [
        'Безлимитный синтез новых спецкурсов',
        'Академический аудит научных статей',
        'Генератор библиографий по стандартам',
      ],
      missionNote: 'Часть средств направляется на поддержку образовательных грантов для студентов.',
      loginRequired: 'Пожалуйста, войдите в систему для оформления подписки.',
      successPrompt: 'Тариф успешно обновлен!',
    },
  }[language];

  const handleSelectTier = (tier: SubscriptionTier) => {
    if (!currentUser) {
      onClose();
      onOpenAuth();
      return;
    }

    if (tier === 'free') {
      const updated = updateStudentSubscription('free');
      if (updated) {
        onSubscriptionUpdated(updated);
        setSuccessMsg(t.successPrompt);
        setTimeout(() => {
          setSuccessMsg(null);
          onClose();
        }, 1500);
      }
      return;
    }

    // Open Payment Checkout Modal for paid tiers
    setCheckoutTier(tier);
  };

  const currentTier = currentUser?.subscriptionTier || 'free';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in text-[var(--text-primary)]">
      <div className="relative w-full max-w-4xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl shadow-2xl overflow-hidden text-[var(--text-primary)]">
        {/* Header */}
        <div className="relative px-6 pt-7 pb-5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-center">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="text-[11px] font-mono uppercase tracking-widest text-[var(--text-muted)] font-semibold block mb-1">
            {t.badge}
          </span>
          <h3 className="font-serif-academic text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            {t.title}
          </h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)] reading-column mx-auto">
            {t.subtitle}
          </p>

          {/* Billing Switcher */}
          <div className="mt-4 inline-flex items-center p-1 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-xs">
            <button
              onClick={() => setSelectedBilling('monthly')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-colors ${
                selectedBilling === 'monthly'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.billingMonthly}
            </button>
            <button
              onClick={() => setSelectedBilling('semester')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-colors ${
                selectedBilling === 'semester'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.billingSemester}
            </button>
          </div>
        </div>

        {/* Success Alert */}
        {successMsg && (
          <div className="p-3 bg-emerald-500/15 border-b border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs text-center font-medium flex items-center justify-center gap-2">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* 3 Pricing Cards Grid */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-5 max-h-[65vh] overflow-y-auto">
          {/* Card 1: Standard Free */}
          <div className="flex flex-col justify-between p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-serif-academic font-bold text-base text-[var(--text-primary)]">
                  {t.plan1Title}
                </h4>
                {currentTier === 'free' && (
                  <span className="text-[10px] font-mono uppercase bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] px-2 py-0.5 rounded font-semibold">
                    {t.currentPlanBadge}
                  </span>
                )}
              </div>

              <div className="my-3">
                <span className="font-serif-academic text-3xl font-bold text-[var(--text-primary)]">
                  {t.plan1Price}
                </span>
                <span className="text-xs text-[var(--text-muted)] ml-1">
                  {t.plan1Period}
                </span>
              </div>

              <p className="text-xs text-[var(--text-secondary)] font-serif leading-relaxed mb-4">
                {t.plan1Desc}
              </p>

              <ul className="space-y-2 text-xs text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-4">
                {t.plan1Features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--text-secondary)] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => handleSelectTier('free')}
              disabled={currentTier === 'free'}
              className="mt-6 w-full py-2 px-3 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)] text-xs font-semibold text-[var(--text-primary)] disabled:opacity-50 transition-colors"
            >
              {currentTier === 'free' ? t.activeBtn : t.activateBtn}
            </button>
          </div>

          {/* Card 2: Student Pro (Highlighted) */}
          <div className="flex flex-col justify-between p-5 rounded-xl border-2 border-[var(--text-primary)] bg-[var(--bg-surface)] relative shadow-md">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--text-primary)] text-[var(--accent-contrast)] px-3 py-0.5 rounded-full text-[10px] uppercase font-mono font-bold tracking-wider">
              Tələbə Seçimi
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-serif-academic font-bold text-base text-[var(--text-primary)] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>{t.plan2Title}</span>
                </h4>
                {currentTier === 'pro' && (
                  <span className="text-[10px] font-mono uppercase bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded font-semibold border border-emerald-500/30">
                    {t.currentPlanBadge}
                  </span>
                )}
              </div>

              <div className="my-3">
                <span className="font-serif-academic text-3xl font-bold text-[var(--text-primary)]">
                  {t.plan2Price}
                </span>
                <span className="text-xs text-[var(--text-muted)] ml-1">
                  {t.plan2Period}
                </span>
              </div>

              <p className="text-xs text-[var(--text-secondary)] font-serif leading-relaxed mb-4">
                {t.plan2Desc}
              </p>

              <ul className="space-y-2 text-xs text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-4">
                {t.plan2Features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="font-medium text-[var(--text-primary)]">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => handleSelectTier('pro')}
              disabled={currentTier === 'pro'}
              className="mt-6 w-full py-2.5 px-3 rounded-lg bg-[var(--text-primary)] hover:opacity-90 text-[var(--accent-contrast)] text-xs font-semibold shadow transition-opacity flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              <span>{currentTier === 'pro' ? t.activeBtn : t.activateBtn}</span>
              {currentTier !== 'pro' && <ArrowRight className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Card 3: Fellow & Graduate */}
          <div className="flex flex-col justify-between p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-serif-academic font-bold text-base text-[var(--text-primary)] flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[var(--text-secondary)]" />
                  <span>{t.plan3Title}</span>
                </h4>
                {currentTier === 'fellow' && (
                  <span className="text-[10px] font-mono uppercase bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded font-semibold border border-emerald-500/30">
                    {t.currentPlanBadge}
                  </span>
                )}
              </div>

              <div className="my-3">
                <span className="font-serif-academic text-3xl font-bold text-[var(--text-primary)]">
                  {t.plan3Price}
                </span>
                <span className="text-xs text-[var(--text-muted)] ml-1">
                  {t.plan3Period}
                </span>
              </div>

              <p className="text-xs text-[var(--text-secondary)] font-serif leading-relaxed mb-4">
                {t.plan3Desc}
              </p>

              <ul className="space-y-2 text-xs text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-4">
                {t.plan3Features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[var(--text-secondary)] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => handleSelectTier('fellow')}
              disabled={currentTier === 'fellow'}
              className="mt-6 w-full py-2 px-3 rounded-lg border border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)] text-xs font-semibold text-[var(--text-primary)] disabled:opacity-50 transition-colors"
            >
              {currentTier === 'fellow' ? t.activeBtn : t.activateBtn}
            </button>
          </div>
        </div>

        {/* Mission note footer */}
        <div className="px-6 py-4 bg-[var(--bg-surface-muted)] border-t border-[var(--border-subtle)] flex items-center gap-3 text-xs text-[var(--text-secondary)]">
          <HeartHandshake className="w-5 h-5 text-[var(--text-muted)] shrink-0" />
          <p className="font-serif leading-relaxed">
            {t.missionNote}
          </p>
        </div>
      </div>

      {checkoutTier && (
        <PaymentCheckoutModal
          isOpen={true}
          onClose={() => setCheckoutTier(null)}
          tier={checkoutTier}
          billing={selectedBilling}
          currentUser={currentUser}
          onSuccess={(updated) => {
            onSubscriptionUpdated(updated);
            setSuccessMsg(t.successPrompt);
            setTimeout(() => {
              setCheckoutTier(null);
              onClose();
            }, 1000);
          }}
          language={language}
        />
      )}
    </div>
  );
};
