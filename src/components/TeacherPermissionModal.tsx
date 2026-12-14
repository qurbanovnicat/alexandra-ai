import React from 'react';
import { X, ShieldAlert, CheckCircle2, GraduationCap, ArrowRight, UserCheck, BookOpen } from 'lucide-react';
import { StudentProfile, updateUserRole } from '../lib/firebase';

interface TeacherPermissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: StudentProfile | null;
  onOpenAuth: () => void;
  onRoleChanged: (updatedUser: StudentProfile) => void;
  onProceedToImport: () => void;
  language: 'az' | 'en' | 'tr' | 'ru';
}

export const TeacherPermissionModal: React.FC<TeacherPermissionModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onOpenAuth,
  onRoleChanged,
  onProceedToImport,
  language,
}) => {
  if (!isOpen) return null;

  const t = {
    az: {
      badge: 'Akademik İcazə Nəzarəti',
      title: 'Müəllim & Professor Heyəti İcazəsi Tələb Olunur',
      subtitle: 'Elmi məqalə, mühazirə konspekti və tədris proqramı daxil etmək səlahiyyəti yalnız təsdiqlənmiş müəllim heyətinə aiddir.',
      whyTitle: 'Niyə bu icazə vacibdir?',
      whyPoint1: 'Kitabxana fondunun elmi dəqiqliyini və keyfiyyət standartlarını qorumaq.',
      whyPoint2: 'Yalnız kafedra tərəfindən təsdiq olunmuş sillabus və mühazirələri tələbələrə təqdim etmək.',
      whyPoint3: 'Tələbələr üçün AI repetitor və kolokvium bazasının etibarlı qalmasını təmin etmək.',
      currentStatus: 'Cari Hesab Statusu',
      notLoggedIn: 'Sistemə daxil olunmayıb (Qonaq)',
      studentRole: 'Tələbə Tədqiqatçı',
      switchTeacherBtn: 'Müəllim / Professor Statusunu Aktivləşdir',
      switchTeacherDesc: 'Test və tədris məqsədilə profilinizi dərhal Müəllim səlahiyyətinə keçirin.',
      loginTeacherBtn: 'Müəllim Hesabı ilə Daxil Ol',
      closeBtn: 'Geri Qayıt',
      proceedBtn: 'Məqalə Daxilinə Keç',
    },
    en: {
      badge: 'Academic Permission Guard',
      title: 'Faculty & Lecturer Authorization Required',
      subtitle: 'Importing course materials, lecture notes, and treatises is restricted to verified academic faculty.',
      whyTitle: 'Why is this restricted?',
      whyPoint1: 'To maintain strict academic rigor and peer-reviewed library standards.',
      whyPoint2: 'To ensure course syllabi and lecture texts are vetted by department professors.',
      whyPoint3: 'To keep AI tutor answers and colloquium quizzes scientifically reliable for students.',
      currentStatus: 'Current Session Status',
      notLoggedIn: 'Not Signed In (Guest)',
      studentRole: 'Student Scholar',
      switchTeacherBtn: 'Activate Faculty / Teacher Privileges',
      switchTeacherDesc: 'Instantly enable lecturer rights for testing and curriculum authoring.',
      loginTeacherBtn: 'Sign In as Faculty',
      closeBtn: 'Go Back',
      proceedBtn: 'Proceed to Paper Import',
    },
    tr: {
      badge: 'Akademik Yetki Kontrolü',
      title: 'Öğretim Üyesi & Profesör Yetkisi Gerekli',
      subtitle: 'Kütüphaneye makale, ders notu veya müfredat ekleme yetkisi yalnızca onaylı öğretim üyelerine aittir.',
      whyTitle: 'Bu yetki neden gereklidir?',
      whyPoint1: 'Kütüphane arşivinin akademik kalitesini ve doğruluğunu korumak.',
      whyPoint2: 'Sadece kürsü ve bölüm onaylı ders materyallerinin sunulmasını sağlamak.',
      whyPoint3: 'Öğrenciler için yapay zeka eğitmen ve sınav sorularının güvenilirliğini korumak.',
      currentStatus: 'Mevcut Hesap Durumu',
      notLoggedIn: 'Giriş Yapılmadı (Misafir)',
      studentRole: 'Öğrenci Araştırmacı',
      switchTeacherBtn: 'Öğretim Üyesi Yetkisini Etkinleştir',
      switchTeacherDesc: 'Test ve eğitim amaçlı olarak profilinizi Öğretmen yetkisine geçirin.',
      loginTeacherBtn: 'Öğretmen Hesabı ile Giriş Yap',
      closeBtn: 'Geri Dön',
      proceedBtn: 'Makale Yüklemeye Geç',
    },
    ru: {
      badge: 'Академический контроль прав',
      title: 'Требуются права преподавателя или профессора',
      subtitle: 'Публикация материалов, статей и конспектов доступна только верифицированным преподавателям кафедры.',
      whyTitle: 'Почему это необходимо?',
      whyPoint1: 'Для сохранения научной строгости и высоких стандартов библиотечного фонда.',
      whyPoint2: 'Чтобы студенты получали проверенные лекции и учебные планы.',
      whyPoint3: 'Для надежности ответов AI-тьютора и материалов коллоквиумов.',
      currentStatus: 'Текущий статус',
      notLoggedIn: 'Не авторизован (Гость)',
      studentRole: 'Студент-исследователь',
      switchTeacherBtn: 'Активировать статус преподавателя',
      switchTeacherDesc: 'Мгновенно переключите профиль на права преподавателя для тестирования.',
      loginTeacherBtn: 'Войти как преподаватель',
      closeBtn: 'Назад',
      proceedBtn: 'Перейти к загрузке',
    },
  }[language];

  const handleActivateTeacher = () => {
    if (!currentUser) {
      onOpenAuth();
      onClose();
      return;
    }
    const updated = updateUserRole('teacher');
    if (updated) {
      onRoleChanged(updated);
      onProceedToImport();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in text-[var(--text-primary)]">
      <div className="relative w-full max-w-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl shadow-2xl overflow-hidden text-[var(--text-primary)]">
        {/* Header */}
        <div className="relative px-6 pt-6 pb-5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] transition-colors"
            title={t.closeBtn}
          >
            <X className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 mb-3">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>{t.badge}</span>
          </div>

          <h3 className="font-serif-academic text-xl font-bold text-[var(--text-primary)]">
            {t.title}
          </h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {t.subtitle}
          </p>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Current Status Pill */}
          <div className="p-3 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg flex items-center justify-between text-xs">
            <span className="text-[var(--text-muted)]">{t.currentStatus}:</span>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[var(--text-primary)]">
                {!currentUser
                  ? t.notLoggedIn
                  : currentUser.role === 'teacher'
                  ? 'Müəllim / Professor (Aktiv)'
                  : `${currentUser.displayName || t.studentRole} (Tələbə)`}
              </span>
            </div>
          </div>

          {/* Explanation Box */}
          <div className="p-4 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] space-y-2 text-xs">
            <h4 className="font-semibold text-[var(--text-primary)] flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[var(--text-secondary)]" />
              <span>{t.whyTitle}</span>
            </h4>
            <ul className="space-y-1.5 text-[var(--text-secondary)] pl-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{t.whyPoint1}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{t.whyPoint2}</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{t.whyPoint3}</span>
              </li>
            </ul>
          </div>

          {/* Action Trigger Card */}
          {currentUser ? (
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl space-y-2.5">
              <div className="flex items-start gap-3">
                <UserCheck className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-semibold text-xs text-[var(--text-primary)]">
                    {t.switchTeacherBtn}
                  </h5>
                  <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                    {t.switchTeacherDesc}
                  </p>
                </div>
              </div>
              <button
                onClick={handleActivateTeacher}
                className="w-full py-2.5 px-4 bg-[var(--text-primary)] text-[var(--accent-contrast)] hover:opacity-90 font-semibold text-xs rounded-lg shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>{t.proceedBtn}</span>
              </button>
            </div>
          ) : (
            <div className="p-4 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-xl space-y-2">
              <p className="text-xs text-[var(--text-secondary)]">
                Müəllim heyətinə məxsus hesabınız varsa daxil olun, yaxud qeydiyyat zamanı 'Müəllim / Professor' rolunu seçin.
              </p>
              <button
                onClick={() => {
                  onClose();
                  onOpenAuth();
                }}
                className="w-full py-2.5 px-4 bg-[var(--text-primary)] text-[var(--accent-contrast)] hover:opacity-90 font-semibold text-xs rounded-lg shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <span>{t.loginTeacherBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-[var(--bg-surface-muted)] border-t border-[var(--border-subtle)] flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] transition-colors"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
