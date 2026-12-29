import { useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { collection, doc, limit, onSnapshot, query, where } from 'firebase/firestore';
import { SEED_ARTICLES } from '../data/seedArticles';
import { SEED_BOARD_EDGES, SEED_BOARD_NODES } from '../data/seedBoard';
import { SEED_COMMENTS, SEED_MEDIA_ASSETS } from '../data/seedFramework';
import { SEED_HERO_SLIDESHOW, SEED_MEMORY_COLLECTIONS } from '../data/seedMemoryBank';
import { SEED_ORAL_HISTORY_TAPES } from '../data/seedTapes';
import {
  checkIsAuthorizedAdmin,
  createCommentRemote,
  deleteArticleRemote,
  deleteCommentRemote,
  deleteMediaAssetRemote,
  deleteMemoryCollectionRemote,
  deleteTapeRemote,
  saveArticleRemote,
  saveHeroSlideshowRemote,
  saveMediaAssetRemote,
  saveMemoryCollectionRemote,
  saveTapeRemote,
  seedStarterArchiveToFirestore,
  updateCommentStatusRemote,
} from '../lib/archiveFirestore';
import {
  OperationType,
  auth,
  db,
  formatReadableFirestoreError,
  googleProvider,
  handleFirestoreError,
  testConnection,
} from '../lib/firebase';
import {
  ArchiveArticle,
  BoardEdge,
  BoardNode,
  HeroSlideshowConfig,
  MediaAsset,
  MemoryBankCollection,
  OralHistoryTape,
  ReaderComment,
  ReadingPreferences,
} from '../types/archive';

const STORAGE_KEYS = {
  articles: 'demopocrisy_articles_v2',
  comments: 'demopocrisy_comments_v1',
  media: 'demopocrisy_media_v3',
  bookmarks: 'demopocrisy_bookmarks_v1',
  offlineCache: 'demopocrisy_offline_cache_v1',
  prefs: 'demopocrisy_prefs_v1',
  boardNodes: 'demopocrisy_board_nodes_v1',
  boardEdges: 'demopocrisy_board_edges_v1',
  tapes: 'demopocrisy_tapes_v1',
  heroSlideshow: 'demopocrisy_hero_slideshow_v1',
  memoryBank: 'demopocrisy_memory_bank_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export interface AuthUserSummary {
  uid: string;
  email: string | null;
  displayName: string | null;
}

export interface CloudSyncNotice {
  type: 'success' | 'error';
  text: string;
}

export function useArchiveStore() {
  const [articles, setArticles] = useState<ArchiveArticle[]>(() =>
    readStorage<ArchiveArticle[]>(STORAGE_KEYS.articles, SEED_ARTICLES)
  );
  const [comments, setComments] = useState<ReaderComment[]>(() =>
    readStorage<ReaderComment[]>(STORAGE_KEYS.comments, SEED_COMMENTS)
  );
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>(() =>
    readStorage<MediaAsset[]>(STORAGE_KEYS.media, SEED_MEDIA_ASSETS)
  );
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.bookmarks, [
      'prologue-2019-2020-backdrop',
      'arrest-6-ten-months-solitary',
    ])
  );
  const [offlineSavedIds, setOfflineSavedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.offlineCache, ['prologue-2019-2020-backdrop'])
  );
  const [prefs, setPrefs] = useState<ReadingPreferences>(() =>
    readStorage<ReadingPreferences>(STORAGE_KEYS.prefs, {
      fontSize: 'standard',
      paperSurface: 'dark',
      offlineMode: false,
    })
  );
  const [isBrowserOnline, setIsBrowserOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [boardNodes, setBoardNodes] = useState<BoardNode[]>(() =>
    readStorage<BoardNode[]>(STORAGE_KEYS.boardNodes, SEED_BOARD_NODES)
  );
  const [boardEdges, setBoardEdges] = useState<BoardEdge[]>(() =>
    readStorage<BoardEdge[]>(STORAGE_KEYS.boardEdges, SEED_BOARD_EDGES)
  );
  const [tapes, setTapes] = useState<OralHistoryTape[]>(() =>
    readStorage<OralHistoryTape[]>(STORAGE_KEYS.tapes, SEED_ORAL_HISTORY_TAPES)
  );
  const [heroSlideshow, setHeroSlideshow] = useState<HeroSlideshowConfig>(() =>
    readStorage<HeroSlideshowConfig>(STORAGE_KEYS.heroSlideshow, SEED_HERO_SLIDESHOW)
  );
  const [memoryCollections, setMemoryCollections] = useState<MemoryBankCollection[]>(() =>
    readStorage<MemoryBankCollection[]>(STORAGE_KEYS.memoryBank, SEED_MEMORY_COLLECTIONS)
  );

  // Firebase Auth & Cloud Sync state
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<AuthUserSummary | null>(null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [cloudHasArticles, setCloudHasArticles] = useState<boolean | null>(null);
  const [isSyncingStarter, setIsSyncingStarter] = useState(false);
  const [cloudSyncNotice, setCloudSyncNotice] = useState<CloudSyncNotice | null>(null);

  const cloudHasArticlesRef = useRef<boolean>(false);

  // Keep local offline cache mirrored for instant load & offline reading mode
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.articles, JSON.stringify(articles));
    } catch {
      // Ignore quota errors
    }
  }, [articles]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.comments, JSON.stringify(comments));
    } catch {
      // Ignore quota errors
    }
  }, [comments]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.media, JSON.stringify(mediaAssets));
    } catch {
      // Ignore quota errors
    }
  }, [mediaAssets]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarkedIds));
    } catch {
      // Ignore quota errors
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.offlineCache, JSON.stringify(offlineSavedIds));
    } catch {
      // Ignore quota errors
    }
  }, [offlineSavedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.prefs, JSON.stringify(prefs));
    } catch {
      // Ignore quota errors
    }
  }, [prefs]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.boardNodes, JSON.stringify(boardNodes));
    } catch {
      // Ignore quota errors
    }
  }, [boardNodes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.boardEdges, JSON.stringify(boardEdges));
    } catch {
      // Ignore quota errors
    }
  }, [boardEdges]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.tapes, JSON.stringify(tapes));
    } catch {
      // Ignore quota errors
    }
  }, [tapes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.heroSlideshow, JSON.stringify(heroSlideshow));
    } catch {
      // Ignore quota errors
    }
  }, [heroSlideshow]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.memoryBank, JSON.stringify(memoryCollections));
    } catch {
      // Ignore quota errors
    }
  }, [memoryCollections]);

  // Browser online/offline status
  useEffect(() => {
    const handleOnline = () => setIsBrowserOnline(true);
    const handleOffline = () => setIsBrowserOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Boot Firestore connectivity check
  useEffect(() => {
    testConnection();
  }, []);

  // Firebase Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setCurrentUser(null);
        setIsAdminAuthenticated(false);
        setAuthReady(true);
        return;
      }

      setCurrentUser({
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
      });

      try {
        const authorized = await checkIsAuthorizedAdmin(
          user.uid,
          user.email,
          user.emailVerified
        );
        setIsAdminAuthenticated(authorized);
        if (!authorized) {
          setAuthError(
            `Signed in as ${user.email || 'unknown account'}, which is not authorized for Editorial Desk edits.`
          );
        } else {
          setAuthError(null);
        }
      } catch (err) {
        setIsAdminAuthenticated(false);
        setAuthError(formatReadableFirestoreError(err));
      } finally {
        setAuthReady(true);
      }
    });

    return unsubscribe;
  }, []);

  // Live Firestore subscriptions for public documentary content
  useEffect(() => {
    const unsubArticles = onSnapshot(
      query(collection(db, 'articles'), where('year', '>=', 1900), limit(100)),
      (snapshot) => {
        if (!snapshot.empty) {
          cloudHasArticlesRef.current = true;
          setCloudHasArticles(true);
          const remoteArticles = snapshot.docs
            .map((d) => d.data() as ArchiveArticle)
            .sort((a, b) => a.year - b.year || a.chapterIndex.localeCompare(b.chapterIndex));
          setArticles(remoteArticles);
        } else {
          cloudHasArticlesRef.current = false;
          setCloudHasArticles(false);
        }
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'articles');
        } catch (wrapped) {
          console.warn(formatReadableFirestoreError(wrapped));
        }
      }
    );

    const unsubCollections = onSnapshot(
      query(
        collection(db, 'memoryCollections'),
        where('coverType', 'in', ['image', 'video']),
        limit(60)
      ),
      (snapshot) => {
        if (!snapshot.empty) {
          const remoteCollections = snapshot.docs
            .map((d) => d.data() as MemoryBankCollection)
            .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
          setMemoryCollections(remoteCollections);
        }
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'memoryCollections');
        } catch (wrapped) {
          console.warn(formatReadableFirestoreError(wrapped));
        }
      }
    );

    const unsubTapes = onSnapshot(
      query(collection(db, 'tapes'), where('durationSeconds', '>=', 1), limit(60)),
      (snapshot) => {
        if (!snapshot.empty) {
          const remoteTapes = snapshot.docs
            .map((d) => d.data() as OralHistoryTape)
            .sort((a, b) => a.tapeCode.localeCompare(b.tapeCode));
          setTapes(remoteTapes);
        }
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'tapes');
        } catch (wrapped) {
          console.warn(formatReadableFirestoreError(wrapped));
        }
      }
    );

    const unsubHero = onSnapshot(
      doc(db, 'settings', 'heroSlideshow'),
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data() as HeroSlideshowConfig;
          setHeroSlideshow({
            mode: data.mode,
            embedUrl: data.embedUrl,
            intervalSeconds: data.intervalSeconds,
            slides: data.slides || [],
          });
        }
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.GET, 'settings/heroSlideshow');
        } catch (wrapped) {
          console.warn(formatReadableFirestoreError(wrapped));
        }
      }
    );

    return () => {
      unsubArticles();
      unsubCollections();
      unsubTapes();
      unsubHero();
    };
  }, []);

  // Media Library catalog is only needed inside the Editorial Desk (saves read units for public visitors)
  useEffect(() => {
    if (!authReady || !isAdminAuthenticated) return;
    const unsubMedia = onSnapshot(
      query(collection(db, 'mediaAssets'), limit(150)),
      (snapshot) => {
        if (!snapshot.empty) {
          const remoteMedia = snapshot.docs
            .map((d) => d.data() as MediaAsset)
            .sort((a, b) => (b.addedAt || '').localeCompare(a.addedAt || ''));
          setMediaAssets(remoteMedia);
        }
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'mediaAssets');
        } catch (wrapped) {
          console.warn(formatReadableFirestoreError(wrapped));
        }
      }
    );
    return unsubMedia;
  }, [authReady, isAdminAuthenticated]);

  // Comments subscription (strictly approved-only for readers; full moderation queue for verified admin)
  useEffect(() => {
    if (!authReady) return;

    const commentsQuery = isAdminAuthenticated
      ? query(collection(db, 'comments'), limit(200))
      : query(
          collection(db, 'comments'),
          where('status', '==', 'approved'),
          limit(200)
        );

    const unsubComments = onSnapshot(
      commentsQuery,
      (snapshot) => {
        if (!snapshot.empty) {
          const remoteComments = snapshot.docs
            .map((d) => d.data() as ReaderComment)
            .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
          setComments(remoteComments);
        } else if (isAdminAuthenticated && cloudHasArticlesRef.current) {
          setComments([]);
        }
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'comments');
        } catch (wrapped) {
          console.warn(formatReadableFirestoreError(wrapped));
        }
      }
    );

    return unsubComments;
  }, [authReady, isAdminAuthenticated]);

  const toggleBookmark = (articleId: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(articleId) ? prev.filter((id) => id !== articleId) : [...prev, articleId]
    );
  };

  const toggleOfflineSave = (articleId: string) => {
    setOfflineSavedIds((prev) => {
      const exists = prev.includes(articleId);
      const next = exists ? prev.filter((id) => id !== articleId) : [...prev, articleId];
      if (!exists && 'caches' in window) {
        const target = articles.find((a) => a.id === articleId);
        if (target) {
          caches.open('demopocrisy-archive-v3').then((cache) => {
            if (target.coverImage) cache.add(target.coverImage).catch(() => {});
            target.sections.forEach((sec) => {
              sec.media?.forEach((m) => {
                if (m.type !== 'video' && m.url) cache.add(m.url).catch(() => {});
                if (m.secondaryUrl) cache.add(m.secondaryUrl).catch(() => {});
                if (m.posterUrl) cache.add(m.posterUrl).catch(() => {});
              });
            });
          });
        }
      }
      return next;
    });
  };

  const saveAllForOffline = () => {
    const allIds = articles.map((a) => a.id);
    setOfflineSavedIds(allIds);
    if ('caches' in window) {
      caches.open('demopocrisy-archive-v3').then((cache) => {
        articles.forEach((a) => {
          if (a.coverImage) cache.add(a.coverImage).catch(() => {});
          a.sections.forEach((sec) => {
            sec.media?.forEach((m) => {
              if (m.type !== 'video' && m.url) cache.add(m.url).catch(() => {});
              if (m.secondaryUrl) cache.add(m.secondaryUrl).catch(() => {});
              if (m.posterUrl) cache.add(m.posterUrl).catch(() => {});
            });
          });
        });
      });
    }
  };

  const updatePrefs = (patch: Partial<ReadingPreferences>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  };

  const reportError = (err: unknown) => {
    setCloudSyncNotice({
      type: 'error',
      text: formatReadableFirestoreError(err),
    });
  };

  const upsertArticle = (article: ArchiveArticle) => {
    setArticles((prev) => {
      const idx = prev.findIndex((a) => a.id === article.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = article;
        return copy;
      }
      return [article, ...prev];
    });
    if (isAdminAuthenticated) {
      saveArticleRemote(article)
        .then(() =>
          setCloudSyncNotice({
            type: 'success',
            text: `Synced "${article.title}" to cloud storage.`,
          })
        )
        .catch(reportError);
    }
  };

  const deleteArticle = (articleId: string) => {
    setArticles((prev) => prev.filter((a) => a.id !== articleId));
    setBookmarkedIds((prev) => prev.filter((id) => id !== articleId));
    setOfflineSavedIds((prev) => prev.filter((id) => id !== articleId));
    if (isAdminAuthenticated) {
      deleteArticleRemote(articleId)
        .then(() =>
          setCloudSyncNotice({
            type: 'success',
            text: 'Removed article from cloud storage.',
          })
        )
        .catch(reportError);
    }
  };

  const addComment = (
    articleId: string,
    authorName: string,
    authorRole: string,
    content: string
  ) => {
    const nextComment: ReaderComment = {
      id: `cmt-${Date.now()}`,
      articleId,
      authorName: authorName.trim() || 'Anonymous Reader',
      authorRole: authorRole.trim() || undefined,
      content: content.trim(),
      createdAt: new Date().toISOString(),
      status: isAdminAuthenticated ? 'approved' : 'pending',
    };
    setComments((prev) => [nextComment, ...prev]);

    createCommentRemote(nextComment).catch((err) => {
      const readable = formatReadableFirestoreError(err);
      setCloudSyncNotice({
        type: 'error',
        text: cloudHasArticlesRef.current
          ? readable
          : 'Note saved on this device. Once the archive is synced to cloud storage from the Editorial Desk, reader notes sync across devices.',
      });
    });

    return nextComment;
  };

  const updateCommentStatus = (commentId: string, status: ReaderComment['status']) => {
    setComments((prev) => prev.map((c) => (c.id === commentId ? { ...c, status } : c)));
    if (isAdminAuthenticated) {
      updateCommentStatusRemote(commentId, status)
        .then(() =>
          setCloudSyncNotice({
            type: 'success',
            text: `Comment marked as ${status} across all browsers.`,
          })
        )
        .catch(reportError);
    }
  };

  const deleteComment = (commentId: string) => {
    setComments((prev) => prev.filter((c) => c.id !== commentId));
    if (isAdminAuthenticated) {
      deleteCommentRemote(commentId)
        .then(() =>
          setCloudSyncNotice({
            type: 'success',
            text: 'Comment deleted from cloud storage.',
          })
        )
        .catch(reportError);
    }
  };

  const addMediaAsset = (asset: MediaAsset) => {
    setMediaAssets((prev) => [asset, ...prev]);
    if (isAdminAuthenticated) {
      saveMediaAssetRemote(asset)
        .then(() =>
          setCloudSyncNotice({
            type: 'success',
            text: `Saved "${asset.title}" to Media Library.`,
          })
        )
        .catch(reportError);
    }
  };

  const updateMediaAsset = (asset: MediaAsset) => {
    setMediaAssets((prev) => prev.map((m) => (m.id === asset.id ? asset : m)));
    if (isAdminAuthenticated) {
      saveMediaAssetRemote(asset)
        .then(() =>
          setCloudSyncNotice({
            type: 'success',
            text: `Updated "${asset.title}" in cloud storage.`,
          })
        )
        .catch(reportError);
    }
  };

  const deleteMediaAsset = (assetId: string) => {
    setMediaAssets((prev) => prev.filter((m) => m.id !== assetId));
    if (isAdminAuthenticated) {
      deleteMediaAssetRemote(assetId)
        .then(() =>
          setCloudSyncNotice({
            type: 'success',
            text: 'Removed media asset from cloud storage.',
          })
        )
        .catch(reportError);
    }
  };

  const loginAdminWithGoogle = async (): Promise<boolean> => {
    setAuthError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const user = cred.user;
      const authorized = await checkIsAuthorizedAdmin(
        user.uid,
        user.email,
        user.emailVerified
      );
      if (!authorized) {
        setAuthError(
          `Signed in as ${user.email || 'unknown account'}, which is not authorized for Editorial Desk edits.`
        );
        setIsAdminAuthenticated(false);
        return false;
      }
      setIsAdminAuthenticated(true);
      setAuthError(null);
      return true;
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Sign-in popup was closed before completing.');
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          'This domain is not yet allowlisted in Firebase Authentication Authorized Domains.'
        );
      } else {
        setAuthError(formatReadableFirestoreError(error));
      }
      return false;
    }
  };

  const logoutAdmin = async () => {
    try {
      await signOut(auth);
      setAuthError(null);
      setCloudSyncNotice(null);
    } catch (err) {
      reportError(err);
    }
  };

  const moveBoardNode = (nodeId: string, x: number, y: number) => {
    setBoardNodes((prev) => prev.map((n) => (n.id === nodeId ? { ...n, x, y } : n)));
  };

  const addBoardNode = (node: BoardNode) => {
    setBoardNodes((prev) => [...prev, node]);
  };

  const deleteBoardNode = (nodeId: string) => {
    setBoardNodes((prev) => prev.filter((n) => n.id !== nodeId));
    setBoardEdges((prev) => prev.filter((e) => e.from !== nodeId && e.to !== nodeId));
  };

  const addBoardEdge = (edge: BoardEdge) => {
    setBoardEdges((prev) => {
      const exists = prev.some(
        (e) =>
          (e.from === edge.from && e.to === edge.to) ||
          (e.from === edge.to && e.to === edge.from)
      );
      if (exists) return prev;
      return [...prev, edge];
    });
  };

  const deleteBoardEdge = (edgeId: string) => {
    setBoardEdges((prev) => prev.filter((e) => e.id !== edgeId));
  };

  const resetBoardToDefault = () => {
    setBoardNodes(SEED_BOARD_NODES);
    setBoardEdges(SEED_BOARD_EDGES);
  };

  const addTape = (tape: OralHistoryTape) => {
    setTapes((prev) => [...prev, tape]);
    if (isAdminAuthenticated) {
      saveTapeRemote(tape)
        .then(() =>
          setCloudSyncNotice({
            type: 'success',
            text: `Saved tape "${tape.title}" to cloud storage.`,
          })
        )
        .catch(reportError);
    }
  };

  const updateTape = (tape: OralHistoryTape) => {
    setTapes((prev) => prev.map((t) => (t.id === tape.id ? tape : t)));
    if (isAdminAuthenticated) {
      saveTapeRemote(tape)
        .then(() =>
          setCloudSyncNotice({
            type: 'success',
            text: `Updated tape "${tape.title}" in cloud storage.`,
          })
        )
        .catch(reportError);
    }
  };

  const deleteTape = (tapeId: string) => {
    setTapes((prev) => prev.filter((t) => t.id !== tapeId));
    if (isAdminAuthenticated) {
      deleteTapeRemote(tapeId)
        .then(() =>
          setCloudSyncNotice({
            type: 'success',
            text: 'Deleted tape from cloud storage.',
          })
        )
        .catch(reportError);
    }
  };

  const upsertMemoryCollection = (collectionItem: MemoryBankCollection) => {
    setMemoryCollections((prev) => {
      const idx = prev.findIndex((c) => c.id === collectionItem.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = collectionItem;
        return copy;
      }
      return [collectionItem, ...prev];
    });
    if (isAdminAuthenticated) {
      saveMemoryCollectionRemote(collectionItem)
        .then(() =>
          setCloudSyncNotice({
            type: 'success',
            text: `Saved collection "${collectionItem.title}" to cloud storage.`,
          })
        )
        .catch(reportError);
    }
  };

  const deleteMemoryCollection = (collectionId: string) => {
    setMemoryCollections((prev) => prev.filter((c) => c.id !== collectionId));
    if (isAdminAuthenticated) {
      deleteMemoryCollectionRemote(collectionId)
        .then(() =>
          setCloudSyncNotice({
            type: 'success',
            text: 'Removed collection from cloud storage.',
          })
        )
        .catch(reportError);
    }
  };

  const updateHeroSlideshow = (config: HeroSlideshowConfig) => {
    setHeroSlideshow(config);
    if (isAdminAuthenticated) {
      saveHeroSlideshowRemote(config)
        .then(() =>
          setCloudSyncNotice({
            type: 'success',
            text: 'Updated hero slideshow across all browsers and mobile.',
          })
        )
        .catch(reportError);
    }
  };

  const syncStarterToCloud = async () => {
    if (!isAdminAuthenticated) {
      setCloudSyncNotice({
        type: 'error',
        text: 'Sign in with the owner Google account first to sync the archive.',
      });
      return;
    }
    setIsSyncingStarter(true);
    try {
      const count = await seedStarterArchiveToFirestore({
        articles: SEED_ARTICLES,
        collections: SEED_MEMORY_COLLECTIONS,
        tapes: SEED_ORAL_HISTORY_TAPES,
        mediaAssets: SEED_MEDIA_ASSETS,
        heroSlideshow: SEED_HERO_SLIDESHOW,
        comments: SEED_COMMENTS,
      });
      setArticles(SEED_ARTICLES);
      setMemoryCollections(SEED_MEMORY_COLLECTIONS);
      setTapes(SEED_ORAL_HISTORY_TAPES);
      setMediaAssets(SEED_MEDIA_ASSETS);
      setHeroSlideshow(SEED_HERO_SLIDESHOW);
      setComments(SEED_COMMENTS);
      cloudHasArticlesRef.current = true;
      setCloudHasArticles(true);
      setCloudSyncNotice({
        type: 'success',
        text: `Synced ${count} starter archive records to cloud storage. Changes now update live across all browsers and mobile.`,
      });
    } catch (err) {
      reportError(err);
    } finally {
      setIsSyncingStarter(false);
    }
  };

  return {
    articles,
    comments,
    mediaAssets,
    bookmarkedIds,
    offlineSavedIds,
    prefs,
    authReady,
    currentUser,
    isAdminAuthenticated,
    authError,
    cloudHasArticles,
    isSyncingStarter,
    cloudSyncNotice,
    clearCloudSyncNotice: () => setCloudSyncNotice(null),
    isBrowserOnline,
    boardNodes,
    boardEdges,
    tapes,
    heroSlideshow,
    memoryCollections,
    toggleBookmark,
    toggleOfflineSave,
    saveAllForOffline,
    updatePrefs,
    upsertArticle,
    deleteArticle,
    addComment,
    updateCommentStatus,
    deleteComment,
    addMediaAsset,
    updateMediaAsset,
    deleteMediaAsset,
    loginAdminWithGoogle,
    logoutAdmin,
    moveBoardNode,
    addBoardNode,
    deleteBoardNode,
    addBoardEdge,
    deleteBoardEdge,
    resetBoardToDefault,
    addTape,
    updateTape,
    deleteTape,
    upsertMemoryCollection,
    deleteMemoryCollection,
    updateHeroSlideshow,
    syncStarterToCloud,
  };
}
