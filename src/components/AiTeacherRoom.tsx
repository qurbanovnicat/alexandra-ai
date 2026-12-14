import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  GraduationCap,
  BookOpen,
  Volume2,
  VolumeX,
  User,
  Quote,
  X,
  MessageSquare,
  History,
  Trash2,
  RotateCcw,
  Sparkles,
  Search,
  MoreVertical,
  Pin,
  PinOff,
  Edit2,
  Share2,
  Plus,
  Check,
} from 'lucide-react';
import { AcademicDocument, TeacherPersonaId, ChatMessage, AcademicDifficulty, SeminarSession } from '../types/academic';
import { TEACHER_PERSONAS } from '../data/libraryCatalog';
import {
  StudentProfile,
  saveSeminarDialogueToCloud,
  getAllSeminarSessionsFromCloud,
  getSeminarDialogueFromCloud,
  deleteSeminarSessionInCloud,
} from '../lib/firebase';

interface AiTeacherRoomProps {
  document: AcademicDocument;
  academicLevel: AcademicDifficulty;
  initialSnippet?: string;
  onClearSnippet?: () => void;
  onNavigateToReader: () => void;
  language: 'az' | 'en' | 'tr' | 'ru';
  currentUser?: StudentProfile | null;
  onOpenAuth?: () => void;
}

export const AiTeacherRoom: React.FC<AiTeacherRoomProps> = ({
  document,
  academicLevel,
  initialSnippet = '',
  onClearSnippet,
  onNavigateToReader,
  language,
  currentUser,
  onOpenAuth,
}) => {
  const [selectedPersonaId, setSelectedPersonaId] = useState<TeacherPersonaId>('socratic');
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeSnippet, setActiveSnippet] = useState(initialSnippet);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const currentPersona = TEACHER_PERSONAS.find((p) => p.id === selectedPersonaId) || TEACHER_PERSONAS[0];

  // User account identity - binds chat history strictly to the logged-in account
  const activeUserId = currentUser?.uid || 'guest';
  const storageKey = `alexandria_chat_${activeUserId}_${document.id}_${selectedPersonaId}_${language}`;

  const t = {
    az: {
      facultyLabel: 'Kafedra Heyəti & Elmi Rəhbərlər:',
      contextPrefix: 'Müzakirə olunan əsər:',
      openTextBtn: 'Mətni Aç',
      passageTitle: 'Seçilmiş Mətn Haşiyəsi:',
      youLabel: 'Siz (Tələbə)',
      listenBtn: 'Səsli Dinlə',
      stopVoice: 'Səsi Dayandır',
      thinking: 'pedaqoji şərhi hazırlayır...',
      suggestedTitle: 'Tövsiyə olunan seminar sualları:',
      inputPlaceholder: `${currentPersona.name} ilə ${document.title} mövzusunu müzakirə edin...`,
      sendBtn: 'Sual Göndər',
      historyBtn: 'Yazışma Keçmişi',
      historyTitle: 'Seminar Dialoq Keçmişi',
      historyEmpty: 'Hələ ki heç bir yazışma qeydə alınmayıb.',
      clearHistoryBtn: 'Söhbəti Təmizlə',
      clearConfirm: 'Bu professorla bütün söhbət tarixçəsini silmək istədiyinizdən əminsiniz?',
      messageCount: (count: number) => `${count} mesaj`,
    },
    en: {
      facultyLabel: 'Faculty Mentors & Academic Chairs:',
      contextPrefix: 'Treatise under inquiry:',
      openTextBtn: 'Open Text',
      passageTitle: 'Annotated Passage Under Discussion:',
      youLabel: 'You (Scholar)',
      listenBtn: 'Listen Aloud',
      stopVoice: 'Stop Voice',
      thinking: 'formulating scholarly advice...',
      suggestedTitle: 'Suggested academic inquiries:',
      inputPlaceholder: `Discuss ${document.title} with ${currentPersona.name}...`,
      sendBtn: 'Submit Inquiry',
      historyBtn: 'Chat History',
      historyTitle: 'Seminar Dialogue History',
      historyEmpty: 'No seminar exchanges recorded yet.',
      clearHistoryBtn: 'Clear Chat',
      clearConfirm: 'Are you sure you want to clear the entire dialogue with this faculty member?',
      messageCount: (count: number) => `${count} messages`,
    },
    tr: {
      facultyLabel: 'Kürsü Heyeti & Danışmanlar:',
      contextPrefix: 'İncelenen risale:',
      openTextBtn: 'Metni Aç',
      passageTitle: 'Seçili Metin Parçası:',
      youLabel: 'Siz (Öğrenci)',
      listenBtn: 'Sesli Dinle',
      stopVoice: 'Durdur',
      thinking: 'akademik cevabı hazırlıyor...',
      suggestedTitle: 'Önerilen seminer soruları:',
      inputPlaceholder: `${currentPersona.name} ile konuyu tartışın...`,
      sendBtn: 'Gönder',
      historyBtn: 'Sohbet Geçmişi',
      historyTitle: 'Seminer Konuşma Geçmişi',
      historyEmpty: 'Henüz kaydedilmiş bir seminer yazışması yok.',
      clearHistoryBtn: 'Sohbeti Temizle',
      clearConfirm: 'Bu öğretim üyesiyle olan tüm sohbet geçmişini silmek istediğinize emin misiniz?',
      messageCount: (count: number) => `${count} ileti`,
    },
    ru: {
      facultyLabel: 'Профессорский состав кафедры:',
      contextPrefix: 'Трактат на обсуждении:',
      openTextBtn: 'Открыть текст',
      passageTitle: 'Выделенный фрагмент текста:',
      youLabel: 'Вы (Студент)',
      listenBtn: 'Прослушать',
      stopVoice: 'Остановить',
      thinking: 'готовит педагогический ответ...',
      suggestedTitle: 'Рекомендуемые вопросы семинара:',
      inputPlaceholder: `Обсудить монографию с ${currentPersona.name}...`,
      sendBtn: 'Отправить',
      historyBtn: 'История бесед',
      historyTitle: 'История семинарского диалога',
      historyEmpty: 'История сообщений пока пуста.',
      clearHistoryBtn: 'Очистить беседу',
      clearConfirm: 'Вы уверены, что хотите удалить всю историю беседы с этим профессором?',
      messageCount: (count: number) => `${count} сообщ.`,
    },
  }[language];

  // User-specific storage key ensures conversations never leak between accounts or guest mode
  const sessionsStorageKey = `alexandria_seminar_sessions_${activeUserId}`;

  // Helper to retrieve cached sessions synchronously for the current user
  const getInitialSessionsFromStorage = (userId: string): SeminarSession[] => {
    try {
      const key = `alexandria_seminar_sessions_${userId}`;
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Initial session cache parse error:', e);
    }
    return [];
  };

  const initialCachedSessions = getInitialSessionsFromStorage(activeUserId);

  // Gemini-style multi-chat sessions list
  const [sessions, setSessions] = useState<SeminarSession[]>(() => initialCachedSessions);
  const [activeSessionId, setActiveSessionId] = useState<string>(() => {
    if (initialCachedSessions.length > 0) {
      return initialCachedSessions[0].id;
    }
    return `${document.id}_${selectedPersonaId}`;
  });
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (initialCachedSessions.length > 0 && initialCachedSessions[0].messages?.length > 0) {
      return initialCachedSessions[0].messages;
    }
    return [];
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMenuSessionId, setActiveMenuSessionId] = useState<string | null>(null);
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');

  // Helper to construct greeting
  const getInitialGreeting = (): string => {
    if (language === 'az') {
      return `Salam, hörmətli tələbə. Mən ${currentPersona.name}. Hazırda **${document.title}** (${document.subject}, ${academicLevel} səviyyəsi) üzərində işləyirik. ${
        activeSnippet ? `\n\nDiqqətinizi çəkən bu parçanı görürəm:\n> "${activeSnippet}"\n\nBu prinsip haqqında nə düşünürsünüz?` : 'Mövzu ilə bağlı hansı nəzəri məsələni müzakirə etmək istərdiniz?'
      }`;
    } else if (language === 'tr') {
      return `Merhaba değerli öğrenci. Ben ${currentPersona.name}. Şu anda **${document.title}** (${document.subject}, ${academicLevel} düzeyi) üzerinde çalışıyoruz. ${
        activeSnippet ? `\n\nİncelediğiniz bölümü görüyorum:\n> "${activeSnippet}"\n\nBu prensip hakkında ne düşünüyorsunuz?` : 'Hangi akademik konuyu veya teoremi tartışmak istersiniz?'
      }`;
    } else if (language === 'ru') {
      return `Здравствуйте, уважаемый студент. Я ${currentPersona.name}. В данный момент мы изучаем **${document.title}** (${document.subject}, уровень: ${academicLevel}). ${
        activeSnippet ? `\n\nОбращаю внимание на выбранный фрагмент:\n> "${initialSnippet}"\n\nКаковы ваши мысли по поводу этого положения?` : 'Какой теоретический вопрос или формулу мы разберем?'
      }`;
    } else {
      return `${currentPersona.greeting}\n\nWe are analyzing **${document.title}** (${document.subject}, ${academicLevel} level). ${
        activeSnippet ? `\n\nRegarding the highlighted passage:\n> "${activeSnippet}"\n\nHow would you like to proceed?` : 'What question or theorem shall we examine?'
      }`;
    }
  };

  // Switch sessions immediately when activeUserId (login/logout/switch user) changes
  useEffect(() => {
    let isMounted = true;

    // Load local storage for this specific activeUserId
    const userCached = getInitialSessionsFromStorage(activeUserId);
    if (userCached.length > 0) {
      setSessions(userCached);
      const first = userCached[0];
      setActiveSessionId(first.id);
      setMessages(first.messages || []);
      if (first.personaId) setSelectedPersonaId(first.personaId);
    } else {
      // Create empty/fresh state for this user
      const defaultId = `${document.id}_${selectedPersonaId}`;
      const initialMsg: ChatMessage = {
        id: `greeting-${Date.now()}`,
        role: 'assistant',
        content: getInitialGreeting(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        personaId: selectedPersonaId,
      };
      const defaultSession: SeminarSession = {
        id: defaultId,
        title: `${document.title.slice(0, 32)}...`,
        docId: document.id,
        docTitle: document.title,
        personaId: selectedPersonaId,
        language,
        messages: [initialMsg],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setSessions([defaultSession]);
      setActiveSessionId(defaultId);
      setMessages([initialMsg]);
    }

    // If logged in, fetch from Firestore cloud exclusively for currentUser.uid
    if (currentUser?.uid) {
      getAllSeminarSessionsFromCloud(currentUser.uid)
        .then((cloudSessions) => {
          if (!isMounted || !cloudSessions || !Array.isArray(cloudSessions)) return;
          if (cloudSessions.length > 0) {
            cloudSessions.sort((a, b) => {
              if (a.pinned && !b.pinned) return -1;
              if (!a.pinned && b.pinned) return 1;
              return new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime();
            });

            setSessions(cloudSessions);
            try {
              localStorage.setItem(`alexandria_seminar_sessions_${currentUser.uid}`, JSON.stringify(cloudSessions));
            } catch (e) {
              console.warn(e);
            }

            const activeMatch = cloudSessions.find((s) => s.id === activeSessionId) ||
                                cloudSessions.find((s) => s.docId === document.id) ||
                                cloudSessions[0];
            if (activeMatch) {
              setActiveSessionId(activeMatch.id);
              if (activeMatch.personaId) setSelectedPersonaId(activeMatch.personaId);
              setMessages(activeMatch.messages || []);
            }
          }
        })
        .catch((err) => console.warn('Cloud sessions fetch error:', err));
    }

    return () => {
      isMounted = false;
    };
  }, [activeUserId]);

  // Persist updated session to both Cloud and LocalStorage
  const persistSession = (updatedSession: SeminarSession) => {
    setSessions((prev) => {
      const idx = prev.findIndex((s) => s.id === updatedSession.id);
      let nextSessions: SeminarSession[];
      if (idx >= 0) {
        nextSessions = [...prev];
        nextSessions[idx] = updatedSession;
      } else {
        nextSessions = [updatedSession, ...prev];
      }

      // Sort pinned first, then by updatedAt
      nextSessions.sort((a, b) => {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      });

      // Save locally
      try {
        localStorage.setItem(sessionsStorageKey, JSON.stringify(nextSessions));
      } catch (e) {
        console.warn(e);
      }

      return nextSessions;
    });

    // Save to Firestore cloud
    if (currentUser?.uid) {
      saveSeminarDialogueToCloud(currentUser.uid, updatedSession.id, updatedSession).catch((err) =>
        console.warn('Cloud session save warning:', err)
      );
    }
  };

  // Create a brand new chat session (Gemini "+ Yeni Çat" style)
  const handleCreateNewChat = () => {
    const newSessionId = `session_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const initialMsg: ChatMessage = {
      id: `greeting-${Date.now()}`,
      role: 'assistant',
      content: getInitialGreeting(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      personaId: currentPersona.id,
    };

    const newSession: SeminarSession = {
      id: newSessionId,
      title: language === 'az' ? 'Yeni Seminar Söhbəti' : language === 'tr' ? 'Yeni Seminer Sohbeti' : language === 'ru' ? 'Новая беседа' : 'New Seminar Chat',
      docId: document.id,
      docTitle: document.title,
      personaId: selectedPersonaId,
      language,
      messages: [initialMsg],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setActiveSessionId(newSessionId);
    setMessages([initialMsg]);
    persistSession(newSession);
    setIsHistoryDrawerOpen(false);
  };

  // Switch to an existing session
  const handleSwitchSession = (session: SeminarSession) => {
    setActiveSessionId(session.id);
    setMessages(session.messages || []);
    if (session.personaId) {
      setSelectedPersonaId(session.personaId);
    }
    setIsHistoryDrawerOpen(false);
  };

  // Delete a session (Gemini style)
  const handleDeleteSession = (sessionId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (window.confirm(language === 'az' ? 'Bu söhbəti silmək istədiyinizdən əminsiniz?' : 'Delete this chat?')) {
      const remaining = sessions.filter((s) => s.id !== sessionId);
      setSessions(remaining);
      try {
        localStorage.setItem(sessionsStorageKey, JSON.stringify(remaining));
      } catch (err) {
        console.warn(err);
      }

      if (currentUser?.uid) {
        deleteSeminarSessionInCloud(currentUser.uid, sessionId).catch((err) =>
          console.warn('Cloud delete warning:', err)
        );
      }

      if (activeSessionId === sessionId) {
        if (remaining.length > 0) {
          handleSwitchSession(remaining[0]);
        } else {
          handleCreateNewChat();
        }
      }
      setActiveMenuSessionId(null);
    }
  };

  // Pin / Unpin a session (Gemini style)
  const handleTogglePinSession = (sessionId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const session = sessions.find((s) => s.id === sessionId);
    if (!session) return;
    const updated = { ...session, pinned: !session.pinned, updatedAt: new Date().toISOString() };
    persistSession(updated);
    setActiveMenuSessionId(null);
  };

  // Start renaming session
  const handleStartRename = (session: SeminarSession, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setEditingSessionId(session.id);
    setEditingTitle(session.title);
    setActiveMenuSessionId(null);
  };

  // Save renamed session
  const handleSaveRename = (sessionId: string) => {
    if (!editingTitle.trim()) {
      setEditingSessionId(null);
      return;
    }
    const session = sessions.find((s) => s.id === sessionId);
    if (session) {
      const updated = { ...session, title: editingTitle.trim(), updatedAt: new Date().toISOString() };
      persistSession(updated);
    }
    setEditingSessionId(null);
  };

  // Share session (Gemini style)
  const handleShareSession = (session: SeminarSession, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const shareText = `🎓 Alexandria AI Seminar Söhbəti (${session.docTitle} - ${currentPersona.name}):\n\n` +
      session.messages.map((m) => `${m.role === 'user' ? 'Tələbə' : currentPersona.name}: ${m.content}`).join('\n\n');
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      alert(language === 'az' ? 'Söhbət mətni mübadilə buferinə kopyalandı! İstədiyiniz yerə yapışdıra bilərsiniz.' : 'Chat copied to clipboard!');
    }
    setActiveMenuSessionId(null);
  };

  const handleClearHistory = () => {
    if (window.confirm(t.clearConfirm)) {
      try {
        localStorage.removeItem(storageKey);
      } catch (e) {
        console.warn(e);
      }

      if (currentUser?.uid) {
        clearSeminarDialogueInCloud(
          currentUser.uid,
          document.id,
          selectedPersonaId,
          language
        ).catch((err) => console.warn('Cloud clear error:', err));
      }

      setMessages([
        {
          id: 'initial-greeting',
          role: 'assistant',
          content: getInitialGreeting(),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          personaId: currentPersona.id,
        },
      ]);
      setIsHistoryDrawerOpen(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputValue).trim();
    if (!query || loading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      snippetContext: activeSnippet || undefined,
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputValue('');
    setLoading(true);

    try {
      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
          teacherPersona: selectedPersonaId,
          documentContext: document.fullText,
          selectedSnippet: activeSnippet,
          subject: document.subject,
          level: academicLevel,
          language,
        }),
      });

      if (!response.ok) throw new Error('Faculty failed to respond');
      const data = await response.json();

      const defaultFollowup = 
        language === 'az' ? 'Bu məqamı birlikdə daha ətraflı araşdıraq.' :
        language === 'tr' ? 'Bu noktayı birlikte daha ayrıntılı inceleyelim.' :
        language === 'ru' ? 'Давайте подробно разберем этот аспект вместе.' :
        'Let us investigate this nuance together.';

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply || defaultFollowup,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        personaId: selectedPersonaId,
      };

      const finalMessages = [...newMessages, assistantMessage];
      setMessages(finalMessages);

      // Update current active session in state and cloud/localStorage
      setSessions((prev) => {
        const currentSession = prev.find((s) => s.id === activeSessionId);
        // If session had default title and this is first user interaction, give it a title based on the user's prompt
        const currentTitle = currentSession?.title || '';
        const isDefaultTitle = currentTitle.includes('Yeni') || currentTitle.includes('New') || currentTitle.includes('Новая') || currentTitle.endsWith('...');
        const newTitle = (isDefaultTitle && query) ? (query.length > 32 ? query.slice(0, 32) + '...' : query) : currentTitle || query.slice(0, 32);

        const updated: SeminarSession = {
          id: activeSessionId,
          title: newTitle,
          docId: document.id,
          docTitle: document.title,
          personaId: selectedPersonaId,
          language,
          pinned: currentSession?.pinned || false,
          messages: finalMessages,
          createdAt: currentSession?.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        const remaining = prev.filter((s) => s.id !== activeSessionId);
        const nextSessions = [updated, ...remaining];
        nextSessions.sort((a, b) => {
          if (a.pinned && !b.pinned) return -1;
          if (!a.pinned && b.pinned) return 1;
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        });

        try {
          localStorage.setItem(sessionsStorageKey, JSON.stringify(nextSessions));
        } catch (e) {
          console.warn(e);
        }

        if (currentUser?.uid) {
          saveSeminarDialogueToCloud(currentUser.uid, updated.id, updated).catch((err) =>
            console.warn('Cloud session save warning:', err)
          );
        }

        return nextSessions;
      });
    } catch (err) {
      console.error(err);
      const errorMsg = 
        language === 'az' ? 'Kafedra ilə əlaqədə qısa texniki fasilə yarandı. Zəhmət olmasa sualınızı bir daha təkrarlayın.' :
        language === 'tr' ? 'Kürsü ile bağlantıda kısa bir teknik aksama oldu. Lütfen sorunuzu tekrar iletin.' :
        language === 'ru' ? 'Произошла кратковременная задержка связи с кафедрой. Пожалуйста, повторите ваш вопрос.' :
        'A brief technical pause occurred with the faculty network. Please repeat your query.';

      const errMessage: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: errorMsg,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        personaId: selectedPersonaId,
      };

      const finalMessages = [...newMessages, errMessage];
      setMessages(finalMessages);
    } finally {
      setLoading(false);
    }
  };

  const handleSpeakMessage = async (msgId: string, text: string) => {
    if (speakingMessageId === msgId) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setSpeakingMessageId(null);
      return;
    }

    setSpeakingMessageId(msgId);
    const cleanText = text.replace(/[*_#`>]/g, '').slice(0, 800);

    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.rate = 0.95;
        // Language voice selector matching the active app language
        utterance.lang = language === 'az' ? 'az-AZ' : language === 'tr' ? 'tr-TR' : language === 'ru' ? 'ru-RU' : 'en-US';
        utterance.onend = () => setSpeakingMessageId(null);
        utterance.onerror = () => setSpeakingMessageId(null);
        window.speechSynthesis.speak(utterance);
      }
    } catch {
      setSpeakingMessageId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col transition-colors">
      {/* Top Faculty Seminar Bar */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 sm:px-6 lg:px-8 py-4 transition-colors">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] flex items-center justify-center text-[var(--text-primary)] font-serif font-bold text-lg shadow-sm">
              {currentPersona.name.split(' ')[1]?.[0] || 'P'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif-academic text-lg font-bold text-[var(--text-primary)]">
                  {currentPersona.name}
                </h2>
                <span className="text-xs font-mono text-[var(--text-muted)] border-l border-[var(--border-subtle)] pl-2">
                  {currentPersona.specialty}
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] font-serif italic">
                {currentPersona.pedagogy}
              </p>
            </div>
          </div>

          {/* Active Treatise Context */}
          <div className="flex items-center gap-2 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] px-3 py-1.5 rounded-lg text-xs">
            <BookOpen className="w-3.5 h-3.5 text-[var(--text-secondary)] shrink-0" />
            <span className="text-[var(--text-secondary)] truncate max-w-xs">
              {t.contextPrefix} <strong className="text-[var(--text-primary)] font-semibold">{document.title}</strong>
            </span>
            <button
              onClick={onNavigateToReader}
              className="text-[var(--text-primary)] hover:underline font-semibold text-xs ml-1 shrink-0"
            >
              {t.openTextBtn}
            </button>
          </div>
        </div>

        {/* Persona Switcher Tabs & History Actions */}
        <div className="max-w-6xl mx-auto mt-4 pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
            <span className="text-xs text-[var(--text-muted)] font-medium shrink-0 mr-1">
              {t.facultyLabel}
            </span>
            {TEACHER_PERSONAS.map((persona) => {
              const isSelected = persona.id === selectedPersonaId;
              return (
                <button
                  key={persona.id}
                  onClick={() => {
                    setSelectedPersonaId(persona.id);
                    // Find existing session for this persona or switch to it
                    const existingForPersona = sessions.find((s) => s.personaId === persona.id && s.docId === document.id);
                    if (existingForPersona) {
                      setActiveSessionId(existingForPersona.id);
                      setMessages(existingForPersona.messages || []);
                    }
                  }}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-semibold shadow-sm'
                      : 'bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-canvas)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                  }`}
                >
                  <span>{persona.name}</span>
                </button>
              );
            })}
          </div>

          {/* History & Reset Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setIsHistoryDrawerOpen(!isHistoryDrawerOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all shadow-xs"
              title={t.historyTitle}
            >
              <History className="w-3.5 h-3.5 text-amber-500" />
              <span>{t.historyBtn}</span>
              <span className="px-1.5 py-0.2 rounded-full bg-[var(--bg-surface)] text-[10px] font-mono font-bold" title={`${sessions.length} aktiv söhbət`}>
                {sessions.length}
              </span>
            </button>

            {messages.length > 1 && (
              <button
                onClick={handleClearHistory}
                className="p-1.5 rounded-lg text-xs text-[var(--text-muted)] hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                title={t.clearHistoryBtn}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Active Snippet Notification */}
      {activeSnippet && (
        <div className="bg-amber-500/10 border-b border-amber-500/30 px-4 py-2 text-[var(--text-primary)]">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2 truncate">
              <Quote className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <strong className="text-amber-500 shrink-0">{t.passageTitle}</strong>
              <span className="italic truncate font-serif text-[var(--text-primary)]">"{activeSnippet}"</span>
            </div>
            <button
              onClick={() => {
                setActiveSnippet('');
                onClearSnippet?.();
              }}
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)] p-1 rounded"
              title="Haşiyəni təmizlə"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Chat Messages Log */}
      <div className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 overflow-y-auto space-y-6">
        {messages.map((message) => {
          const isUser = message.role === 'user';

          return (
            <div
              key={message.id}
              className={`flex gap-3.5 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--text-primary)] font-serif font-bold text-xs shrink-0 shadow-sm mt-1">
                  {currentPersona.name.split(' ')[1]?.[0] || 'P'}
                </div>
              )}

              <div
                className={`max-w-2xl rounded-xl p-5 ${
                  isUser
                    ? 'bg-[var(--text-primary)] text-[var(--accent-contrast)] font-medium shadow-sm'
                    : 'bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-2 text-[11px] opacity-70">
                  <span className="font-semibold font-serif">
                    {isUser ? t.youLabel : currentPersona.name}
                  </span>
                  <span className="font-mono">{message.timestamp}</span>
                </div>

                {message.snippetContext && isUser && (
                  <div className="p-2.5 rounded-lg bg-black/15 text-xs italic mb-3 font-serif">
                    Mövzu: "{message.snippetContext}"
                  </div>
                )}

                <div className="text-sm font-serif leading-relaxed whitespace-pre-line space-y-3">
                  {message.content.split('\n\n').map((paragraph, pIdx) => {
                    if (paragraph.startsWith('>')) {
                      return (
                        <blockquote key={pIdx} className="pl-3 border-l-2 border-[var(--text-muted)] italic text-[var(--text-secondary)]">
                          {paragraph.replace(/^>\s*/, '')}
                        </blockquote>
                      );
                    }
                    return <p key={pIdx}>{paragraph}</p>;
                  })}
                </div>

                {!isUser && (
                  <div className="mt-3 pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-end">
                    <button
                      onClick={() => handleSpeakMessage(message.id, message.content)}
                      className="flex items-center gap-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      {speakingMessageId === message.id ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5 text-rose-500" />
                          <span className="text-rose-500">{t.stopVoice}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{t.listenBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-full bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] text-xs shrink-0 mt-1 font-serif font-bold">
                  U
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex gap-3.5 justify-start">
            <div className="w-8 h-8 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--text-primary)] font-serif font-bold text-xs shrink-0 shadow-sm animate-pulse">
              {currentPersona.name.split(' ')[1]?.[0] || 'P'}
            </div>
            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-4 flex items-center gap-3 shadow-sm">
              <div className="w-4 h-4 rounded-full border-2 border-[var(--text-primary)] border-t-transparent animate-spin" />
              <span className="text-xs text-[var(--text-secondary)] font-serif italic">
                {currentPersona.name} {t.thinking}
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Inquiries & Input */}
      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors">
        <div className="max-w-4xl mx-auto space-y-2.5">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
            <span className="text-[11px] font-semibold text-[var(--text-muted)] shrink-0">
              {t.suggestedTitle}
            </span>
            {currentPersona.suggestedPrompts.map((promptText, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(promptText)}
                className="whitespace-nowrap px-2.5 py-1 rounded text-xs bg-[var(--bg-surface-muted)] hover:bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors"
              >
                {promptText}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t.inputPlaceholder}
              className="flex-1 px-4 py-2.5 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)]"
            />
            <button
              type="submit"
              disabled={loading || !inputValue.trim()}
              className="px-4 py-2.5 rounded-lg bg-[var(--text-primary)] hover:opacity-90 disabled:opacity-40 text-[var(--accent-contrast)] font-medium text-xs flex items-center gap-1.5 transition-all shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.sendBtn}</span>
            </button>
          </form>
        </div>
      </div>

      {/* Slide-out Gemini-style Dialogue History Drawer */}
      {isHistoryDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in">
          <div className="w-full max-w-md h-full bg-[var(--bg-surface)] border-l border-[var(--border-subtle)] shadow-2xl flex flex-col animate-slide-left">
            {/* Drawer Header with Title and User Account */}
            <div className="p-4 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif-academic font-bold text-sm text-[var(--text-primary)]">
                      {language === 'az' ? 'Seminar Çatları' : language === 'tr' ? 'Seminer Sohbetleri' : language === 'ru' ? 'Чаты семинара' : 'Seminar Chats'}
                    </h3>
                    {currentUser?.email ? (
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono font-medium border border-emerald-500/20 truncate max-w-[120px]" title={currentUser.email}>
                        ☁️ {currentUser.displayName || currentUser.email.split('@')[0]}
                      </span>
                    ) : (
                      <button
                        onClick={() => {
                          setIsHistoryDrawerOpen(false);
                          onOpenAuth?.();
                        }}
                        className="px-1.5 py-0.5 rounded text-[10px] bg-amber-500/15 text-amber-700 dark:text-amber-300 font-medium hover:underline flex items-center gap-1 border border-amber-500/30"
                      >
                        <User className="w-2.5 h-2.5" />
                        {language === 'az' ? 'Giriş et (Buludda saxla)' : 'Daxil ol'}
                      </button>
                    )}
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)] mt-0.5 font-mono">
                    {sessions.length} {language === 'az' ? 'söhbət mövcuddur' : 'conversations'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsHistoryDrawerOpen(false)}
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Actions: + New Chat & Search Input (Gemini style) */}
            <div className="p-3.5 border-b border-[var(--border-subtle)] space-y-2.5 bg-[var(--bg-surface)]">
              <button
                onClick={handleCreateNewChat}
                className="w-full py-2.5 px-3.5 rounded-xl bg-[var(--text-primary)] text-[var(--accent-contrast)] hover:opacity-90 font-medium text-xs flex items-center justify-center gap-2 transition-all shadow-sm group"
              >
                <Plus className="w-4 h-4 transition-transform group-hover:rotate-90" />
                <span>{language === 'az' ? 'Yeni Söhbət Başlat' : language === 'tr' ? 'Yeni Sohbet Başlat' : language === 'ru' ? 'Новый чат' : 'New Chat'}</span>
              </button>

              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={language === 'az' ? 'Çatları axtarın...' : language === 'tr' ? 'Sohbetlerde ara...' : language === 'ru' ? 'Поиск в чатах...' : 'Search chats...'}
                  className="w-full pl-8 pr-3 py-1.5 bg-[var(--bg-surface-muted)] border border-[var(--border-subtle)] rounded-lg text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)]"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Chat Sessions List (Gemini style) */}
            <div className="flex-1 overflow-y-auto p-3 space-y-4">
              {(() => {
                const filteredSessions = sessions.filter((s) => {
                  if (!searchQuery.trim()) return true;
                  const q = searchQuery.toLowerCase();
                  return (
                    s.title.toLowerCase().includes(q) ||
                    (s.docTitle && s.docTitle.toLowerCase().includes(q)) ||
                    s.messages.some((m) => m.content.toLowerCase().includes(q))
                  );
                });

                if (filteredSessions.length === 0) {
                  return (
                    <div className="text-center py-12 text-[var(--text-muted)] text-xs">
                      <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-30" />
                      <p>{searchQuery ? 'Axtarışa uyğun söhbət tapılmadı' : t.historyEmpty}</p>
                    </div>
                  );
                }

                const pinnedList = filteredSessions.filter((s) => s.pinned);
                const recentList = filteredSessions.filter((s) => !s.pinned);

                const renderSessionItem = (s: SeminarSession) => {
                  const isActive = s.id === activeSessionId;
                  const isMenuOpen = activeMenuSessionId === s.id;
                  const isEditing = editingSessionId === s.id;

                  return (
                    <div
                      key={s.id}
                      onClick={() => !isEditing && handleSwitchSession(s)}
                      className={`group relative flex items-center justify-between p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                        isActive
                          ? 'bg-[var(--bg-surface-muted)] border-[var(--text-primary)]/40 shadow-xs ring-1 ring-[var(--text-primary)]/20'
                          : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-muted)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 flex-1 pr-2">
                        {s.pinned ? (
                          <Pin className="w-3.5 h-3.5 text-amber-500 shrink-0 fill-amber-500/20" />
                        ) : (
                          <MessageSquare className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0 group-hover:text-[var(--text-primary)]" />
                        )}

                        {isEditing ? (
                          <div
                            className="flex items-center gap-1.5 flex-1"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <input
                              type="text"
                              value={editingTitle}
                              onChange={(e) => setEditingTitle(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveRename(s.id);
                                if (e.key === 'Escape') setEditingSessionId(null);
                              }}
                              autoFocus
                              className="w-full px-2 py-0.5 text-xs bg-[var(--bg-canvas)] border border-[var(--border-subtle)] rounded text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--text-primary)]"
                            />
                            <button
                              onClick={() => handleSaveRename(s.id)}
                              className="p-1 text-emerald-600 hover:bg-emerald-500/10 rounded"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => setEditingSessionId(null)}
                              className="p-1 text-[var(--text-muted)] hover:bg-[var(--bg-surface)] rounded"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="min-w-0 flex-1">
                            <h4 className={`truncate font-medium ${isActive ? 'text-[var(--text-primary)] font-semibold' : 'text-[var(--text-primary)]'}`}>
                              {s.title}
                            </h4>
                            <div className="flex items-center gap-2 text-[10px] text-[var(--text-muted)] font-mono mt-0.5 truncate">
                              <span>{new Date(s.updatedAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
                              <span>·</span>
                              <span className="truncate max-w-[120px]">{s.docTitle || document.title}</span>
                              <span>·</span>
                              <span>{s.messages.length} m</span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* 3-dots Context Menu Button (Gemini style) */}
                      {!isEditing && (
                        <div className="relative shrink-0" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveMenuSessionId(isMenuOpen ? null : s.id);
                            }}
                            className={`p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] transition-colors ${
                              isMenuOpen ? 'bg-[var(--bg-canvas)] text-[var(--text-primary)]' : 'opacity-70 group-hover:opacity-100'
                            }`}
                            title="Ətraflı seçimlər"
                          >
                            <MoreVertical className="w-3.5 h-3.5" />
                          </button>

                          {/* Dropdown Menu matching Gemini options */}
                          {isMenuOpen && (
                            <div
                              className="absolute right-0 top-full mt-1 w-44 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xl py-1 z-30 animate-fade-in"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {/* 1. Share Chat */}
                              <button
                                onClick={(e) => handleShareSession(s, e)}
                                className="w-full px-3 py-2 text-left text-xs text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] flex items-center gap-2.5 transition-colors"
                              >
                                <Share2 className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
                                <span>{language === 'az' ? 'Söhbəti paylaşın' : 'Share'}</span>
                              </button>

                              {/* 2. Pin / Unpin */}
                              <button
                                onClick={(e) => handleTogglePinSession(s.id, e)}
                                className="w-full px-3 py-2 text-left text-xs text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] flex items-center gap-2.5 transition-colors"
                              >
                                {s.pinned ? (
                                  <>
                                    <PinOff className="w-3.5 h-3.5 text-amber-500" />
                                    <span>{language === 'az' ? 'Ayırın' : 'Unpin'}</span>
                                  </>
                                ) : (
                                  <>
                                    <Pin className="w-3.5 h-3.5 text-amber-500" />
                                    <span>{language === 'az' ? 'Sancaqla' : 'Pin'}</span>
                                  </>
                                )}
                              </button>

                              {/* 3. Rename */}
                              <button
                                onClick={(e) => handleStartRename(s, e)}
                                className="w-full px-3 py-2 text-left text-xs text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] flex items-center gap-2.5 transition-colors"
                              >
                                <Edit2 className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
                                <span>{language === 'az' ? 'Adını dəyişin' : 'Rename'}</span>
                              </button>

                              <div className="my-1 border-t border-[var(--border-subtle)]" />

                              {/* 4. Delete */}
                              <button
                                onClick={(e) => handleDeleteSession(s.id, e)}
                                className="w-full px-3 py-2 text-left text-xs text-rose-500 hover:bg-rose-500/10 flex items-center gap-2.5 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>{language === 'az' ? 'Silin' : 'Delete'}</span>
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                };

                return (
                  <>
                    {/* Pinned Section (Gemini style) */}
                    {pinnedList.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 px-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400 font-mono">
                          <Pin className="w-3 h-3 fill-current" />
                          <span>{language === 'az' ? 'Sancaqlandı' : 'Pinned'}</span>
                        </div>
                        <div className="space-y-1.5">
                          {pinnedList.map(renderSessionItem)}
                        </div>
                      </div>
                    )}

                    {/* Recent Section (Gemini "Sonuncular" style) */}
                    {recentList.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 px-1 text-[11px] font-semibold text-[var(--text-muted)] font-mono">
                          <History className="w-3 h-3" />
                          <span>{language === 'az' ? 'Sonuncular' : language === 'tr' ? 'Son Sohbetler' : language === 'ru' ? 'Недавние' : 'Recent'}</span>
                        </div>
                        <div className="space-y-1.5">
                          {recentList.map(renderSessionItem)}
                        </div>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>

            {/* Drawer Footer with Status */}
            <div className="p-3.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] flex items-center justify-between text-xs">
              <span className="text-[11px] text-[var(--text-muted)] truncate max-w-[240px]">
                {document.title}
              </span>
              <button
                onClick={() => setIsHistoryDrawerOpen(false)}
                className="px-3 py-1.5 rounded-lg bg-[var(--text-primary)] text-[var(--accent-contrast)] font-medium text-xs shadow-xs hover:opacity-90 transition-opacity"
              >
                {language === 'az' ? 'Bağla' : language === 'tr' ? 'Kapat' : language === 'ru' ? 'Закрыть' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
