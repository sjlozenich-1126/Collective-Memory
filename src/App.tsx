import React, { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { AdminDashboardView } from './components/AdminDashboardView';
import { ArticleReaderView } from './components/ArticleReaderView';
import { CassettePlayerWidget } from './components/CassettePlayerWidget';
import { FirebaseErrorBoundary } from './components/FirebaseErrorBoundary';
import { FrameworkView } from './components/FrameworkView';
import { HomeView } from './components/HomeView';
import { MemoryBankView } from './components/MemoryBankView';
import { Navbar } from './components/Navbar';
import { SavedLibraryView } from './components/SavedLibraryView';
import { TimelineView } from './components/TimelineView';
import { useArchiveStore } from './hooks/useArchiveStore';
import { ActiveRoute } from './types/archive';

export default function App() {
  const store = useArchiveStore();
  const [route, setRoute] = useState<ActiveRoute>({ view: 'home' });
  const [tapeRequest, setTapeRequest] = useState<{ tapeId: string; nonce: number } | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route.view]);

  const navigate = (next: ActiveRoute) => {
    setRoute(next);
  };

  const openArticle = (articleId: string) => {
    setRoute({ view: 'article', articleId });
  };

  const openCollection = (collectionId?: string) => {
    setRoute({ view: 'memory-bank', collectionId });
  };

  const handlePlayTape = (tapeId: string) => {
    setTapeRequest({ tapeId, nonce: Date.now() });
  };

  const visibleArticles =
    store.prefs.offlineMode || !store.isBrowserOnline
      ? store.articles.filter((a) => store.offlineSavedIds.includes(a.id))
      : store.articles;

  const activeArticle =
    route.view === 'article'
      ? store.articles.find((a) => a.id === route.articleId) || store.articles[0]
      : null;

  return (
    <FirebaseErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#0d0d0c] text-[#ece6da]">
      <Navbar
        route={route}
        onNavigate={navigate}
        savedCount={store.bookmarkedIds.length}
      />

      {/* Quiet Offline Reading Mode Banner (only shown when explicitly active or browser offline) */}
      {(store.prefs.offlineMode || !store.isBrowserOnline) && (
        <div className="bg-[#1b1814] border-b border-[#c59b57]/35 px-5 sm:px-8 py-2.5">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#c59b57]">
            <span className="inline-flex items-center gap-2">
              <WifiOff className="w-3.5 h-3.5 shrink-0" />
              {store.isBrowserOnline
                ? `Offline Reading Mode active · Showing ${store.offlineSavedIds.length} locally cached chapters`
                : `Connection offline · Reading from ${store.offlineSavedIds.length} locally cached chapters`}
            </span>
            {store.prefs.offlineMode && (
              <button
                type="button"
                onClick={() => store.updatePrefs({ offlineMode: false })}
                className="underline hover:text-[#ece6da] cursor-pointer"
              >
                Return to Full Archive
              </button>
            )}
          </div>
        </div>
      )}

      {/* Quiet cloud sync notice for non-admin routes (e.g., reader comment notice) */}
      {route.view !== 'admin' && store.cloudSyncNotice && (
        <div
          className={`border-b px-5 sm:px-8 py-2.5 ${
            store.cloudSyncNotice.type === 'error'
              ? 'bg-[#1b1413] border-[#c83e32]/35'
              : 'bg-[#151814] border-[#c59b57]/35'
          }`}
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
            <span
              className={
                store.cloudSyncNotice.type === 'error' ? 'text-[#e07a71]' : 'text-[#c59b57]'
              }
            >
              {store.cloudSyncNotice.text}
            </span>
            <button
              type="button"
              onClick={store.clearCloudSyncNotice}
              className="underline text-[#b5aea0] hover:text-[#ece6da] cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1">
        {route.view === 'home' && (
          <HomeView
            articles={visibleArticles.length > 0 ? visibleArticles : store.articles}
            heroSlideshow={store.heroSlideshow}
            memoryCollections={store.memoryCollections}
            tapes={store.tapes}
            bookmarkedIds={store.bookmarkedIds}
            offlineSavedIds={store.offlineSavedIds}
            onOpenArticle={openArticle}
            onNavigate={navigate}
            onPlayTape={handlePlayTape}
            onToggleBookmark={store.toggleBookmark}
            onToggleOffline={store.toggleOfflineSave}
          />
        )}

        {route.view === 'article' && activeArticle && (
          <ArticleReaderView
            article={activeArticle}
            allArticles={store.articles}
            comments={store.comments}
            isBookmarked={store.bookmarkedIds.includes(activeArticle.id)}
            isOfflineSaved={store.offlineSavedIds.includes(activeArticle.id)}
            prefs={store.prefs}
            onBack={() => navigate({ view: 'home' })}
            onOpenArticle={openArticle}
            onToggleBookmark={store.toggleBookmark}
            onToggleOffline={store.toggleOfflineSave}
            onUpdatePrefs={store.updatePrefs}
            onAddComment={store.addComment}
          />
        )}

        {route.view === 'timeline' && <TimelineView onOpenArticle={openArticle} />}

        {route.view === 'memory-bank' && (
          <MemoryBankView
            collections={store.memoryCollections}
            activeCollectionId={route.collectionId}
            onSelectCollection={openCollection}
            onOpenArticle={openArticle}
          />
        )}

        {route.view === 'framework' && <FrameworkView onOpenArticle={openArticle} />}

        {route.view === 'saved' && (
          <SavedLibraryView
            articles={store.articles}
            bookmarkedIds={store.bookmarkedIds}
            offlineSavedIds={store.offlineSavedIds}
            prefs={store.prefs}
            isBrowserOnline={store.isBrowserOnline}
            onOpenArticle={openArticle}
            onToggleBookmark={store.toggleBookmark}
            onToggleOffline={store.toggleOfflineSave}
            onSaveAllOffline={store.saveAllForOffline}
            onUpdatePrefs={store.updatePrefs}
          />
        )}

        {route.view === 'admin' && (
          <AdminDashboardView
            authReady={store.authReady}
            currentUser={store.currentUser}
            authError={store.authError}
            isAuthenticated={store.isAdminAuthenticated}
            cloudHasArticles={store.cloudHasArticles}
            isSyncingStarter={store.isSyncingStarter}
            cloudSyncNotice={store.cloudSyncNotice}
            onClearCloudSyncNotice={store.clearCloudSyncNotice}
            articles={store.articles}
            comments={store.comments}
            mediaAssets={store.mediaAssets}
            tapes={store.tapes}
            memoryCollections={store.memoryCollections}
            heroSlideshow={store.heroSlideshow}
            onLoginWithGoogle={store.loginAdminWithGoogle}
            onLogout={store.logoutAdmin}
            onUpsertArticle={store.upsertArticle}
            onDeleteArticle={store.deleteArticle}
            onOpenArticle={openArticle}
            onUpdateCommentStatus={store.updateCommentStatus}
            onDeleteComment={store.deleteComment}
            onAddMedia={store.addMediaAsset}
            onUpdateMedia={store.updateMediaAsset}
            onDeleteMedia={store.deleteMediaAsset}
            onAddTape={store.addTape}
            onDeleteTape={store.deleteTape}
            onUpsertCollection={store.upsertMemoryCollection}
            onDeleteCollection={store.deleteMemoryCollection}
            onOpenCollection={(id) => openCollection(id)}
            onUpdateHeroSlideshow={store.updateHeroSlideshow}
            onSyncStarterToCloud={store.syncStarterToCloud}
          />
        )}
      </div>

      {/* Quiet Editorial Footer (extra bottom padding clears docked cassette bar) */}
      <footer className="border-t border-[#ece6da]/12 bg-[#0b0b0a] pb-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pt-10 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg uppercase tracking-[0.08em] text-[#ece6da]">
              Demopocrisy · Collective Memory Archive
            </p>
            <p className="font-serif text-xs text-[#847d70] mt-1 max-w-md">
              A personal investigative documentary chronicling 2020–2026 events across Seattle and
              Washington State. Public events are documented alongside lived personal narrative.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-[#9c9588]">
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="hover:text-[#ece6da] transition-colors cursor-pointer"
            >
              Story
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'timeline' })}
              className="hover:text-[#ece6da] transition-colors cursor-pointer"
            >
              Dual-Track Timeline
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'memory-bank' })}
              className="hover:text-[#ece6da] transition-colors cursor-pointer"
            >
              Memory Bank
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'framework' })}
              className="hover:text-[#ece6da] transition-colors cursor-pointer"
            >
              Coherence Check
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'saved' })}
              className="hover:text-[#ece6da] transition-colors cursor-pointer"
            >
              Offline Library
            </button>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pb-6 pt-3 border-t border-[#ece6da]/6 flex items-center justify-between gap-4">
          <span className="font-mono text-[10px] tracking-wider text-[#5f594f]">
            2020–2026 Archive
          </span>
          <button
            type="button"
            onClick={() => navigate({ view: 'admin' })}
            className="font-mono text-[10px] tracking-wider text-[#666056] hover:text-[#c59b57] transition-colors cursor-pointer whitespace-nowrap"
          >
            {store.isAdminAuthenticated ? 'Editorial Desk (Open)' : 'Editorial Desk'}
          </button>
        </div>
      </footer>

      {/* Persistent Ambient Oral-History Cassette Player */}
      <CassettePlayerWidget
        tapes={store.tapes}
        articles={store.articles}
        onOpenArticle={openArticle}
        tapeRequest={tapeRequest}
      />
      </div>
    </FirebaseErrorBoundary>
  );
}
