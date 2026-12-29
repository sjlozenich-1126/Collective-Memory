import React, { useMemo, useState } from 'react';
import {
  Check,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Film,
  Headphones,
  Image as ImageIcon,
  Layers,
  Lock,
  LogOut,
  MessageSquare,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { ARCHIVE_MEDIA_PATHS } from '../data/seedArticles';
import { generateWaveform } from '../data/seedTapes';
import { processUploadedMediaFile, titleFromFilename } from '../lib/mediaUpload';
import {
  ArchiveArticle,
  ArticleCategory,
  ArticleMediaBlock,
  ArticleSection,
  HeroSlideshowConfig,
  MediaAsset,
  MemoryBankCollection,
  OralHistoryTape,
  ReaderComment,
} from '../types/archive';
import { AuthUserSummary, CloudSyncNotice } from '../hooks/useArchiveStore';
import { HeroSlideshowAdminPanel, MemoryBankAdminPanel } from './MemoryBankAdminPanel';

interface AdminDashboardViewProps {
  authReady: boolean;
  currentUser: AuthUserSummary | null;
  authError: string | null;
  isAuthenticated: boolean;
  cloudHasArticles: boolean | null;
  isSyncingStarter: boolean;
  cloudSyncNotice: CloudSyncNotice | null;
  onClearCloudSyncNotice: () => void;
  articles: ArchiveArticle[];
  comments: ReaderComment[];
  mediaAssets: MediaAsset[];
  tapes: OralHistoryTape[];
  memoryCollections: MemoryBankCollection[];
  heroSlideshow: HeroSlideshowConfig;
  onLoginWithGoogle: () => Promise<boolean>;
  onLogout: () => Promise<void>;
  onUpsertArticle: (article: ArchiveArticle) => void;
  onDeleteArticle: (articleId: string) => void;
  onOpenArticle: (articleId: string) => void;
  onUpdateCommentStatus: (commentId: string, status: ReaderComment['status']) => void;
  onDeleteComment: (commentId: string) => void;
  onAddMedia: (asset: MediaAsset) => void;
  onUpdateMedia: (asset: MediaAsset) => void;
  onDeleteMedia: (assetId: string) => void;
  onAddTape: (tape: OralHistoryTape) => void;
  onDeleteTape: (tapeId: string) => void;
  onUpsertCollection: (collection: MemoryBankCollection) => void;
  onDeleteCollection: (collectionId: string) => void;
  onOpenCollection: (collectionId: string) => void;
  onUpdateHeroSlideshow: (config: HeroSlideshowConfig) => void;
  onSyncStarterToCloud: () => Promise<void>;
}

const CATEGORIES: ArticleCategory[] = [
  'Personal Narrative',
  'Arrest Dossier',
  'Extremism & Militias',
  'Institutional Analysis',
  'Housing & Civil',
];

function createEmptyArticle(): ArchiveArticle {
  const now = new Date();
  return {
    id: `article-${Date.now()}`,
    slug: `dispatch-${Date.now()}`,
    chapterIndex: 'New Dispatch',
    title: '',
    subtitle: '',
    category: 'Personal Narrative',
    caseNumber: '',
    dateLabel: now.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    year: now.getFullYear(),
    readMinutes: 6,
    featuredTier: 'archive',
    excerpt: '',
    coverImage: ARCHIVE_MEDIA_PATHS.crtWall,
    coverCaption: '',
    coverSensitive: false,
    triggerWarning: {
      enabled: false,
      summary: '',
      topics: [],
    },
    divergence: {
      humanRecall: '',
      systemRecall: '',
      mediaFraming: '',
      proceduralOutcome: '',
    },
    sections: [
      {
        id: `sec-${Date.now()}`,
        heading: 'Opening Record',
        paragraphs: [''],
        pullQuote: '',
        marginNote: '',
      },
    ],
    relatedIds: [],
    author: 'Shane Lozenich',
    updatedAt: now.toISOString().slice(0, 10),
  };
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  authReady,
  currentUser,
  authError,
  isAuthenticated,
  cloudHasArticles,
  isSyncingStarter,
  cloudSyncNotice,
  onClearCloudSyncNotice,
  articles,
  comments,
  mediaAssets,
  tapes,
  memoryCollections,
  heroSlideshow,
  onLoginWithGoogle,
  onLogout,
  onUpsertArticle,
  onDeleteArticle,
  onOpenArticle,
  onUpdateCommentStatus,
  onDeleteComment,
  onAddMedia,
  onUpdateMedia,
  onDeleteMedia,
  onAddTape,
  onDeleteTape,
  onUpsertCollection,
  onDeleteCollection,
  onOpenCollection,
  onUpdateHeroSlideshow,
  onSyncStarterToCloud,
}) => {
  const [signingIn, setSigningIn] = useState(false);

  const [activeTab, setActiveTab] = useState<
    'articles' | 'memory-bank' | 'hero' | 'media' | 'tapes' | 'comments'
  >('articles');
  const [editingArticle, setEditingArticle] = useState<ArchiveArticle | null>(null);
  const [topicsInput, setTopicsInput] = useState('');
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Media upload form state
  const [newMediaType, setNewMediaType] = useState<'image' | 'video'>('image');
  const [newMediaTitle, setNewMediaTitle] = useState('');
  const [newMediaCaption, setNewMediaCaption] = useState('');
  const [newMediaCategory, setNewMediaCategory] = useState('Scrapbook Collage');
  const [newMediaSensitive, setNewMediaSensitive] = useState(false);
  const [newMediaUrl, setNewMediaUrl] = useState('');
  const [newMediaUploading, setNewMediaUploading] = useState(false);
  const [newMediaSummary, setNewMediaSummary] = useState<string | null>(null);

  // Oral-history cassette tape upload form state
  const [newTapeTitle, setNewTapeTitle] = useState('');
  const [newTapeSpeaker, setNewTapeSpeaker] = useState('Shane Lozenich');
  const [newTapeRole, setNewTapeRole] = useState('Witness Audio Testimony');
  const [newTapeDate, setNewTapeDate] = useState('');
  const [newTapeCase, setNewTapeCase] = useState('');
  const [newTapeDuration, setNewTapeDuration] = useState(90);
  const [newTapeAudioUrl, setNewTapeAudioUrl] = useState('');
  const [newTapeLinkedArticle, setNewTapeLinkedArticle] = useState('');
  const [newTapeTranscriptText, setNewTapeTranscriptText] = useState('');

  // Comment filter
  const [commentFilter, setCommentFilter] = useState<'all' | 'pending' | 'approved' | 'hidden'>('all');

  const pendingCount = useMemo(
    () => comments.filter((c) => c.status === 'pending').length,
    [comments]
  );

  const filteredComments = useMemo(() => {
    if (commentFilter === 'all') return comments;
    return comments.filter((c) => c.status === commentFilter);
  }, [comments, commentFilter]);

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    try {
      await onLoginWithGoogle();
    } finally {
      setSigningIn(false);
    }
  };

  const startCreateArticle = () => {
    const fresh = createEmptyArticle();
    setEditingArticle(fresh);
    setTopicsInput('');
    setSaveMessage(null);
  };

  const startEditArticle = (article: ArchiveArticle) => {
    setEditingArticle(JSON.parse(JSON.stringify(article)) as ArchiveArticle);
    setTopicsInput(article.triggerWarning.topics.join(', '));
    setSaveMessage(null);
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle || !editingArticle.title.trim()) return;

    const cleanedSections = editingArticle.sections
      .map((s) => ({
        ...s,
        paragraphs: s.paragraphs.map((p) => p.trim()).filter(Boolean),
        pullQuote: s.pullQuote?.trim() || undefined,
        marginNote: s.marginNote?.trim() || undefined,
      }))
      .filter((s) => s.heading.trim() || s.paragraphs.length > 0);

    const payload: ArchiveArticle = {
      ...editingArticle,
      slug:
        editingArticle.slug ||
        editingArticle.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, ''),
      triggerWarning: {
        ...editingArticle.triggerWarning,
        topics: topicsInput
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      },
      sections:
        cleanedSections.length > 0
          ? cleanedSections
          : [{ id: `sec-${Date.now()}`, heading: 'Account', paragraphs: [editingArticle.excerpt] }],
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    onUpsertArticle(payload);
    setSaveMessage(`Saved "${payload.title}" to the archive.`);
    setEditingArticle(null);
  };

  const handleUpdateSection = (index: number, patch: Partial<ArticleSection>) => {
    if (!editingArticle) return;
    const nextSections = [...editingArticle.sections];
    nextSections[index] = { ...nextSections[index], ...patch };
    setEditingArticle({ ...editingArticle, sections: nextSections });
  };

  const handleAddSection = () => {
    if (!editingArticle) return;
    setEditingArticle({
      ...editingArticle,
      sections: [
        ...editingArticle.sections,
        {
          id: `sec-${Date.now()}`,
          heading: 'New Section',
          paragraphs: [''],
          pullQuote: '',
          marginNote: '',
        },
      ],
    });
  };

  const handleRemoveSection = (index: number) => {
    if (!editingArticle || editingArticle.sections.length <= 1) return;
    setEditingArticle({
      ...editingArticle,
      sections: editingArticle.sections.filter((_, idx) => idx !== index),
    });
  };

  const handleAddSectionMedia = (
    sectionIdx: number,
    mediaType: ArticleMediaBlock['type']
  ) => {
    if (!editingArticle) return;
    const section = editingArticle.sections[sectionIdx];
    const currentMedia = section.media || [];
    const defaultImage = mediaAssets.find((m) => m.mediaType !== 'video')?.url || ARCHIVE_MEDIA_PATHS.caseFilesDesk;
    const secondaryDefault =
      mediaAssets.find((m) => m.mediaType !== 'video' && m.url !== defaultImage)?.url ||
      ARCHIVE_MEDIA_PATHS.crtWall;

    const newBlock: ArticleMediaBlock = {
      id: `media-blk-${Date.now()}`,
      type: mediaType,
      layout: mediaType === 'video' ? 'inline' : 'wide',
      url: mediaType === 'video' ? '' : defaultImage,
      secondaryUrl: mediaType === 'gallery' ? secondaryDefault : undefined,
      posterUrl: mediaType === 'video' ? defaultImage : undefined,
      caption: '',
      secondaryCaption: mediaType === 'gallery' ? '' : undefined,
      exhibitCode: `EXH-${String(currentMedia.length + 1).padStart(2, '0')}`,
      sensitive: false,
      frameStyle: mediaType === 'gallery' ? 'scrapbook' : 'documentary',
    };
    handleUpdateSection(sectionIdx, { media: [...currentMedia, newBlock] });
  };

  const handleUpdateSectionMedia = (
    sectionIdx: number,
    mediaIdx: number,
    patch: Partial<ArticleMediaBlock>
  ) => {
    if (!editingArticle) return;
    const currentMedia = [...(editingArticle.sections[sectionIdx].media || [])];
    currentMedia[mediaIdx] = { ...currentMedia[mediaIdx], ...patch };
    handleUpdateSection(sectionIdx, { media: currentMedia });
  };

  const handleRemoveSectionMedia = (sectionIdx: number, mediaIdx: number) => {
    if (!editingArticle) return;
    const currentMedia = (editingArticle.sections[sectionIdx].media || []).filter(
      (_, i) => i !== mediaIdx
    );
    handleUpdateSection(sectionIdx, { media: currentMedia });
  };

  const handleImageFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    onDataUrl: (url: string) => void,
    options?: {
      inlineImage?: boolean;
      onStart?: () => void;
      onFinish?: () => void;
      onSummary?: (summary: string, fileName: string) => void;
    }
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    options?.onStart?.();
    try {
      const result = await processUploadedMediaFile(file, {
        inlineImage: options?.inlineImage,
      });
      onDataUrl(result.dataUrl);
      const summary = result.note
        ? result.note
        : result.storageType === 'cloud-storage'
          ? `Uploaded to Cloud Storage · ${result.finalKB} KB (${result.format}, original quality)`
          : result.originalKB > result.finalKB
            ? `Ready to save · Optimized ${result.originalKB} KB → ${result.finalKB} KB (${result.format})`
            : `Ready to save · ${result.finalKB} KB (${result.format})`;
      options?.onSummary?.(summary, file.name);
      if (!options?.onSummary) {
        if (result.storageType === 'cloud-storage') {
          setSaveMessage(
            `Uploaded "${file.name}" (${result.finalKB} KB ${result.format}) to Firebase Cloud Storage at full quality.`
          );
        } else if (result.originalKB > result.finalKB) {
          setSaveMessage(
            `Optimized "${file.name}" (${result.originalKB} KB → ${result.finalKB} KB ${result.format}) for cloud sync.`
          );
        }
      }
    } catch (err) {
      setSaveMessage(err instanceof Error ? err.message : 'Unable to process selected file.');
    } finally {
      options?.onFinish?.();
    }
  };

  const handleCreateMediaAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMediaUrl.trim()) {
      setSaveMessage(
        newMediaType === 'video'
          ? 'Paste a video URL (YouTube, Vimeo, or .mp4) or upload a short clip first.'
          : 'Upload an image from your device or paste an image link first.'
      );
      return;
    }
    const finalTitle = newMediaTitle.trim() || 'Untitled Exhibit';
    const nextCode = `EXH-${String(mediaAssets.length + 1).padStart(3, '0')}`;
    onAddMedia({
      id: `media-${Date.now()}`,
      title: finalTitle,
      url: newMediaUrl.trim(),
      caption: newMediaCaption.trim() || finalTitle,
      exhibitCode: nextCode,
      sensitive: newMediaSensitive,
      category: newMediaCategory,
      mediaType: newMediaType,
      addedAt: new Date().toISOString().slice(0, 10),
    });
    setNewMediaTitle('');
    setNewMediaCaption('');
    setNewMediaUrl('');
    setNewMediaSummary(null);
    setNewMediaSensitive(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="archival-grain min-h-[82vh] flex items-center justify-center px-5 py-16">
        <div className="w-full max-w-md bg-[#151413] border border-[#ece6da]/16 p-7 sm:p-9">
          <div className="flex items-center gap-2.5 text-[#c59b57]">
            <Lock className="w-4 h-4" />
            <p className="font-mono text-xs uppercase tracking-[0.14em]">
              Editorial Desk Authentication
            </p>
          </div>

          <h1 className="font-display text-3xl font-bold uppercase text-[#ece6da] mt-3">
            Admin Sign In
          </h1>
          <p className="font-serif text-sm text-[#b5aea0] mt-2 leading-relaxed">
            Sign in with the archive owner Google account to publish new dossiers, update
            Memory Bank collections, and moderate reader notes across all browsers and mobile.
          </p>

          {authError && (
            <div className="mt-5 p-3.5 bg-[#1f1413] border border-[#c83e32]/45">
              <p className="font-mono text-xs text-[#e07a71] leading-relaxed">{authError}</p>
            </div>
          )}

          <div className="mt-6 space-y-3">
            <button
              type="button"
              disabled={!authReady || signingIn}
              onClick={handleGoogleSignIn}
              className="w-full py-3 bg-[#c83e32] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#a93228] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {!authReady
                ? 'Checking session...'
                : signingIn
                  ? 'Opening Google Sign-In...'
                  : 'Sign In with Google'}
            </button>

            {currentUser && (
              <button
                type="button"
                onClick={onLogout}
                className="w-full py-2.5 border border-[#ece6da]/18 text-[#b5aea0] font-mono text-xs uppercase tracking-wider hover:text-[#ece6da] hover:border-[#ece6da]/40 transition-colors cursor-pointer"
              >
                Sign out ({currentUser.email || 'Account'})
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="archival-grain min-h-screen">
      {/* Desk Header */}
      <section className="border-b border-[#ece6da]/12 bg-[#141312]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#c59b57]">
                Demopocrisy Editorial Desk
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#ece6da] mt-1.5">
                Archive Management &amp; Comment Moderation
              </h1>
              {currentUser?.email && (
                <p className="font-mono text-[11px] text-[#847d70] mt-2">
                  Signed in as {currentUser.email}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={isSyncingStarter}
                onClick={onSyncStarterToCloud}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 border text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-60 ${
                  cloudHasArticles === false
                    ? 'border-[#c59b57] bg-[#c59b57]/12 text-[#c59b57] hover:bg-[#c59b57]/20'
                    : 'border-[#ece6da]/18 text-[#b5aea0] hover:text-[#ece6da]'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {isSyncingStarter ? 'Syncing...' : 'Sync Starter Archive'}
              </button>

              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1e1d1b] border border-[#ece6da]/20 text-xs font-mono uppercase tracking-wider text-[#ece6da] hover:border-[#c83e32] hover:text-[#c83e32] transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          </div>

          {/* Desk Tabs */}
          <div className="mt-8 flex flex-wrap items-center gap-2" role="tablist">
            <button
              role="tab"
              aria-selected={activeTab === 'articles'}
              type="button"
              onClick={() => {
                setActiveTab('articles');
                setEditingArticle(null);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-wider cursor-pointer ${
                activeTab === 'articles'
                  ? 'bg-[#ece6da] text-[#141312] font-semibold'
                  : 'bg-[#1a1917] text-[#b5aea0] border border-[#ece6da]/12'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Stories ({articles.length})
            </button>

            <button
              role="tab"
              aria-selected={activeTab === 'memory-bank'}
              type="button"
              onClick={() => setActiveTab('memory-bank')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-wider cursor-pointer ${
                activeTab === 'memory-bank'
                  ? 'bg-[#ece6da] text-[#141312] font-semibold'
                  : 'bg-[#1a1917] text-[#b5aea0] border border-[#ece6da]/12'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Memory Bank ({memoryCollections.length})
            </button>

            <button
              role="tab"
              aria-selected={activeTab === 'hero'}
              type="button"
              onClick={() => setActiveTab('hero')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-wider cursor-pointer ${
                activeTab === 'hero'
                  ? 'bg-[#ece6da] text-[#141312] font-semibold'
                  : 'bg-[#1a1917] text-[#b5aea0] border border-[#ece6da]/12'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              Hero Slideshow
            </button>

            <button
              role="tab"
              aria-selected={activeTab === 'media'}
              type="button"
              onClick={() => setActiveTab('media')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-wider cursor-pointer ${
                activeTab === 'media'
                  ? 'bg-[#ece6da] text-[#141312] font-semibold'
                  : 'bg-[#1a1917] text-[#b5aea0] border border-[#ece6da]/12'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              Media Library ({mediaAssets.length})
            </button>

            <button
              role="tab"
              aria-selected={activeTab === 'tapes'}
              type="button"
              onClick={() => setActiveTab('tapes')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-wider cursor-pointer ${
                activeTab === 'tapes'
                  ? 'bg-[#ece6da] text-[#141312] font-semibold'
                  : 'bg-[#1a1917] text-[#b5aea0] border border-[#ece6da]/12'
              }`}
            >
              <Headphones className="w-3.5 h-3.5" />
              Oral History Tapes ({tapes.length})
            </button>

            <button
              role="tab"
              aria-selected={activeTab === 'comments'}
              type="button"
              onClick={() => setActiveTab('comments')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-wider cursor-pointer ${
                activeTab === 'comments'
                  ? 'bg-[#ece6da] text-[#141312] font-semibold'
                  : 'bg-[#1a1917] text-[#b5aea0] border border-[#ece6da]/12'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Comments ({comments.length}
              {pendingCount > 0 ? ` · ${pendingCount} Pending` : ''})
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
        {cloudHasArticles === false && (
          <div className="mb-6 p-4 bg-[#1a1712] border border-[#c59b57]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="font-serif text-sm text-[#e5dccb]">
              Your cloud database is empty. Click <strong className="font-semibold text-[#c59b57]">Sync Starter Archive</strong> once to publish the built-in chapters, Memory Bank collections, slides, and tapes so every browser and phone reads from cloud storage.
            </p>
            <button
              type="button"
              disabled={isSyncingStarter}
              onClick={onSyncStarterToCloud}
              className="px-4 py-2 bg-[#c59b57] text-[#141312] font-mono text-xs uppercase tracking-wider hover:bg-[#d5ae6e] transition-colors cursor-pointer shrink-0 disabled:opacity-60"
            >
              {isSyncingStarter ? 'Syncing...' : 'Publish Starter Archive'}
            </button>
          </div>
        )}

        {cloudSyncNotice && (
          <div
            className={`mb-6 p-4 flex items-center justify-between gap-4 border ${
              cloudSyncNotice.type === 'error'
                ? 'bg-[#1e1413] border-[#c83e32]/50'
                : 'bg-[#151814] border-[#c59b57]/45'
            }`}
          >
            <p
              className={`font-mono text-xs ${
                cloudSyncNotice.type === 'error' ? 'text-[#e07a71]' : 'text-[#c59b57]'
              }`}
            >
              {cloudSyncNotice.text}
            </p>
            <button
              type="button"
              onClick={onClearCloudSyncNotice}
              className="font-mono text-xs text-[#9c9588] hover:text-[#ece6da] cursor-pointer shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {saveMessage && (
          <div className="mb-6 p-4 bg-[#171614] border border-[#c59b57]/50 flex items-center justify-between">
            <p className="font-mono text-xs text-[#c59b57]">{saveMessage}</p>
            <button
              type="button"
              onClick={() => setSaveMessage(null)}
              className="font-mono text-xs text-[#9c9588] hover:text-[#ece6da] cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* TAB 1: ARTICLES CMS */}
        {activeTab === 'articles' && !editingArticle && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="font-display text-2xl uppercase text-[#ece6da]">
                Published Chapters &amp; Dossiers
              </h2>
              <button
                type="button"
                onClick={startCreateArticle}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#c83e32] text-white font-mono text-xs uppercase tracking-wider hover:bg-[#a93228] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add New Article
              </button>
            </div>

            <div className="divide-y divide-[#ece6da]/12 border-y border-[#ece6da]/12">
              {articles.map((article) => (
                <div
                  key={article.id}
                  className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="max-w-3xl">
                    <p className="font-mono text-xs text-[#9c9588] tabular-case">
                      <span className="text-[#c59b57]">{article.chapterIndex}</span>
                      {article.caseNumber ? ` · Case ${article.caseNumber}` : ''} ·{' '}
                      {article.category} · Updated {article.updatedAt}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#ece6da] mt-1">
                      {article.title}
                    </h3>
                    <p className="font-serif text-sm text-[#9c9588] mt-1 line-clamp-1">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#ece6da]/16 font-mono text-xs text-[#ece6da] hover:border-[#c59b57] cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View
                    </button>
                    <button
                      type="button"
                      onClick={() => startEditArticle(article)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#ece6da] text-[#141312] font-mono text-xs font-medium hover:bg-white cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteArticle(article.id)}
                      aria-label={`Delete ${article.title}`}
                      className="p-2 border border-[#ece6da]/16 text-[#9c9588] hover:text-[#c83e32] hover:border-[#c83e32] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ARTICLE CREATE / EDIT FORM */}
        {activeTab === 'articles' && editingArticle && (
          <form onSubmit={handleSaveArticle} className="space-y-8 max-w-4xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#ece6da]/12">
              <h2 className="font-display text-2xl uppercase text-[#ece6da]">
                {articles.some((a) => a.id === editingArticle.id)
                  ? 'Update Investigative Chapter'
                  : 'Create New Investigative Chapter'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingArticle(null)}
                className="font-mono text-xs uppercase tracking-wider text-[#9c9588] hover:text-[#ece6da] cursor-pointer"
              >
                Cancel
              </button>
            </div>

            {/* Core Metadata */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9c9588] mb-1.5">
                  Headline / Title
                </label>
                <input
                  type="text"
                  required
                  value={editingArticle.title}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, title: e.target.value })
                  }
                  placeholder="Case No. ... or Chapter Headline"
                  className="w-full px-3.5 py-2.5 bg-[#151413] border border-[#ece6da]/20 text-base font-serif text-[#ece6da] focus:outline-none focus:border-[#c59b57]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9c9588] mb-1.5">
                  Deck / Subtitle
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingArticle.subtitle}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, subtitle: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-[#151413] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da] focus:outline-none focus:border-[#c59b57]"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9c9588] mb-1.5">
                  Chapter Index Label
                </label>
                <input
                  type="text"
                  value={editingArticle.chapterIndex}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, chapterIndex: e.target.value })
                  }
                  className="w-full px-3.5 py-2 bg-[#151413] border border-[#ece6da]/20 text-sm font-mono text-[#ece6da]"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9c9588] mb-1.5">
                  Case Number (Optional)
                </label>
                <input
                  type="text"
                  value={editingArticle.caseNumber || ''}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, caseNumber: e.target.value })
                  }
                  placeholder="e.g. 26-2-01443-4 SEA"
                  className="w-full px-3.5 py-2 bg-[#151413] border border-[#ece6da]/20 text-sm font-mono text-[#ece6da]"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9c9588] mb-1.5">
                  Category
                </label>
                <select
                  value={editingArticle.category}
                  onChange={(e) =>
                    setEditingArticle({
                      ...editingArticle,
                      category: e.target.value as ArticleCategory,
                    })
                  }
                  className="w-full px-3.5 py-2 bg-[#151413] border border-[#ece6da]/20 text-sm font-mono text-[#ece6da]"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9c9588] mb-1.5">
                    Date / Span
                  </label>
                  <input
                    type="text"
                    value={editingArticle.dateLabel}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, dateLabel: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-[#151413] border border-[#ece6da]/20 text-sm font-mono text-[#ece6da]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9c9588] mb-1.5">
                    Read Mins
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={editingArticle.readMinutes}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        readMinutes: Number(e.target.value) || 5,
                      })
                    }
                    className="w-full px-3 py-2 bg-[#151413] border border-[#ece6da]/20 text-sm font-mono text-[#ece6da]"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9c9588] mb-1.5">
                  Short Archive Excerpt
                </label>
                <textarea
                  rows={2}
                  required
                  value={editingArticle.excerpt}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, excerpt: e.target.value })
                  }
                  className="w-full px-3.5 py-2 bg-[#151413] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da]"
                />
              </div>
            </div>

            {/* Cover Image Picker & Sensitive Flag */}
            <div className="p-5 bg-[#151413] border border-[#ece6da]/14 space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#c59b57]">
                Archival Cover Imagery
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] text-[#9c9588] mb-1">
                    Select from Media Archive
                  </label>
                  <select
                    value={editingArticle.coverImage}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, coverImage: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
                  >
                    {mediaAssets.map((m) => (
                      <option key={m.id} value={m.url}>
                        {m.exhibitCode} — {m.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[11px] text-[#9c9588] mb-1">
                    Or Upload New Image File
                  </label>
                  <label className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0d0d0c] border border-dashed border-[#ece6da]/30 text-xs font-mono text-[#ece6da] hover:border-[#c59b57] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    Choose Local Image
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageFileUpload(e, (url) =>
                          setEditingArticle({ ...editingArticle, coverImage: url })
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-mono text-[11px] text-[#9c9588] mb-1">
                  Figure / Exhibit Caption
                </label>
                <input
                  type="text"
                  value={editingArticle.coverCaption}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, coverCaption: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da]"
                />
              </div>

              <label className="inline-flex items-center gap-2.5 font-mono text-xs text-[#d6cfc2] cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editingArticle.coverSensitive)}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, coverSensitive: e.target.checked })
                  }
                  className="accent-[#c83e32]"
                />
                Blur cover exhibit behind sensitive imagery reveal gate
              </label>
            </div>

            {/* Optional Lead Documentary Video */}
            <div className="p-5 bg-[#151413] border border-[#ece6da]/14 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#c59b57]">
                <Film className="w-4 h-4" />
                Lead Documentary Video (Optional)
              </div>
              <p className="font-serif text-xs text-[#9c9588]">
                Paste a YouTube, Vimeo, or direct MP4/WebM URL — or upload a short local video clip
                to feature at the top of this story.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] text-[#9c9588] mb-1">
                    Video URL (YouTube, Vimeo, or .mp4)
                  </label>
                  <input
                    type="text"
                    value={editingArticle.coverVideoUrl || ''}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, coverVideoUrl: e.target.value })
                    }
                    placeholder="https://youtube.com/watch?v=... or https://.../reel.mp4"
                    className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] text-[#9c9588] mb-1">
                    Or Upload Video File
                  </label>
                  <label className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0d0d0c] border border-dashed border-[#ece6da]/30 text-xs font-mono text-[#ece6da] hover:border-[#c59b57] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    Choose Local Video (.mp4 / .webm)
                    <input
                      type="file"
                      accept="video/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageFileUpload(e, (url) =>
                          setEditingArticle({ ...editingArticle, coverVideoUrl: url })
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={editingArticle.coverVideoCaption || ''}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, coverVideoCaption: e.target.value })
                  }
                  placeholder="Lead video caption & credit..."
                  className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-serif text-[#ece6da]"
                />
                <select
                  value={editingArticle.coverVideoPoster || ''}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, coverVideoPoster: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
                >
                  <option value="">Poster still: Use cover image</option>
                  {mediaAssets
                    .filter((m) => m.mediaType !== 'video')
                    .map((m) => (
                      <option key={m.id} value={m.url}>
                        Poster: {m.exhibitCode} — {m.title}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {/* Trigger Warning Configuration */}
            <div className="p-5 bg-[#151413] border border-[#c83e32]/30 space-y-4">
              <label className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[#c83e32] cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingArticle.triggerWarning.enabled}
                  onChange={(e) =>
                    setEditingArticle({
                      ...editingArticle,
                      triggerWarning: {
                        ...editingArticle.triggerWarning,
                        enabled: e.target.checked,
                      },
                    })
                  }
                  className="accent-[#c83e32]"
                />
                Require Content / Trigger Warning Advisory Gate
              </label>

              {editingArticle.triggerWarning.enabled && (
                <div className="space-y-3">
                  <div>
                    <label className="block font-mono text-[11px] text-[#9c9588] mb-1">
                      Advisory Summary
                    </label>
                    <textarea
                      rows={2}
                      value={editingArticle.triggerWarning.summary}
                      onChange={(e) =>
                        setEditingArticle({
                          ...editingArticle,
                          triggerWarning: {
                            ...editingArticle.triggerWarning,
                            summary: e.target.value,
                          },
                        })
                      }
                      className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-[#9c9588] mb-1">
                      Topics (comma separated)
                    </label>
                    <input
                      type="text"
                      value={topicsInput}
                      onChange={(e) => setTopicsInput(e.target.value)}
                      placeholder="Forced restraints, In-custody assault, Extremist symbols"
                      className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Memory Divergence Metadata */}
            <div className="p-5 bg-[#151413] border border-[#ece6da]/14 space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-[#c59b57]">
                Human Recall vs. System Recall Divergence Box
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[11px] text-[#9c9588] mb-1">
                    Human Memory (Lived Account)
                  </label>
                  <textarea
                    rows={3}
                    value={editingArticle.divergence.humanRecall}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        divergence: {
                          ...editingArticle.divergence,
                          humanRecall: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[11px] text-[#9c9588] mb-1">
                    System Memory (Archived Labels)
                  </label>
                  <textarea
                    rows={3}
                    value={editingArticle.divergence.systemRecall}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        divergence: {
                          ...editingArticle.divergence,
                          systemRecall: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da]"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block font-mono text-[11px] text-[#9c9588] mb-1">
                    Procedural Outcome
                  </label>
                  <input
                    type="text"
                    value={editingArticle.divergence.proceduralOutcome}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        divergence: {
                          ...editingArticle.divergence,
                          proceduralOutcome: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da]"
                  />
                </div>
              </div>
            </div>

            {/* Narrative Sections Editor */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs uppercase tracking-wider text-[#c59b57]">
                  Narrative Sections ({editingArticle.sections.length})
                </p>
                <button
                  type="button"
                  onClick={handleAddSection}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#ece6da]/20 font-mono text-xs text-[#ece6da] hover:border-[#c59b57] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Section
                </button>
              </div>

              {editingArticle.sections.map((section, idx) => (
                <div
                  key={section.id}
                  className="p-5 bg-[#151413] border border-[#ece6da]/14 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[#9c9588]">Section 0{idx + 1}</span>
                    {editingArticle.sections.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveSection(idx)}
                        className="font-mono text-xs text-[#c83e32] hover:underline cursor-pointer"
                      >
                        Remove Section
                      </button>
                    )}
                  </div>

                  <input
                    type="text"
                    value={section.heading}
                    onChange={(e) => handleUpdateSection(idx, { heading: e.target.value })}
                    placeholder="Section heading"
                    className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-display uppercase tracking-wide text-[#ece6da]"
                  />

                  <textarea
                    rows={5}
                    value={section.paragraphs.join('\n\n')}
                    onChange={(e) =>
                      handleUpdateSection(idx, {
                        paragraphs: e.target.value.split(/\n\s*\n/),
                      })
                    }
                    placeholder="Separate paragraphs with a blank line..."
                    className="w-full px-3 py-2.5 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da] leading-relaxed"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={section.pullQuote || ''}
                      onChange={(e) => handleUpdateSection(idx, { pullQuote: e.target.value })}
                      placeholder="Optional pull quote..."
                      className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/16 text-xs font-serif italic text-[#ece6da]"
                    />
                    <input
                      type="text"
                      value={section.marginNote || ''}
                      onChange={(e) => handleUpdateSection(idx, { marginNote: e.target.value })}
                      placeholder="Optional archival margin note..."
                      className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/16 text-xs font-mono text-[#ece6da]"
                    />
                  </div>

                  {/* Inline Media Exhibits (Photos, Diptych Galleries, Videos) */}
                  <div className="pt-4 mt-2 border-t border-[#ece6da]/12 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#c59b57]">
                        Embedded Photos &amp; Videos ({section.media?.length || 0})
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleAddSectionMedia(idx, 'image')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#ece6da]/20 text-[11px] font-mono text-[#ece6da] hover:border-[#c59b57] cursor-pointer"
                        >
                          <ImageIcon className="w-3 h-3" />
                          + Photo
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAddSectionMedia(idx, 'gallery')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#ece6da]/20 text-[11px] font-mono text-[#ece6da] hover:border-[#c59b57] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                          + 2-Photo Gallery
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAddSectionMedia(idx, 'video')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#c59b57]/40 text-[11px] font-mono text-[#c59b57] hover:bg-[#c59b57]/10 cursor-pointer"
                        >
                          <Film className="w-3 h-3" />
                          + Video
                        </button>
                      </div>
                    </div>

                    {section.media && section.media.length > 0 && (
                      <div className="space-y-3">
                        {section.media.map((blk, mIdx) => (
                          <div
                            key={blk.id}
                            className="p-4 bg-[#100f0e] border border-[#ece6da]/12 space-y-3"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono text-[11px] uppercase tracking-wider text-[#d6cfc2]">
                                {blk.type === 'video'
                                  ? 'Video Embed'
                                  : blk.type === 'gallery'
                                    ? '2-Photo Side-by-Side Gallery'
                                    : 'Single Photo Plate'}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleRemoveSectionMedia(idx, mIdx)}
                                className="font-mono text-[11px] text-[#c83e32] hover:underline cursor-pointer"
                              >
                                Remove Exhibit
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                              <input
                                type="text"
                                value={blk.exhibitCode || ''}
                                onChange={(e) =>
                                  handleUpdateSectionMedia(idx, mIdx, {
                                    exhibitCode: e.target.value,
                                  })
                                }
                                placeholder="Exhibit Code (e.g. EXH-012)"
                                className="px-2.5 py-1.5 bg-[#0d0d0c] border border-[#ece6da]/18 text-xs font-mono text-[#ece6da]"
                              />
                              <select
                                value={blk.layout}
                                onChange={(e) =>
                                  handleUpdateSectionMedia(idx, mIdx, {
                                    layout: e.target.value as ArticleMediaBlock['layout'],
                                  })
                                }
                                className="px-2.5 py-1.5 bg-[#0d0d0c] border border-[#ece6da]/18 text-xs font-mono text-[#ece6da]"
                              >
                                <option value="inline">Layout: Reading Column</option>
                                <option value="wide">Layout: Wide Documentary Break</option>
                              </select>
                              {blk.type !== 'video' && (
                                <select
                                  value={blk.frameStyle || 'documentary'}
                                  onChange={(e) =>
                                    handleUpdateSectionMedia(idx, mIdx, {
                                      frameStyle: e.target.value as 'documentary' | 'scrapbook',
                                    })
                                  }
                                  className="px-2.5 py-1.5 bg-[#0d0d0c] border border-[#ece6da]/18 text-xs font-mono text-[#ece6da]"
                                >
                                  <option value="documentary">Frame: Dark Documentary</option>
                                  <option value="scrapbook">Frame: Polaroid Scrapbook</option>
                                </select>
                              )}
                            </div>

                            {/* Primary Source URL / Picker / Upload */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                              <input
                                type="text"
                                value={blk.url}
                                onChange={(e) =>
                                  handleUpdateSectionMedia(idx, mIdx, { url: e.target.value })
                                }
                                placeholder={
                                  blk.type === 'video'
                                    ? 'YouTube, Vimeo, or direct .mp4 URL...'
                                    : 'Image path or uploaded URL...'
                                }
                                className="px-2.5 py-1.5 bg-[#0d0d0c] border border-[#ece6da]/18 text-xs font-mono text-[#ece6da]"
                              />

                              <div className="flex items-center gap-2">
                                {blk.type !== 'video' && (
                                  <select
                                    value={
                                      mediaAssets.some((m) => m.url === blk.url) ? blk.url : ''
                                    }
                                    onChange={(e) =>
                                      e.target.value &&
                                      handleUpdateSectionMedia(idx, mIdx, { url: e.target.value })
                                    }
                                    className="flex-1 px-2.5 py-1.5 bg-[#0d0d0c] border border-[#ece6da]/18 text-xs font-mono text-[#ece6da]"
                                  >
                                    <option value="">Pick archived photo...</option>
                                    {mediaAssets
                                      .filter((m) => m.mediaType !== 'video')
                                      .map((m) => (
                                        <option key={m.id} value={m.url}>
                                          {m.exhibitCode} — {m.title}
                                        </option>
                                      ))}
                                  </select>
                                )}

                                <label className="px-3 py-1.5 bg-[#1b1a18] border border-dashed border-[#ece6da]/30 text-[11px] font-mono text-[#ece6da] hover:border-[#c59b57] cursor-pointer whitespace-nowrap">
                                  {blk.type === 'video' ? 'Upload Video' : 'Upload Photo'}
                                  <input
                                    type="file"
                                    accept={blk.type === 'video' ? 'video/*' : 'image/*'}
                                    className="hidden"
                                    onChange={(e) => {
                                      void handleImageFileUpload(
                                        e,
                                        (url) => handleUpdateSectionMedia(idx, mIdx, { url }),
                                        { inlineImage: true }
                                      );
                                    }}
                                  />
                                </label>
                              </div>
                            </div>

                            <input
                              type="text"
                              value={blk.caption}
                              onChange={(e) =>
                                handleUpdateSectionMedia(idx, mIdx, { caption: e.target.value })
                              }
                              placeholder={
                                blk.type === 'video'
                                  ? 'Video caption and source attribution...'
                                  : 'Primary photo caption...'
                              }
                              className="w-full px-2.5 py-1.5 bg-[#0d0d0c] border border-[#ece6da]/18 text-xs font-serif text-[#ece6da]"
                            />

                            {/* Secondary image fields for 2-photo gallery */}
                            {blk.type === 'gallery' && (
                              <div className="pt-2 border-t border-[#ece6da]/8 space-y-2">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                                  <input
                                    type="text"
                                    value={blk.secondaryUrl || ''}
                                    onChange={(e) =>
                                      handleUpdateSectionMedia(idx, mIdx, {
                                        secondaryUrl: e.target.value,
                                      })
                                    }
                                    placeholder="Second photo URL..."
                                    className="px-2.5 py-1.5 bg-[#0d0d0c] border border-[#ece6da]/18 text-xs font-mono text-[#ece6da]"
                                  />
                                  <select
                                    value={
                                      mediaAssets.some((m) => m.url === blk.secondaryUrl)
                                        ? blk.secondaryUrl || ''
                                        : ''
                                    }
                                    onChange={(e) =>
                                      e.target.value &&
                                      handleUpdateSectionMedia(idx, mIdx, {
                                        secondaryUrl: e.target.value,
                                      })
                                    }
                                    className="px-2.5 py-1.5 bg-[#0d0d0c] border border-[#ece6da]/18 text-xs font-mono text-[#ece6da]"
                                  >
                                    <option value="">Pick second archived photo...</option>
                                    {mediaAssets
                                      .filter((m) => m.mediaType !== 'video')
                                      .map((m) => (
                                        <option key={m.id} value={m.url}>
                                          {m.exhibitCode} — {m.title}
                                        </option>
                                      ))}
                                  </select>
                                </div>
                                <input
                                  type="text"
                                  value={blk.secondaryCaption || ''}
                                  onChange={(e) =>
                                    handleUpdateSectionMedia(idx, mIdx, {
                                      secondaryCaption: e.target.value,
                                    })
                                  }
                                  placeholder="Second photo caption..."
                                  className="w-full px-2.5 py-1.5 bg-[#0d0d0c] border border-[#ece6da]/18 text-xs font-serif text-[#ece6da]"
                                />
                              </div>
                            )}

                            {blk.type !== 'video' && (
                              <label className="inline-flex items-center gap-2 font-mono text-[11px] text-[#b5aea0] cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={Boolean(blk.sensitive)}
                                  onChange={(e) =>
                                    handleUpdateSectionMedia(idx, mIdx, {
                                      sensitive: e.target.checked,
                                    })
                                  }
                                  className="accent-[#c83e32]"
                                />
                                Blur behind sensitive exhibit gate
                              </label>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#ece6da]/12 flex items-center gap-4">
              <button
                type="submit"
                className="px-6 py-3 bg-[#c83e32] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#a93228] transition-colors cursor-pointer"
              >
                Save &amp; Publish to Archive
              </button>
              <button
                type="button"
                onClick={() => setEditingArticle(null)}
                className="px-5 py-3 border border-[#ece6da]/20 font-mono text-xs uppercase tracking-widest text-[#b5aea0] hover:text-[#ece6da] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: SCRAPBOOK IMAGERY & EXHIBITS */}
        {activeTab === 'media' && (
          <div className="space-y-10">
            <form
              onSubmit={handleCreateMediaAsset}
              className="p-6 bg-[#151413] border border-[#ece6da]/14 space-y-4 max-w-3xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs uppercase tracking-wider text-[#c59b57]">
                  Add New Archival Exhibit (Image or Video)
                </p>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setNewMediaType('image')}
                    className={`px-3 py-1 font-mono text-[11px] uppercase cursor-pointer ${
                      newMediaType === 'image'
                        ? 'bg-[#ece6da] text-[#141312] font-semibold'
                        : 'bg-[#0d0d0c] text-[#9c9588] border border-[#ece6da]/18'
                    }`}
                  >
                    Image
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewMediaType('video')}
                    className={`px-3 py-1 font-mono text-[11px] uppercase cursor-pointer ${
                      newMediaType === 'video'
                        ? 'bg-[#c59b57] text-[#141312] font-semibold'
                        : 'bg-[#0d0d0c] text-[#9c9588] border border-[#ece6da]/18'
                    }`}
                  >
                    Video
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={newMediaTitle}
                  onChange={(e) => setNewMediaTitle(e.target.value)}
                  placeholder="Exhibit Title"
                  className="px-3.5 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da]"
                />
                <input
                  type="text"
                  value={newMediaCategory}
                  onChange={(e) => setNewMediaCategory(e.target.value)}
                  placeholder={
                    newMediaType === 'video'
                      ? 'Category (e.g. Testimony, Footage)'
                      : 'Category (e.g. Court Filing, Collage)'
                  }
                  className="px-3.5 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-mono text-[#ece6da]"
                />
              </div>

              <input
                type="text"
                value={newMediaCaption}
                onChange={(e) => setNewMediaCaption(e.target.value)}
                placeholder="Documentary caption and provenance..."
                className="w-full px-3.5 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da]"
              />

              <div className="space-y-3">
                <label className="w-full flex flex-col items-center justify-center gap-2 px-4 py-6 bg-[#0d0d0c] border border-dashed border-[#ece6da]/30 text-center hover:border-[#c59b57] transition-colors cursor-pointer">
                  <Upload className="w-5 h-5 text-[#c59b57]" />
                  <span className="font-mono text-xs uppercase tracking-wider text-[#ece6da]">
                    {newMediaUploading
                      ? 'Uploading file to cloud storage...'
                      : newMediaType === 'video'
                        ? 'Upload Video From Computer or Phone'
                        : 'Upload Image or Animated GIF'}
                  </span>
                  <span className="font-serif text-xs text-[#9c9588]">
                    {newMediaType === 'video'
                      ? 'Videos up to 50 MB upload directly when Firebase Storage is enabled; or paste a YouTube, Vimeo, or .mp4 link below.'
                      : 'Animated GIFs always stay animated. JPG, PNG, WebP, and GIF upload at full quality once Firebase Storage is enabled (GIFs up to ~600 KB also save directly).'}
                  </span>
                  <input
                    type="file"
                    accept={newMediaType === 'video' ? 'video/*' : 'image/*'}
                    className="hidden"
                    onChange={(e) => {
                      void handleImageFileUpload(
                        e,
                        (url) => setNewMediaUrl(url),
                        {
                          onStart: () => setNewMediaUploading(true),
                          onFinish: () => setNewMediaUploading(false),
                          onSummary: (summary, fileName) => {
                            setNewMediaSummary(summary);
                            if (!newMediaTitle.trim()) {
                              setNewMediaTitle(titleFromFilename(fileName));
                            }
                          },
                        }
                      );
                    }}
                  />
                </label>

                {newMediaUrl && newMediaType === 'image' && (
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-3 bg-[#0d0d0c] border border-[#ece6da]/14">
                    <img
                      src={newMediaUrl}
                      alt="Upload preview"
                      referrerPolicy="no-referrer"
                      className="w-28 h-20 object-cover shrink-0 bg-[#151413]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-mono text-[11px] text-[#c59b57]">
                        {newMediaSummary || 'Image selected and ready to save.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setNewMediaUrl('');
                          setNewMediaSummary(null);
                        }}
                        className="mt-1.5 font-mono text-[11px] text-[#9c9588] hover:text-[#c83e32] cursor-pointer"
                      >
                        Remove selected image
                      </button>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-wider text-[#847d70] mb-1">
                    {newMediaType === 'video'
                      ? 'Video Link (YouTube, Vimeo, or direct .mp4)'
                      : 'Optional: Paste an image URL instead of uploading'}
                  </label>
                  <input
                    type="text"
                    value={newMediaUrl.startsWith('data:') ? '' : newMediaUrl}
                    onChange={(e) => {
                      setNewMediaUrl(e.target.value);
                      setNewMediaSummary(null);
                    }}
                    placeholder={
                      newMediaType === 'video'
                        ? 'https://youtube.com/... or https://vimeo.com/...'
                        : newMediaUrl.startsWith('data:')
                          ? 'Image uploaded above — leave blank or paste a link to replace'
                          : 'https://...'
                    }
                    className="w-full px-3.5 py-2 bg-[#0d0d0c] border border-[#ece6da]/16 text-xs font-mono text-[#ece6da]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <label className="inline-flex items-center gap-2 font-mono text-xs text-[#d6cfc2] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newMediaSensitive}
                    onChange={(e) => setNewMediaSensitive(e.target.checked)}
                    className="accent-[#c83e32]"
                  />
                  Mark as sensitive exhibit (blurred until reader reveals)
                </label>

                <button
                  type="submit"
                  disabled={newMediaUploading}
                  className="px-5 py-2.5 bg-[#c83e32] text-white font-mono text-xs uppercase tracking-wider hover:bg-[#a93228] disabled:opacity-60 cursor-pointer"
                >
                  {newMediaUploading ? 'Processing...' : 'Add to Media Archive'}
                </button>
              </div>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mediaAssets.map((asset) => (
                <div
                  key={asset.id}
                  className="bg-[#151413] border border-[#ece6da]/14 overflow-hidden flex flex-col justify-between"
                >
                  <div className="aspect-[16/10] bg-[#0d0d0c] overflow-hidden relative flex items-center justify-center">
                    {asset.mediaType === 'video' ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#191614] to-[#0b0b0a] text-[#c59b57]">
                        <Film className="w-8 h-8 mb-2" />
                        <p className="font-mono text-[11px] uppercase tracking-wider">
                          Video Exhibit
                        </p>
                        <p className="font-mono text-[10px] text-[#9c9588] mt-1 truncate max-w-full px-3">
                          {asset.url}
                        </p>
                      </div>
                    ) : (
                      <img
                        src={asset.url}
                        alt={asset.title}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${asset.sensitive ? 'blur-md brightness-75' : ''}`}
                      />
                    )}
                  </div>
                  <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-[11px] text-[#c59b57]">
                        {asset.exhibitCode} · {asset.category}
                        {asset.mediaType === 'video' ? ' · Video' : ''}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#ece6da] mt-0.5">
                        {asset.title}
                      </h3>
                      <p className="font-serif text-xs text-[#9c9588] mt-1">{asset.caption}</p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-[#ece6da]/10 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onUpdateMedia({ ...asset, sensitive: !asset.sensitive })}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#b5aea0] hover:text-[#ece6da] cursor-pointer"
                      >
                        {asset.sensitive ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5 text-[#c83e32]" />
                            Sensitive Blur: On
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            Sensitive Blur: Off
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteMedia(asset.id)}
                        aria-label={`Remove ${asset.title}`}
                        className="p-1.5 text-[#9c9588] hover:text-[#c83e32] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2B: ORAL-HISTORY CASSETTE TAPES */}
        {activeTab === 'tapes' && (
          <div className="space-y-10">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newTapeTitle.trim()) return;
                const lines = newTapeTranscriptText
                  .split(/\n+/)
                  .map((l) => l.trim())
                  .filter(Boolean);
                const step = lines.length > 0 ? Math.max(8, Math.floor(newTapeDuration / lines.length)) : 15;
                const nextTape: OralHistoryTape = {
                  id: `tape-${Date.now()}`,
                  tapeCode: `TAPE ${String(tapes.length + 1).padStart(2, '0')}`,
                  title: newTapeTitle.trim(),
                  speaker: newTapeSpeaker.trim() || 'Witness',
                  speakerRole: newTapeRole.trim() || 'Audio Testimony',
                  dateLabel: newTapeDate.trim() || new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
                  caseNumber: newTapeCase.trim() || undefined,
                  durationSeconds: Math.max(10, Number(newTapeDuration) || 90),
                  audioUrl: newTapeAudioUrl.trim() || undefined,
                  linkedArticleId: newTapeLinkedArticle || undefined,
                  waveform: generateWaveform(tapes.length + 3.7),
                  transcript: lines.map((text, idx) => ({ time: idx * step, text })),
                  isCustom: true,
                };
                onAddTape(nextTape);
                setNewTapeTitle('');
                setNewTapeCase('');
                setNewTapeDate('');
                setNewTapeAudioUrl('');
                setNewTapeTranscriptText('');
                setSaveMessage(`Added cassette tape "${nextTape.title}" to the oral-history player.`);
              }}
              className="p-6 bg-[#151413] border border-[#ece6da]/14 space-y-4 max-w-3xl"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-[#c59b57]">
                Add Witness Audio Testimonial (Cassette Tape)
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={newTapeTitle}
                  onChange={(e) => setNewTapeTitle(e.target.value)}
                  placeholder="Tape Title"
                  className="px-3.5 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da]"
                />
                <input
                  type="text"
                  value={newTapeSpeaker}
                  onChange={(e) => setNewTapeSpeaker(e.target.value)}
                  placeholder="Speaker Name"
                  className="px-3.5 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-mono text-[#ece6da]"
                />
                <input
                  type="text"
                  value={newTapeRole}
                  onChange={(e) => setNewTapeRole(e.target.value)}
                  placeholder="Speaker Role / Location"
                  className="px-3.5 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newTapeDate}
                    onChange={(e) => setNewTapeDate(e.target.value)}
                    placeholder="Date / Year"
                    className="px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
                  />
                  <input
                    type="number"
                    min={10}
                    max={3600}
                    value={newTapeDuration}
                    onChange={(e) => setNewTapeDuration(Number(e.target.value) || 90)}
                    placeholder="Seconds"
                    className="px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <input
                  type="text"
                  value={newTapeAudioUrl}
                  onChange={(e) => setNewTapeAudioUrl(e.target.value)}
                  placeholder="Optional .mp3 / .wav / .m4a URL..."
                  className="px-3.5 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
                />

                <label className="flex items-center justify-center gap-2 px-3.5 py-2 bg-[#0d0d0c] border border-dashed border-[#ece6da]/30 text-xs font-mono text-[#ece6da] hover:border-[#c59b57] cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  Upload Local Audio File
                  <input
                    type="file"
                    accept="audio/*"
                    className="hidden"
                    onChange={(e) => handleImageFileUpload(e, (url) => setNewTapeAudioUrl(url))}
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={newTapeCase}
                  onChange={(e) => setNewTapeCase(e.target.value)}
                  placeholder="Case Number (optional)"
                  className="px-3.5 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
                />
                <select
                  value={newTapeLinkedArticle}
                  onChange={(e) => setNewTapeLinkedArticle(e.target.value)}
                  className="px-3.5 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
                >
                  <option value="">Link to chapter (optional)...</option>
                  {articles.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.chapterIndex} — {a.title.slice(0, 42)}
                    </option>
                  ))}
                </select>
              </div>

              <textarea
                rows={4}
                value={newTapeTranscriptText}
                onChange={(e) => setNewTapeTranscriptText(e.target.value)}
                placeholder="Paste transcript cues (one line per cue, evenly spaced across the waveform)..."
                className="w-full px-3.5 py-2.5 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da]"
              />

              <button
                type="submit"
                className="px-5 py-2.5 bg-[#c83e32] text-white font-mono text-xs uppercase tracking-wider hover:bg-[#a93228] cursor-pointer"
              >
                Add Cassette to Deck
              </button>
            </form>

            <div className="divide-y divide-[#ece6da]/12 border-y border-[#ece6da]/12">
              {tapes.map((tape) => (
                <div
                  key={tape.id}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-mono text-xs text-[#c59b57] tabular-case">
                      {tape.tapeCode} · {tape.speaker} · {tape.dateLabel} ·{' '}
                      {tape.audioUrl ? 'Recorded Audio' : 'Transcript Sync'}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#ece6da] mt-1">
                      {tape.title}
                    </h3>
                    <p className="font-serif text-xs text-[#9c9588] mt-1">
                      {tape.transcript.length} transcript cues · {tape.durationSeconds}s duration
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteTape(tape.id)}
                    aria-label={`Remove ${tape.title}`}
                    className="p-2 border border-[#ece6da]/16 text-[#9c9588] hover:text-[#c83e32] hover:border-[#c83e32] cursor-pointer self-start sm:self-center"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: MEMORY BANK CURATION */}
        {activeTab === 'memory-bank' && (
          <MemoryBankAdminPanel
            collections={memoryCollections}
            articles={articles}
            mediaAssets={mediaAssets}
            onUpsertCollection={onUpsertCollection}
            onDeleteCollection={onDeleteCollection}
            onOpenCollection={onOpenCollection}
            onMessage={setSaveMessage}
          />
        )}

        {/* TAB: HERO SLIDESHOW CONFIG */}
        {activeTab === 'hero' && (
          <HeroSlideshowAdminPanel
            config={heroSlideshow}
            articles={articles}
            onSave={onUpdateHeroSlideshow}
            onMessage={setSaveMessage}
          />
        )}

        {/* TAB 3: READER COMMENTS MODERATION */}
        {activeTab === 'comments' && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="font-display text-2xl uppercase text-[#ece6da]">
                Reader Notes Moderation Queue
              </h2>

              <div className="flex items-center gap-2" role="tablist">
                {(['all', 'pending', 'approved', 'hidden'] as const).map((status) => (
                  <button
                    key={status}
                    role="tab"
                    aria-selected={commentFilter === status}
                    type="button"
                    onClick={() => setCommentFilter(status)}
                    className={`px-3 py-1.5 font-mono text-xs uppercase tracking-wider cursor-pointer ${
                      commentFilter === status
                        ? 'bg-[#ece6da] text-[#141312] font-semibold'
                        : 'bg-[#151413] text-[#9c9588] border border-[#ece6da]/14'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {filteredComments.length === 0 ? (
              <p className="py-12 text-center font-serif italic text-[#9c9588] border border-[#ece6da]/12">
                No comments in this filter view.
              </p>
            ) : (
              <div className="space-y-4">
                {filteredComments.map((cmt) => {
                  const targetArticle = articles.find((a) => a.id === cmt.articleId);
                  return (
                    <div
                      key={cmt.id}
                      className="p-5 bg-[#151413] border border-[#ece6da]/14 flex flex-col lg:flex-row lg:items-start justify-between gap-4"
                    >
                      <div className="max-w-3xl">
                        <p className="font-mono text-xs text-[#9c9588]">
                          <span className="text-[#ece6da] font-semibold">{cmt.authorName}</span>
                          {cmt.authorRole ? ` · ${cmt.authorRole}` : ''} ·{' '}
                          {new Date(cmt.createdAt).toLocaleDateString()} · Status:{' '}
                          <span
                            className={
                              cmt.status === 'approved'
                                ? 'text-[#c59b57]'
                                : cmt.status === 'pending'
                                  ? 'text-[#c83e32]'
                                  : 'text-[#847d70]'
                            }
                          >
                            {cmt.status.toUpperCase()}
                          </span>
                        </p>
                        {targetArticle && (
                          <p className="font-mono text-[11px] text-[#847d70] mt-1">
                            On: {targetArticle.chapterIndex} — {targetArticle.title}
                          </p>
                        )}
                        <p className="font-serif text-sm sm:text-base text-[#d6cfc2] mt-2.5 leading-relaxed">
                          {cmt.content}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {cmt.status !== 'approved' && (
                          <button
                            type="button"
                            onClick={() => onUpdateCommentStatus(cmt.id, 'approved')}
                            className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#c59b57] text-[#141312] font-mono text-xs font-medium hover:bg-[#d8af6a] cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Approve
                          </button>
                        )}
                        {cmt.status !== 'hidden' && (
                          <button
                            type="button"
                            onClick={() => onUpdateCommentStatus(cmt.id, 'hidden')}
                            className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#ece6da]/18 font-mono text-xs text-[#b5aea0] hover:text-[#ece6da] cursor-pointer"
                          >
                            <EyeOff className="w-3.5 h-3.5" />
                            Hide
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onDeleteComment(cmt.id)}
                          aria-label="Delete comment"
                          className="p-2 border border-[#ece6da]/18 text-[#9c9588] hover:text-[#c83e32] hover:border-[#c83e32] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
