import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LibraryCatalogView } from './components/LibraryCatalogView';
import { ReadingRoom } from './components/ReadingRoom';
import { InstantSummaryView } from './components/InstantSummaryView';
import { AiTeacherRoom } from './components/AiTeacherRoom';
import { MasteryRoom } from './components/MasteryRoom';
import { ExploreTopicModal } from './components/ExploreTopicModal';
import { ImportCustomModal } from './components/ImportCustomModal';
import { TeacherPermissionModal } from './components/TeacherPermissionModal';
import { AuthModal } from './components/AuthModal';
import { UserProfileModal } from './components/UserProfileModal';
import { SettingsModal } from './components/SettingsModal';
import { SubscriptionModal } from './components/SubscriptionModal';
import { UniversityLeagueModal } from './components/UniversityLeagueModal';
import { SynthesisSplitPane } from './components/SynthesisSplitPane';
import { AcademicDocument, AcademicDifficulty, ThemeId, QuizConfig, SynthesisCard } from './types/academic';
import { INITIAL_LIBRARY_DOCUMENTS } from './data/libraryCatalog';
import { auth, getLocalStoredUser, setLocalStoredUser, updateUserUniversity, StudentProfile } from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { logDocumentTime } from './lib/learningTracker';

export default function App() {
  // Multilingual state
  const [language, setLanguage] = useState<'az' | 'en' | 'tr' | 'ru'>(() => {
    try {
      const saved = localStorage.getItem('alexandria_language') as 'az' | 'en' | 'tr' | 'ru';
      if (saved && ['az', 'en', 'tr', 'ru'].includes(saved)) return saved;
    } catch (e) {
      console.error(e);
    }
    return 'az';
  });

  useEffect(() => {
    try {
      localStorage.setItem('alexandria_language', language);
    } catch (e) {
      console.error(e);
    }
  }, [language]);

  // Eye-friendly theme state
  const [currentTheme, setCurrentTheme] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem('alexandria_theme') as ThemeId;
      if (saved) return saved;
    } catch (e) {
      console.error(e);
    }
    return 'parchment';
  });

  // Reading font size preference
  const [fontSize, setFontSize] = useState<'normal' | 'comfortable' | 'large'>('normal');

  // Student Account state
  const [currentUser, setCurrentUser] = useState<StudentProfile | null>(() => {
    return getLocalStoredUser();
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSubscriptionOpen, setIsSubscriptionOpen] = useState(false);
  const [isLeagueOpen, setIsLeagueOpen] = useState(false);

  // Load documents from localStorage or initial dataset
  const [documents, setDocuments] = useState<AcademicDocument[]>(() => {
    try {
      const savedVersion = localStorage.getItem('alexandria_curriculum_version');
      if (savedVersion === '2026_universal_master_v4') {
        const saved = localStorage.getItem('alexandria_library_docs');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      }
      localStorage.setItem('alexandria_curriculum_version', '2026_universal_master_v4');
      localStorage.setItem('alexandria_library_docs', JSON.stringify(INITIAL_LIBRARY_DOCUMENTS));
    } catch (e) {
      console.error(e);
    }
    return INITIAL_LIBRARY_DOCUMENTS;
  });

  // Current active treatise / university lesson
  const [currentDocumentId, setCurrentDocumentId] = useState<string>(() => {
    try {
      const savedDocId = localStorage.getItem('alexandria_current_doc_id');
      if (savedDocId && documents.some((d) => d.id === savedDocId)) {
        return savedDocId;
      }
    } catch (e) {
      console.error(e);
    }
    return documents[0]?.id || 'math-functions-limits';
  });

  const currentDocument = documents.find((d) => d.id === currentDocumentId) || documents[0];

  // Active view tab
  const [activeTab, setActiveTab] = useState<'catalog' | 'reader' | 'summary' | 'tutor' | 'mastery'>(() => {
    try {
      const savedTab = localStorage.getItem('alexandria_active_tab') as 'catalog' | 'reader' | 'summary' | 'tutor' | 'mastery';
      if (savedTab && ['catalog', 'reader', 'summary', 'tutor', 'mastery'].includes(savedTab)) {
        return savedTab;
      }
    } catch (e) {
      console.error(e);
    }
    return 'catalog';
  });

  // Academic level
  const [academicLevel, setAcademicLevel] = useState<AcademicDifficulty>('Undergraduate');

  // Highlighted passage passed to AI tutor
  const [tutorSnippet, setTutorSnippet] = useState<string>('');

  // Configured Quiz parameters passed from ReadingRoom to MasteryRoom
  const [quizConfig, setQuizConfig] = useState<QuizConfig | null>(null);

  // Modals
  const [isExploreOpen, setIsExploreOpen] = useState<boolean>(false);
  const [isImportOpen, setIsImportOpen] = useState<boolean>(false);
  const [isTeacherPermissionOpen, setIsTeacherPermissionOpen] = useState<boolean>(false);

  // Synthesis Workspace (Split-View & Curated Cards)
  const [isSynthesisSplitOpen, setIsSynthesisSplitOpen] = useState<boolean>(false);
  const [synthesisCards, setSynthesisCards] = useState<SynthesisCard[]>(() => {
    try {
      const saved = localStorage.getItem('alexandria_synthesis_cards');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('alexandria_synthesis_cards', JSON.stringify(synthesisCards));
    } catch (e) {
      console.error(e);
    }
  }, [synthesisCards]);

  // Sync activeTab to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem('alexandria_active_tab', activeTab);
    } catch (e) {
      console.error(e);
    }
  }, [activeTab]);

  // Sync currentDocumentId to localStorage on change
  useEffect(() => {
    try {
      if (currentDocumentId) {
        localStorage.setItem('alexandria_current_doc_id', currentDocumentId);
      }
    } catch (e) {
      console.error(e);
    }
  }, [currentDocumentId]);

  // Apply theme to document root
  useEffect(() => {
    try {
      localStorage.setItem('alexandria_theme', currentTheme);
      document.documentElement.setAttribute('data-theme', currentTheme);
      if (currentUser && currentUser.themePreference !== currentTheme) {
        const updated = { ...currentUser, themePreference: currentTheme };
        setCurrentUser(updated);
        setLocalStoredUser(updated);
      }
    } catch (e) {
      console.error(e);
    }
  }, [currentTheme]);

  // Sync docs to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('alexandria_library_docs', JSON.stringify(documents));
    } catch (e) {
      console.error(e);
    }
  }, [documents]);

  // Active study and reading time tracker on current document
  useEffect(() => {
    // Only track time when reading or actively working on a document
    if (!currentDocument || activeTab === 'catalog') return;

    let accumulatedSeconds = 0;
    const interval = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        accumulatedSeconds += 1;
        // Flush every 5 seconds to storage
        if (accumulatedSeconds >= 5) {
          logDocumentTime(
            currentDocument.id,
            currentDocument.title,
            currentDocument.subject,
            accumulatedSeconds
          );
          accumulatedSeconds = 0;
        }
      }
    }, 1000);

    return () => {
      clearInterval(interval);
      if (accumulatedSeconds > 0) {
        logDocumentTime(
          currentDocument.id,
          currentDocument.title,
          currentDocument.subject,
          accumulatedSeconds
        );
      }
    };
  }, [currentDocument?.id, currentDocument?.title, currentDocument?.subject, activeTab]);

  // Firebase auth state observer
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setCurrentUser((prev) => {
          const profile: StudentProfile = prev || {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName || 'Tələbə Tədqiqatçı',
            photoURL: firebaseUser.photoURL,
            studentId: 'BEU-2026-9412',
            faculty: 'Dəqiq və Təbiət Elmləri',
            studyLevel: 'Bakalavr',
            bookmarks: ['quantum-superposition'],
            recentHistory: ['quantum-superposition'],
            joinedAt: new Date().toLocaleDateString(),
            subscriptionTier: 'free',
            themePreference: 'parchment',
          };
          setLocalStoredUser(profile);
          return profile;
        });
      }
    });
    return () => unsub();
  }, []);

  // Quick Day/Night Toggle
  const handleToggleDarkMode = () => {
    setCurrentTheme((prev) => (prev === 'dark' ? 'parchment' : 'dark'));
  };

  // Bookmark toggle
  const handleToggleBookmark = (docId: string) => {
    if (!currentUser) {
      setIsAuthOpen(true);
      return;
    }
    const exists = currentUser.bookmarks.includes(docId);
    const newBookmarks = exists
      ? currentUser.bookmarks.filter((id) => id !== docId)
      : [...currentUser.bookmarks, docId];

    const updatedUser: StudentProfile = {
      ...currentUser,
      bookmarks: newBookmarks,
    };
    setCurrentUser(updatedUser);
    setLocalStoredUser(updatedUser);
  };

  // Document selection handler
  const handleSelectDocument = (
    doc: AcademicDocument,
    destinationTab: 'reader' | 'summary' | 'tutor' | 'mastery' = 'reader'
  ) => {
    setCurrentDocumentId(doc.id);
    setActiveTab(destinationTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Passage inquiry handler from Reader
  const handleNavigateToTutorWithSnippet = (snippet: string) => {
    setTutorSnippet(snippet);
    setActiveTab('tutor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add synthesized topic document
  const handleTopicSynthesized = (newDoc: AcademicDocument) => {
    setDocuments((prev) => [newDoc, ...prev]);
    setCurrentDocumentId(newDoc.id);
    setActiveTab('reader');
  };

  // Add custom imported document
  const handleDocumentImported = (newDoc: AcademicDocument) => {
    setDocuments((prev) => [newDoc, ...prev]);
    setCurrentDocumentId(newDoc.id);
    setActiveTab('summary');
  };

  // Update treatise quiz with newly generated AI questions
  const handleUpdateDocumentQuiz = (docId: string, newQuestions: QuizQuestion[]) => {
    setDocuments((prev) =>
      prev.map((d) => (d.id === docId ? { ...d, preloadedQuiz: newQuestions } : d))
    );
  };

  // Synthesis Handlers: Smart Highlight -> Split View Card
  const handleSendToSynthesis = (snippet: string) => {
    if (!snippet.trim() || !currentDocument) return;
    const newCard: SynthesisCard = {
      id: 'card-' + Date.now(),
      sourceDocId: currentDocument.id,
      sourceDocTitle: currentDocument.title,
      sourceDocAuthor: currentDocument.author,
      sourceDocSubject: currentDocument.subject,
      snippet: snippet.trim(),
      createdAt: Date.now(),
    };
    setSynthesisCards((prev) => [newCard, ...prev]);
    setIsSynthesisSplitOpen(true);
  };

  const handleRemoveSynthesisCard = (id: string) => {
    setSynthesisCards((prev) => prev.filter((c) => c.id !== id));
  };

  const handleUpdateSynthesisCommentary = (id: string, commentary: string) => {
    setSynthesisCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, commentary } : c))
    );
  };

  // Open Import with Teacher Permission Guard
  const handleOpenImport = () => {
    if (currentUser?.role === 'teacher') {
      setIsImportOpen(true);
    } else {
      setIsTeacherPermissionOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col transition-colors selection:bg-[var(--accent-primary)] selection:text-[var(--accent-contrast)]">
      {/* Top Universal Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        academicLevel={academicLevel}
        setAcademicLevel={setAcademicLevel}
        onOpenExplore={() => setIsExploreOpen(true)}
        onOpenImport={handleOpenImport}
        currentDocumentTitle={currentDocument?.localizedContent?.[language]?.title || currentDocument?.title}
        language={language}
        setLanguage={setLanguage}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenLeague={() => setIsLeagueOpen(true)}
        currentTheme={currentTheme}
        onToggleDarkMode={handleToggleDarkMode}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenSubscription={() => setIsSubscriptionOpen(true)}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {activeTab === 'catalog' && (
          <LibraryCatalogView
            documents={documents}
            onSelectDocument={handleSelectDocument}
            currentDocumentId={currentDocumentId}
            onOpenExplore={() => setIsExploreOpen(true)}
            onOpenImport={handleOpenImport}
            language={language}
            currentUser={currentUser}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {activeTab === 'reader' && currentDocument && (
          <ReadingRoom
            document={currentDocument}
            onNavigateToSummary={() => setActiveTab('summary')}
            onNavigateToTutorWithSnippet={handleNavigateToTutorWithSnippet}
            onNavigateToMastery={(config) => {
              if (config) {
                setQuizConfig({
                  ...config,
                  timestamp: Date.now(),
                });
              }
              setActiveTab('mastery');
            }}
            onBackToCatalog={() => setActiveTab('catalog')}
            language={language}
            onSetLanguage={setLanguage}
            currentUser={currentUser}
            onToggleBookmark={handleToggleBookmark}
            onSendToSynthesis={handleSendToSynthesis}
            isSynthesisOpen={isSynthesisSplitOpen}
            onToggleSynthesis={() => setIsSynthesisSplitOpen(!isSynthesisSplitOpen)}
            synthesisCardsCount={synthesisCards.length}
          />
        )}

        {activeTab === 'summary' && currentDocument && (
          <InstantSummaryView
            document={currentDocument}
            academicLevel={academicLevel}
            onNavigateToTutor={(prompt) => {
              if (prompt) setTutorSnippet(prompt);
              setActiveTab('tutor');
            }}
            onNavigateToReader={() => setActiveTab('reader')}
            onNavigateToMastery={() => setActiveTab('mastery')}
            language={language}
            synthesisCards={synthesisCards}
            onRemoveSynthesisCard={handleRemoveSynthesisCard}
            onOpenSourceDocument={(docId) => {
              const doc = documents.find((d) => d.id === docId);
              if (doc) {
                setCurrentDocumentId(doc.id);
                setActiveTab('reader');
              }
            }}
          />
        )}

        {activeTab === 'tutor' && currentDocument && (
          <AiTeacherRoom
            document={currentDocument}
            academicLevel={academicLevel}
            initialSnippet={tutorSnippet}
            onClearSnippet={() => setTutorSnippet('')}
            onNavigateToReader={() => setActiveTab('reader')}
            language={language}
            currentUser={currentUser}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        )}

        {activeTab === 'mastery' && currentDocument && (
          <MasteryRoom
            document={currentDocument}
            allDocuments={documents}
            onSelectDocument={handleSelectDocument}
            onNavigateToReader={() => setActiveTab('reader')}
            onNavigateToTutor={(prompt) => {
              if (prompt) setTutorSnippet(prompt);
              setActiveTab('tutor');
            }}
            onUpdateDocumentQuiz={handleUpdateDocumentQuiz}
            initialQuizConfig={quizConfig}
            language={language}
          />
        )}
      </main>

      {/* Institutional Academic Footer */}
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-10 px-4 sm:px-6 lg:px-8 text-xs text-[var(--text-muted)] transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-[var(--border-subtle)] p-0.5 overflow-hidden bg-[var(--bg-surface)]">
              <img src="/library_insignia.jpg" alt="Alexandria Emblem" className="w-full h-full object-cover rounded-full" />
            </div>
            <div>
              <span className="font-seal text-[var(--text-primary)] font-bold tracking-wider">ALEXANDRIA</span>
              <span className="mx-2 text-[var(--text-muted)]">·</span>
              <span>
                {language === 'en'
                  ? 'Digital Scholarly Library & Faculty Seminar'
                  : language === 'tr'
                  ? 'Dijital Bilimsel Kütüphane ve Kürsü Semineri'
                  : language === 'ru'
                  ? 'Цифровая научная библиотека и семинар кафедры'
                  : 'Rəqəmsal Elmi Kitabxana və Kafedra Seminariyası'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-[var(--text-muted)]">
            <span>
              {language === 'en'
                ? 'University Archive Fund'
                : language === 'tr'
                ? 'Üniversite Arşiv Fonu'
                : language === 'ru'
                ? 'Университетский архивный фонд'
                : 'Universitet Arxiv Fondu'}
            </span>
            <span>·</span>
            <span>ISSN 2940-184X</span>
            <span>·</span>
            <span>© 2026 Alexandria Press</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={(profile) => {
          setCurrentUser(profile);
          setLocalStoredUser(profile);
        }}
        language={language}
      />

      {currentUser && (
        <UserProfileModal
          isOpen={isProfileOpen}
          onClose={() => setIsProfileOpen(false)}
          user={currentUser}
          onSignOut={() => {
            setCurrentUser(null);
            setLocalStoredUser(null);
          }}
          onRoleChanged={(updated) => {
            setCurrentUser(updated);
            setLocalStoredUser(updated);
          }}
          onUniversityChanged={(updated) => {
            setCurrentUser(updated);
            setLocalStoredUser(updated);
          }}
          onOpenLeague={() => {
            setIsProfileOpen(false);
            setIsLeagueOpen(true);
          }}
          documents={documents}
          onSelectDocument={(doc) => {
            handleSelectDocument(doc, 'reader');
          }}
          language={language}
          onOpenSubscription={() => {
            setIsProfileOpen(false);
            setIsSubscriptionOpen(true);
          }}
        />
      )}

      <UniversityLeagueModal
        isOpen={isLeagueOpen}
        onClose={() => setIsLeagueOpen(false)}
        currentUser={currentUser}
        onNavigateTab={(tab) => {
          setActiveTab(tab);
          setIsLeagueOpen(false);
        }}
        language={language}
      />

      <TeacherPermissionModal
        isOpen={isTeacherPermissionOpen}
        onClose={() => setIsTeacherPermissionOpen(false)}
        currentUser={currentUser}
        onOpenAuth={() => {
          setIsTeacherPermissionOpen(false);
          setIsAuthOpen(true);
        }}
        onRoleChanged={(updated) => {
          setCurrentUser(updated);
          setLocalStoredUser(updated);
        }}
        onProceedToImport={() => {
          setIsTeacherPermissionOpen(false);
          setIsImportOpen(true);
        }}
        language={language}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        currentTheme={currentTheme}
        onSelectTheme={(theme) => setCurrentTheme(theme)}
        language={language}
        setLanguage={setLanguage}
        academicLevel={academicLevel}
        setAcademicLevel={setAcademicLevel}
        fontSize={fontSize}
        setFontSize={setFontSize}
        currentUser={currentUser}
        onUpdateUniversity={(uniId) => {
          const updated = updateUserUniversity(uniId);
          if (updated) {
            setCurrentUser(updated);
          }
        }}
        onOpenSubscription={() => {
          setIsSettingsOpen(false);
          setIsSubscriptionOpen(true);
        }}
      />

      <SubscriptionModal
        isOpen={isSubscriptionOpen}
        onClose={() => setIsSubscriptionOpen(false)}
        currentUser={currentUser}
        onSubscriptionUpdated={(updated) => {
          setCurrentUser(updated);
          setLocalStoredUser(updated);
        }}
        onOpenAuth={() => {
          setIsSubscriptionOpen(false);
          setIsAuthOpen(true);
        }}
        language={language}
      />

      <ExploreTopicModal
        isOpen={isExploreOpen}
        onClose={() => setIsExploreOpen(false)}
        onTopicSynthesized={handleTopicSynthesized}
        language={language}
      />

      <ImportCustomModal
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        onDocumentImported={handleDocumentImported}
        language={language}
        currentUser={currentUser}
      />

      {/* Synthesis Split-View Drawer (Active during reading or anytime) */}
      {currentDocument && (
        <SynthesisSplitPane
          isOpen={isSynthesisSplitOpen && activeTab === 'reader'}
          onClose={() => setIsSynthesisSplitOpen(false)}
          cards={synthesisCards}
          onRemoveCard={handleRemoveSynthesisCard}
          onUpdateCardCommentary={handleUpdateSynthesisCommentary}
          onNavigateToFullSynthesis={() => {
            setIsSynthesisSplitOpen(false);
            setActiveTab('summary');
          }}
          onOpenSourceDocument={(docId) => {
            const doc = documents.find((d) => d.id === docId);
            if (doc) {
              setCurrentDocumentId(doc.id);
            }
          }}
          currentDocument={currentDocument}
          language={language}
        />
      )}
    </div>
  );
}
