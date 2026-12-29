import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Edit3,
  Eye,
  Film,
  Image as ImageIcon,
  Layers,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { ARCHIVE_MEDIA_PATHS } from '../data/seedArticles';
import { processUploadedMediaFile } from '../lib/mediaUpload';
import {
  ArchiveArticle,
  HeroSlide,
  HeroSlideshowConfig,
  MediaAsset,
  MemoryBankCollection,
  MemoryBankItem,
  MemoryBankTopic,
} from '../types/archive';

const TOPICS: MemoryBankTopic[] = [
  'COVID-19',
  'BLM & CHOP',
  'Extremism',
  'Media & Propaganda',
  'Housing & Courts',
  'Personal Archive',
];

async function uploadOptimizedFile(
  file: File,
  onLoaded: (url: string) => void,
  onNotice?: (msg: string) => void
) {
  try {
    const result = await processUploadedMediaFile(file, { inlineImage: true });
    onLoaded(result.dataUrl);
    if (result.note) {
      onNotice?.(result.note);
    } else if (result.storageType === 'cloud-storage') {
      onNotice?.(`Uploaded "${file.name}" (${result.finalKB} KB ${result.format}) to Cloud Storage at original quality.`);
    } else if (result.originalKB > result.finalKB) {
      onNotice?.(`Optimized "${file.name}" (${result.originalKB} KB → ${result.finalKB} KB ${result.format}) for cloud sync.`);
    }
  } catch (err) {
    onNotice?.(err instanceof Error ? err.message : 'Unable to process selected file.');
  }
}

interface MemoryBankAdminPanelProps {
  collections: MemoryBankCollection[];
  articles: ArchiveArticle[];
  mediaAssets: MediaAsset[];
  onUpsertCollection: (collection: MemoryBankCollection) => void;
  onDeleteCollection: (collectionId: string) => void;
  onOpenCollection: (collectionId: string) => void;
  onMessage: (msg: string) => void;
}

export const MemoryBankAdminPanel: React.FC<MemoryBankAdminPanelProps> = ({
  collections,
  articles,
  mediaAssets,
  onUpsertCollection,
  onDeleteCollection,
  onOpenCollection,
  onMessage,
}) => {
  const [editing, setEditing] = useState<MemoryBankCollection | null>(null);

  const startCreate = () => {
    setEditing({
      id: `mem-${Date.now()}`,
      title: '',
      topic: 'Personal Archive',
      dateRange: String(new Date().getFullYear()),
      shortDescription: '',
      narrativeIntro: '',
      coverType: 'image',
      coverImage: mediaAssets.find((m) => m.mediaType !== 'video')?.url || ARCHIVE_MEDIA_PATHS.covidEmptySeattle,
      coverVideoUrl: '',
      coverSensitive: false,
      linkedArticleId: '',
      items: [],
      updatedAt: new Date().toISOString().slice(0, 10),
    });
  };

  const startEdit = (col: MemoryBankCollection) => {
    setEditing(JSON.parse(JSON.stringify(col)) as MemoryBankCollection);
  };

  const addItem = (type: MemoryBankItem['type']) => {
    if (!editing) return;
    const defaultImg = mediaAssets.find((m) => m.mediaType !== 'video')?.url || ARCHIVE_MEDIA_PATHS.mediaPropagandaScreens;
    const nextItem: MemoryBankItem = {
      id: `mi-${Date.now()}`,
      type,
      title: '',
      dateLabel: '',
      source: '',
      url: type === 'image' ? defaultImg : '',
      posterUrl: type === 'video' ? defaultImg : undefined,
      caption: '',
      body: type === 'narrative' ? '' : undefined,
      pullQuote: type === 'narrative' ? '' : undefined,
      sensitive: false,
      slides: type === 'slideshow' ? [{ url: defaultImg, caption: '' }] : undefined,
    };
    setEditing({ ...editing, items: [...editing.items, nextItem] });
  };

  const updateItem = (idx: number, patch: Partial<MemoryBankItem>) => {
    if (!editing) return;
    const next = [...editing.items];
    next[idx] = { ...next[idx], ...patch };
    setEditing({ ...editing, items: next });
  };

  const moveItem = (idx: number, delta: -1 | 1) => {
    if (!editing) return;
    const target = idx + delta;
    if (target < 0 || target >= editing.items.length) return;
    const next = [...editing.items];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    setEditing({ ...editing, items: next });
  };

  const removeItem = (idx: number) => {
    if (!editing) return;
    setEditing({ ...editing, items: editing.items.filter((_, i) => i !== idx) });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    const payload: MemoryBankCollection = {
      ...editing,
      linkedArticleId: editing.linkedArticleId || undefined,
      coverVideoUrl: editing.coverType === 'video' ? editing.coverVideoUrl?.trim() || undefined : undefined,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    onUpsertCollection(payload);
    onMessage(`Saved Memory Bank collection "${payload.title}".`);
    setEditing(null);
  };

  if (editing) {
    return (
      <form onSubmit={handleSave} className="space-y-8 max-w-4xl">
        <div className="flex items-center justify-between pb-4 border-b border-[#ece6da]/12">
          <h2 className="font-display text-2xl uppercase text-[#ece6da]">
            {collections.some((c) => c.id === editing.id)
              ? 'Edit Memory Bank Collection'
              : 'New Memory Bank Collection'}
          </h2>
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="font-mono text-xs uppercase tracking-wider text-[#9c9588] hover:text-[#ece6da] cursor-pointer"
          >
            Cancel
          </button>
        </div>

        {/* Collection Metadata */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9c9588] mb-1">
              Collection Title
            </label>
            <input
              type="text"
              required
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              placeholder="e.g. COVID-19 & Lockdown Flyers"
              className="w-full px-3.5 py-2.5 bg-[#151413] border border-[#ece6da]/20 text-base font-serif text-[#ece6da]"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9c9588] mb-1">
              Topic
            </label>
            <select
              value={editing.topic}
              onChange={(e) => setEditing({ ...editing, topic: e.target.value as MemoryBankTopic })}
              className="w-full px-3.5 py-2 bg-[#151413] border border-[#ece6da]/20 text-sm font-mono text-[#ece6da]"
            >
              {TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9c9588] mb-1">
              Date Range
            </label>
            <input
              type="text"
              value={editing.dateRange}
              onChange={(e) => setEditing({ ...editing, dateRange: e.target.value })}
              placeholder="e.g. Jan – Jul 2020"
              className="w-full px-3.5 py-2 bg-[#151413] border border-[#ece6da]/20 text-sm font-mono text-[#ece6da]"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9c9588] mb-1">
              Short Gallery Description
            </label>
            <textarea
              rows={2}
              required
              value={editing.shortDescription}
              onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })}
              className="w-full px-3.5 py-2 bg-[#151413] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da]"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block font-mono text-[11px] uppercase tracking-wider text-[#9c9588] mb-1">
              Full-Page Narrative Intro
            </label>
            <textarea
              rows={3}
              value={editing.narrativeIntro}
              onChange={(e) => setEditing({ ...editing, narrativeIntro: e.target.value })}
              className="w-full px-3.5 py-2 bg-[#151413] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da]"
            />
          </div>
        </div>

        {/* Cover Image or Video */}
        <div className="p-5 bg-[#151413] border border-[#ece6da]/14 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[#c59b57]">
              Collection Cover Media
            </p>
            <div className="flex items-center gap-2 font-mono text-xs">
              {(['image', 'video'] as const).map((kind) => (
                <button
                  key={kind}
                  type="button"
                  onClick={() => setEditing({ ...editing, coverType: kind })}
                  className={`px-3 py-1.5 border cursor-pointer capitalize ${
                    editing.coverType === kind
                      ? 'bg-[#ece6da] text-[#141312] border-[#ece6da] font-semibold'
                      : 'border-[#ece6da]/18 text-[#9c9588]'
                  }`}
                >
                  {kind} Cover
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] text-[#9c9588] mb-1">
                Cover Image / Video Poster URL
              </label>
              <input
                type="text"
                value={editing.coverImage}
                onChange={(e) => setEditing({ ...editing, coverImage: e.target.value })}
                className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
              />
            </div>

            <div className="flex items-end">
              <label className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-[#0d0d0c] border border-dashed border-[#ece6da]/30 text-xs font-mono text-[#ece6da] hover:border-[#c59b57] cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                Upload Cover Image
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    e.target.value = '';
                    if (file) void uploadOptimizedFile(file, (url) => setEditing({ ...editing, coverImage: url }), onMessage);
                  }}
                />
              </label>
            </div>
          </div>

          {editing.coverType === 'video' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                value={editing.coverVideoUrl || ''}
                onChange={(e) => setEditing({ ...editing, coverVideoUrl: e.target.value })}
                placeholder="YouTube, Vimeo, or direct .mp4 cover video URL..."
                className="px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
              />
              <label className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0d0d0c] border border-dashed border-[#ece6da]/30 text-xs font-mono text-[#ece6da] hover:border-[#c59b57] cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                Upload Cover Video
                <input
                  type="file"
                  accept="video/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    e.target.value = '';
                    if (file) void uploadOptimizedFile(file, (url) => setEditing({ ...editing, coverVideoUrl: url }), onMessage);
                  }}
                />
              </label>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2 font-mono text-xs text-[#d6cfc2] cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(editing.coverSensitive)}
                onChange={(e) => setEditing({ ...editing, coverSensitive: e.target.checked })}
                className="accent-[#c83e32]"
              />
              Blur cover until viewer previews
            </label>

            <select
              value={editing.linkedArticleId || ''}
              onChange={(e) => setEditing({ ...editing, linkedArticleId: e.target.value })}
              className="px-3 py-1.5 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
            >
              <option value="">Link related chapter (optional)...</option>
              {articles.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.chapterIndex} — {a.title.slice(0, 38)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Collection Items Builder */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[#c59b57]">
              Collection Content Items ({editing.items.length})
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => addItem('image')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#ece6da]/20 font-mono text-xs text-[#ece6da] hover:border-[#c59b57] cursor-pointer"
              >
                <ImageIcon className="w-3.5 h-3.5" /> + Image
              </button>
              <button
                type="button"
                onClick={() => addItem('video')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#ece6da]/20 font-mono text-xs text-[#ece6da] hover:border-[#c59b57] cursor-pointer"
              >
                <Film className="w-3.5 h-3.5" /> + Video
              </button>
              <button
                type="button"
                onClick={() => addItem('slideshow')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#ece6da]/20 font-mono text-xs text-[#ece6da] hover:border-[#c59b57] cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" /> + Slideshow
              </button>
              <button
                type="button"
                onClick={() => addItem('narrative')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#ece6da]/20 font-mono text-xs text-[#ece6da] hover:border-[#c59b57] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> + Narrative
              </button>
            </div>
          </div>

          {editing.items.map((item, idx) => (
            <div key={item.id} className="p-5 bg-[#151413] border border-[#ece6da]/14 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase text-[#c59b57]">
                  {idx + 1}. {item.type}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => moveItem(idx, -1)}
                    aria-label="Move item up"
                    className="p-1 text-[#9c9588] hover:text-[#ece6da] cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(idx, 1)}
                    aria-label="Move item down"
                    className="p-1 text-[#9c9588] hover:text-[#ece6da] cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(idx)}
                    aria-label="Remove item"
                    className="p-1 text-[#9c9588] hover:text-[#c83e32] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) => updateItem(idx, { title: e.target.value })}
                  placeholder="Title"
                  className="md:col-span-2 px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da]"
                />
                <input
                  type="text"
                  value={item.dateLabel || ''}
                  onChange={(e) => updateItem(idx, { dateLabel: e.target.value })}
                  placeholder="Date / Period"
                  className="px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
                />
              </div>

              {(item.type === 'image' || item.type === 'video') && (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={item.url || ''}
                      onChange={(e) => updateItem(idx, { url: e.target.value })}
                      placeholder={
                        item.type === 'video'
                          ? 'YouTube, Vimeo, or direct .mp4 URL...'
                          : 'Image URL or upload local file...'
                      }
                      className="px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
                    />
                    <label className="flex items-center justify-center gap-2 px-3 py-2 bg-[#0d0d0c] border border-dashed border-[#ece6da]/30 text-xs font-mono text-[#ece6da] hover:border-[#c59b57] cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      Upload {item.type === 'video' ? 'Video' : 'Image'}
                      <input
                        type="file"
                        accept={item.type === 'video' ? 'video/*' : 'image/*'}
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          e.target.value = '';
                          if (file) void uploadOptimizedFile(file, (url) => updateItem(idx, { url }), onMessage);
                        }}
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    value={item.caption || ''}
                    onChange={(e) => updateItem(idx, { caption: e.target.value })}
                    placeholder="Caption / context..."
                    className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/16 text-xs font-serif text-[#ece6da]"
                  />
                  {item.type === 'image' && (
                    <label className="inline-flex items-center gap-2 font-mono text-xs text-[#d6cfc2] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(item.sensitive)}
                        onChange={(e) => updateItem(idx, { sensitive: e.target.checked })}
                        className="accent-[#c83e32]"
                      />
                      Sensitive exhibit (blur until revealed)
                    </label>
                  )}
                </div>
              )}

              {item.type === 'narrative' && (
                <div className="space-y-2.5">
                  <textarea
                    rows={3}
                    value={item.body || ''}
                    onChange={(e) => updateItem(idx, { body: e.target.value })}
                    placeholder="Write narrative context or historical note..."
                    className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da]"
                  />
                  <input
                    type="text"
                    value={item.pullQuote || ''}
                    onChange={(e) => updateItem(idx, { pullQuote: e.target.value })}
                    placeholder="Optional pull quote..."
                    className="w-full px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/16 text-xs font-serif italic text-[#ece6da]"
                  />
                </div>
              )}

              {item.type === 'slideshow' && (
                <div className="space-y-2.5">
                  {(item.slides || []).map((slide, sIdx) => (
                    <div key={sIdx} className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                      <input
                        type="text"
                        value={slide.url}
                        onChange={(e) => {
                          const slides = [...(item.slides || [])];
                          slides[sIdx] = { ...slides[sIdx], url: e.target.value };
                          updateItem(idx, { slides });
                        }}
                        placeholder="Slide image URL"
                        className="md:col-span-5 px-2.5 py-1.5 bg-[#0d0d0c] border border-[#ece6da]/18 text-xs font-mono text-[#ece6da]"
                      />
                      <input
                        type="text"
                        value={slide.caption}
                        onChange={(e) => {
                          const slides = [...(item.slides || [])];
                          slides[sIdx] = { ...slides[sIdx], caption: e.target.value };
                          updateItem(idx, { slides });
                        }}
                        placeholder="Slide caption"
                        className="md:col-span-6 px-2.5 py-1.5 bg-[#0d0d0c] border border-[#ece6da]/18 text-xs font-serif text-[#ece6da]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const slides = (item.slides || []).filter((_, i) => i !== sIdx);
                          updateItem(idx, { slides });
                        }}
                        aria-label="Remove slide"
                        className="md:col-span-1 p-1.5 text-[#9c9588] hover:text-[#c83e32] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const defaultImg = mediaAssets.find((m) => m.mediaType !== 'video')?.url || '';
                      updateItem(idx, { slides: [...(item.slides || []), { url: defaultImg, caption: '' }] });
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#ece6da]/20 text-[11px] font-mono text-[#c59b57] cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add Slide
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <button
          type="submit"
          className="px-6 py-3 bg-[#c83e32] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#a93228] cursor-pointer"
        >
          Save Collection
        </button>
      </form>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-2xl uppercase text-[#ece6da]">
            Visual Memory Bank Collections
          </h2>
          <p className="font-serif text-sm text-[#9c9588] mt-1">
            Curate frameless collections of imagery, propaganda references, videos, slideshows, and
            narrative essays.
          </p>
        </div>
        <button
          type="button"
          onClick={startCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#c83e32] text-white font-mono text-xs uppercase tracking-wider hover:bg-[#a93228] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          New Collection
        </button>
      </div>

      <div className="divide-y divide-[#ece6da]/12 border-y border-[#ece6da]/12">
        {collections.map((col) => (
          <div
            key={col.id}
            className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0">
              <img
                src={col.coverImage}
                alt={col.title}
                referrerPolicy="no-referrer"
                className="w-24 aspect-[16/10] object-cover shrink-0 bg-[#0d0d0c]"
              />
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#c59b57] tabular-case">
                  {col.topic} · {col.dateRange} · {col.items.length} items
                </p>
                <h3 className="font-display text-xl font-bold text-[#ece6da] mt-0.5 truncate">
                  {col.title}
                </h3>
                <p className="font-serif text-xs text-[#9c9588] line-clamp-1 mt-0.5">
                  {col.shortDescription}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenCollection(col.id)}
                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#ece6da]/16 font-mono text-xs text-[#ece6da] hover:border-[#c59b57] cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" /> View
              </button>
              <button
                type="button"
                onClick={() => startEdit(col)}
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#ece6da] text-[#141312] font-mono text-xs font-medium hover:bg-white cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit
              </button>
              <button
                type="button"
                onClick={() => onDeleteCollection(col.id)}
                aria-label={`Delete ${col.title}`}
                className="p-2 border border-[#ece6da]/16 text-[#9c9588] hover:text-[#c83e32] hover:border-[#c83e32] cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

interface HeroSlideshowAdminPanelProps {
  config: HeroSlideshowConfig;
  articles: ArchiveArticle[];
  onSave: (config: HeroSlideshowConfig) => void;
  onMessage: (msg: string) => void;
}

export const HeroSlideshowAdminPanel: React.FC<HeroSlideshowAdminPanelProps> = ({
  config,
  articles,
  onSave,
  onMessage,
}) => {
  const [draft, setDraft] = useState<HeroSlideshowConfig>(() =>
    JSON.parse(JSON.stringify(config)) as HeroSlideshowConfig
  );

  const updateSlide = (idx: number, patch: Partial<HeroSlide>) => {
    const slides = [...draft.slides];
    slides[idx] = { ...slides[idx], ...patch };
    setDraft({ ...draft, slides });
  };

  const addSlide = () => {
    setDraft({
      ...draft,
      slides: [
        ...draft.slides,
        {
          id: `hero-${Date.now()}`,
          imageUrl: ARCHIVE_MEDIA_PATHS.caseFilesDesk,
          title: 'New Hero Frame',
          dateLabel: String(new Date().getFullYear()),
          caption: '',
        },
      ],
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onMessage('Updated landing page hero slideshow settings.');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      <div>
        <h2 className="font-display text-2xl uppercase text-[#ece6da]">
          Landing Page Hero Slideshow
        </h2>
        <p className="font-serif text-sm text-[#9c9588] mt-1">
          Use the built-in auto-playing cinematic slideshow or embed an external source (YouTube,
          Vimeo, or a published Google Slides embed URL).
        </p>
      </div>

      <div className="p-5 bg-[#151413] border border-[#ece6da]/14 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          {(['builtin', 'embed'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setDraft({ ...draft, mode })}
              className={`px-4 py-2 font-mono text-xs uppercase tracking-wider border cursor-pointer ${
                draft.mode === mode
                  ? 'bg-[#ece6da] text-[#141312] border-[#ece6da] font-semibold'
                  : 'border-[#ece6da]/18 text-[#9c9588]'
              }`}
            >
              {mode === 'builtin' ? 'Built-in Auto Slideshow' : 'External Embed URL'}
            </button>
          ))}

          {draft.mode === 'builtin' && (
            <label className="ml-auto flex items-center gap-2 font-mono text-xs text-[#b5aea0]">
              Seconds per slide
              <input
                type="number"
                min={3}
                max={20}
                value={draft.intervalSeconds}
                onChange={(e) =>
                  setDraft({ ...draft, intervalSeconds: Math.max(3, Number(e.target.value) || 6) })
                }
                className="w-16 px-2 py-1 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
              />
            </label>
          )}
        </div>

        {draft.mode === 'embed' && (
          <div>
            <label className="block font-mono text-[11px] text-[#9c9588] mb-1">
              External Slideshow or Video Embed URL
            </label>
            <input
              type="text"
              value={draft.embedUrl}
              onChange={(e) => setDraft({ ...draft, embedUrl: e.target.value })}
              placeholder="https://youtube.com/watch?v=... or https://docs.google.com/presentation/.../embed"
              className="w-full px-3.5 py-2.5 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
            />
          </div>
        )}
      </div>

      {draft.mode === 'builtin' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-wider text-[#c59b57]">
              Slides ({draft.slides.length})
            </p>
            <button
              type="button"
              onClick={addSlide}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#ece6da]/20 font-mono text-xs text-[#ece6da] hover:border-[#c59b57] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Slide
            </button>
          </div>

          {draft.slides.map((slide, idx) => (
            <div key={slide.id} className="p-4 bg-[#151413] border border-[#ece6da]/14 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#c59b57]">Slide {idx + 1}</span>
                {draft.slides.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({ ...draft, slides: draft.slides.filter((_, i) => i !== idx) })
                    }
                    className="text-[#9c9588] hover:text-[#c83e32] cursor-pointer"
                    aria-label="Remove slide"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={slide.title}
                  onChange={(e) => updateSlide(idx, { title: e.target.value })}
                  placeholder="Slide title"
                  className="px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-sm font-serif text-[#ece6da]"
                />
                <input
                  type="text"
                  value={slide.dateLabel}
                  onChange={(e) => updateSlide(idx, { dateLabel: e.target.value })}
                  placeholder="Date label"
                  className="px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
                />
                <input
                  type="text"
                  value={slide.imageUrl}
                  onChange={(e) => updateSlide(idx, { imageUrl: e.target.value })}
                  placeholder="Image URL"
                  className="px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
                />
                <input
                  type="text"
                  value={slide.videoUrl || ''}
                  onChange={(e) => updateSlide(idx, { videoUrl: e.target.value })}
                  placeholder="Optional MP4 looping video URL"
                  className="px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/20 text-xs font-mono text-[#ece6da]"
                />
                <input
                  type="text"
                  value={slide.caption}
                  onChange={(e) => updateSlide(idx, { caption: e.target.value })}
                  placeholder="Short one-line caption"
                  className="px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/16 text-xs font-serif text-[#ece6da]"
                />
                <select
                  value={slide.linkedArticleId || ''}
                  onChange={(e) => updateSlide(idx, { linkedArticleId: e.target.value || undefined })}
                  className="px-3 py-2 bg-[#0d0d0c] border border-[#ece6da]/16 text-xs font-mono text-[#ece6da]"
                >
                  <option value="">Link chapter (optional)...</option>
                  {articles.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.chapterIndex} — {a.title.slice(0, 34)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        type="submit"
        className="px-6 py-3 bg-[#c83e32] text-white font-mono text-xs uppercase tracking-widest hover:bg-[#a93228] cursor-pointer"
      >
        Save Hero Slideshow
      </button>
    </form>
  );
};
