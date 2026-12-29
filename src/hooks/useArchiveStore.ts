import { useEffect, useState } from 'react';
import { SEED_ARTICLES } from '../data/seedArticles';
import { SEED_BOARD_EDGES, SEED_BOARD_NODES } from '../data/seedBoard';
import { SEED_COMMENTS, SEED_MEDIA_ASSETS } from '../data/seedFramework';
import { SEED_HERO_SLIDESHOW, SEED_MEMORY_COLLECTIONS } from '../data/seedMemoryBank';
import { SEED_ORAL_HISTORY_TAPES } from '../data/seedTapes';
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
  adminSession: 'demopocrisy_admin_session_v1',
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
    readStorage<string[]>(STORAGE_KEYS.bookmarks, ['prologue-2019-2020-backdrop', 'arrest-6-ten-months-solitary'])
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
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.adminSession, false)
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
      window.localStorage.setItem(STORAGE_KEYS.adminSession, JSON.stringify(isAdminAuthenticated));
    } catch {
      // Ignore quota errors
    }
  }, [isAdminAuthenticated]);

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

  const toggleBookmark = (articleId: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(articleId) ? prev.filter((id) => id !== articleId) : [...prev, articleId]
    );
  };

  const toggleOfflineSave = (articleId: string) => {
    setOfflineSavedIds((prev) => {
      const exists = prev.includes(articleId);
      const next = exists ? prev.filter((id) => id !== articleId) : [...prev, articleId];
      // Also warm browser Cache API when saving offline if supported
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
  };

  const deleteArticle = (articleId: string) => {
    setArticles((prev) => prev.filter((a) => a.id !== articleId));
    setBookmarkedIds((prev) => prev.filter((id) => id !== articleId));
    setOfflineSavedIds((prev) => prev.filter((id) => id !== articleId));
  };

  const addComment = (articleId: string, authorName: string, authorRole: string, content: string) => {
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
    return nextComment;
  };

  const updateCommentStatus = (commentId: string, status: ReaderComment['status']) => {
    setComments((prev) => prev.map((c) => (c.id === commentId ? { ...c, status } : c)));
  };

  const deleteComment = (commentId: string) => {
    setComments((prev) => prev.filter((c) => c.id !== commentId));
  };

  const addMediaAsset = (asset: MediaAsset) => {
    setMediaAssets((prev) => [asset, ...prev]);
  };

  const updateMediaAsset = (asset: MediaAsset) => {
    setMediaAssets((prev) => prev.map((m) => (m.id === asset.id ? asset : m)));
  };

  const deleteMediaAsset = (assetId: string) => {
    setMediaAssets((prev) => prev.filter((m) => m.id !== assetId));
  };

  const loginAdmin = (email: string, password: string): boolean => {
    const normalizedEmail = email.trim().toLowerCase();
    if (
      (normalizedEmail === 'admin@demopocrisy.org' ||
        normalizedEmail === 'demopocrisyrepository@gmail.com') &&
      password === 'archive2026'
    ) {
      setIsAdminAuthenticated(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
  };

  const moveBoardNode = (nodeId: string, x: number, y: number) => {
    setBoardNodes((prev) =>
      prev.map((n) => (n.id === nodeId ? { ...n, x, y } : n))
    );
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
  };

  const updateTape = (tape: OralHistoryTape) => {
    setTapes((prev) => prev.map((t) => (t.id === tape.id ? tape : t)));
  };

  const deleteTape = (tapeId: string) => {
    setTapes((prev) => prev.filter((t) => t.id !== tapeId));
  };

  const upsertMemoryCollection = (collection: MemoryBankCollection) => {
    setMemoryCollections((prev) => {
      const idx = prev.findIndex((c) => c.id === collection.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = collection;
        return copy;
      }
      return [collection, ...prev];
    });
  };

  const deleteMemoryCollection = (collectionId: string) => {
    setMemoryCollections((prev) => prev.filter((c) => c.id !== collectionId));
  };

  const updateHeroSlideshow = (config: HeroSlideshowConfig) => {
    setHeroSlideshow(config);
  };

  const resetArchiveToDefault = () => {
    setArticles(SEED_ARTICLES);
    setComments(SEED_COMMENTS);
    setMediaAssets(SEED_MEDIA_ASSETS);
    setTapes(SEED_ORAL_HISTORY_TAPES);
    setHeroSlideshow(SEED_HERO_SLIDESHOW);
    setMemoryCollections(SEED_MEMORY_COLLECTIONS);
  };

  return {
    articles,
    comments,
    mediaAssets,
    bookmarkedIds,
    offlineSavedIds,
    prefs,
    isAdminAuthenticated,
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
    loginAdmin,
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
    resetArchiveToDefault,
  };
}
