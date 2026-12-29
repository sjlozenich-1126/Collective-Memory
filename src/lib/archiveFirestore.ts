import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  ArchiveArticle,
  HeroSlideshowConfig,
  MediaAsset,
  MemoryBankCollection,
  OralHistoryTape,
  ReaderComment,
} from '../types/archive';
import {
  BOOTSTRAPPED_OWNER_EMAIL,
  OperationType,
  auth,
  db,
  handleFirestoreError,
  sanitizeId,
  stripUndefinedDeep,
} from './firebase';

const MAX_DOC_BYTES = 850_000;

function assertWithinDocLimit(payload: object, label: string) {
  const bytes = new Blob([JSON.stringify(payload)]).size;
  if (bytes > MAX_DOC_BYTES) {
    throw new Error(
      `${label} exceeds the cloud document size limit (~${Math.round(bytes / 1024)} KB). Replace embedded file uploads with hosted URLs.`
    );
  }
}

function clampString(value: string | undefined, maxLen: number): string {
  return (value ?? '').slice(0, maxLen);
}

function requireUid(): string {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Sign in with your authorized Google account before saving to cloud storage.');
  }
  return uid;
}

export async function checkIsAuthorizedAdmin(uid: string, email: string | null, emailVerified: boolean): Promise<boolean> {
  if (!emailVerified) return false;
  if (email && email.toLowerCase() === BOOTSTRAPPED_OWNER_EMAIL.toLowerCase()) {
    return true;
  }
  const path = `admins/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists() && snap.data()?.role === 'admin';
  } catch (error) {
    // Non-admins querying their own missing doc may still return false cleanly
    const msg = error instanceof Error ? error.message.toLowerCase() : '';
    if (msg.includes('permission')) return false;
    handleFirestoreError(error, OperationType.GET, path);
  }
}

function buildArticleDoc(article: ArchiveArticle, uid: string) {
  const safeId = sanitizeId(article.id, 'article');
  const raw: Record<string, unknown> = {
    id: safeId,
    slug: clampString(article.slug || safeId, 160),
    chapterIndex: clampString(article.chapterIndex || 'Dispatch', 80),
    title: clampString(article.title.trim() || 'Untitled Dispatch', 240),
    subtitle: clampString(article.subtitle, 400),
    category: article.category,
    dateLabel: clampString(article.dateLabel || new Date().toISOString().slice(0, 7), 80),
    year: Math.min(2100, Math.max(1900, Math.round(article.year || new Date().getFullYear()))),
    readMinutes: Math.min(180, Math.max(1, Math.round(article.readMinutes || 5))),
    featuredTier: article.featuredTier,
    excerpt: clampString(article.excerpt, 1200),
    coverImage: clampString(article.coverImage, 820_000),
    coverCaption: clampString(article.coverCaption, 600),
    triggerWarning: article.triggerWarning,
    divergence: article.divergence,
    sections:
      article.sections.length > 0
        ? article.sections.slice(0, 40)
        : [{ id: `sec-${Date.now()}`, heading: 'Account', paragraphs: [article.excerpt || ''] }],
    relatedIds: (article.relatedIds || []).slice(0, 20),
    author: clampString(article.author || 'Archive Editor', 120),
    updatedAt: clampString(article.updatedAt || new Date().toISOString().slice(0, 10), 40),
    updatedBy: uid,
    serverUpdatedAt: serverTimestamp(),
  };

  if (article.caseNumber) raw.caseNumber = clampString(article.caseNumber, 80);
  if (typeof article.coverSensitive === 'boolean') raw.coverSensitive = article.coverSensitive;
  if (article.coverVideoUrl) raw.coverVideoUrl = clampString(article.coverVideoUrl, 400_000);
  if (article.coverVideoPoster) raw.coverVideoPoster = clampString(article.coverVideoPoster, 820_000);
  if (article.coverVideoCaption) raw.coverVideoCaption = clampString(article.coverVideoCaption, 600);

  return { safeId, docData: stripUndefinedDeep(raw) };
}

function buildCollectionDoc(collection: MemoryBankCollection, uid: string) {
  const safeId = sanitizeId(collection.id, 'collection');
  const raw: Record<string, unknown> = {
    id: safeId,
    title: clampString(collection.title.trim() || 'Untitled Collection', 200),
    topic: collection.topic,
    dateRange: clampString(collection.dateRange || '2020–2026', 80),
    shortDescription: clampString(collection.shortDescription, 600),
    narrativeIntro: clampString(collection.narrativeIntro, 4000),
    coverType: collection.coverType,
    coverImage: clampString(collection.coverImage, 820_000),
    items: (collection.items || []).slice(0, 60),
    updatedAt: clampString(collection.updatedAt || new Date().toISOString().slice(0, 10), 40),
    updatedBy: uid,
    serverUpdatedAt: serverTimestamp(),
  };

  if (collection.coverVideoUrl) raw.coverVideoUrl = clampString(collection.coverVideoUrl, 400_000);
  if (typeof collection.coverSensitive === 'boolean') raw.coverSensitive = collection.coverSensitive;
  if (collection.linkedArticleId) raw.linkedArticleId = clampString(collection.linkedArticleId, 128);

  return { safeId, docData: stripUndefinedDeep(raw) };
}

function buildTapeDoc(tape: OralHistoryTape, uid: string) {
  const safeId = sanitizeId(tape.id, 'tape');
  const raw: Record<string, unknown> = {
    id: safeId,
    tapeCode: clampString(tape.tapeCode || 'TAPE', 40),
    title: clampString(tape.title.trim() || 'Untitled Tape', 200),
    speaker: clampString(tape.speaker || 'Witness', 120),
    speakerRole: clampString(tape.speakerRole, 160),
    dateLabel: clampString(tape.dateLabel, 80),
    durationSeconds: Math.min(14400, Math.max(1, Math.round(tape.durationSeconds || 60))),
    transcript: (tape.transcript || []).slice(0, 200),
    waveform: (tape.waveform || []).slice(0, 200),
    updatedBy: uid,
    serverUpdatedAt: serverTimestamp(),
  };

  if (tape.caseNumber) raw.caseNumber = clampString(tape.caseNumber, 80);
  if (tape.audioUrl) raw.audioUrl = clampString(tape.audioUrl, 500_000);
  if (tape.linkedArticleId) raw.linkedArticleId = clampString(tape.linkedArticleId, 128);
  if (typeof tape.isCustom === 'boolean') raw.isCustom = tape.isCustom;

  return { safeId, docData: stripUndefinedDeep(raw) };
}

function buildMediaAssetDoc(asset: MediaAsset, uid: string) {
  const safeId = sanitizeId(asset.id, 'media');
  const raw: Record<string, unknown> = {
    id: safeId,
    title: clampString(asset.title.trim() || 'Untitled Exhibit', 200),
    url: clampString(asset.url, 820_000),
    caption: clampString(asset.caption, 600),
    exhibitCode: clampString(asset.exhibitCode || 'EXH', 40),
    sensitive: Boolean(asset.sensitive),
    category: clampString(asset.category || 'Archive', 80),
    addedAt: clampString(asset.addedAt || new Date().toISOString().slice(0, 10), 40),
    updatedBy: uid,
    serverUpdatedAt: serverTimestamp(),
  };

  if (asset.mediaType) raw.mediaType = asset.mediaType;

  return { safeId, docData: stripUndefinedDeep(raw) };
}

function buildHeroDoc(config: HeroSlideshowConfig, uid: string) {
  const raw: Record<string, unknown> = {
    mode: config.mode,
    embedUrl: clampString(config.embedUrl, 2000),
    intervalSeconds: Math.min(60, Math.max(2, Number(config.intervalSeconds) || 6)),
    slides: (config.slides || []).slice(0, 30),
    updatedBy: uid,
    serverUpdatedAt: serverTimestamp(),
  };
  return stripUndefinedDeep(raw);
}

export async function saveArticleRemote(article: ArchiveArticle): Promise<void> {
  const uid = requireUid();
  const { safeId, docData } = buildArticleDoc(article, uid);
  assertWithinDocLimit(docData, `Article "${article.title}"`);
  const path = `articles/${safeId}`;
  try {
    await setDoc(doc(db, 'articles', safeId), docData);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteArticleRemote(articleId: string): Promise<void> {
  const safeId = sanitizeId(articleId, 'article');
  const path = `articles/${safeId}`;
  try {
    await deleteDoc(doc(db, 'articles', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveMemoryCollectionRemote(collection: MemoryBankCollection): Promise<void> {
  const uid = requireUid();
  const { safeId, docData } = buildCollectionDoc(collection, uid);
  assertWithinDocLimit(docData, `Collection "${collection.title}"`);
  const path = `memoryCollections/${safeId}`;
  try {
    await setDoc(doc(db, 'memoryCollections', safeId), docData);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteMemoryCollectionRemote(collectionId: string): Promise<void> {
  const safeId = sanitizeId(collectionId, 'collection');
  const path = `memoryCollections/${safeId}`;
  try {
    await deleteDoc(doc(db, 'memoryCollections', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveTapeRemote(tape: OralHistoryTape): Promise<void> {
  const uid = requireUid();
  const { safeId, docData } = buildTapeDoc(tape, uid);
  assertWithinDocLimit(docData, `Tape "${tape.title}"`);
  const path = `tapes/${safeId}`;
  try {
    await setDoc(doc(db, 'tapes', safeId), docData);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteTapeRemote(tapeId: string): Promise<void> {
  const safeId = sanitizeId(tapeId, 'tape');
  const path = `tapes/${safeId}`;
  try {
    await deleteDoc(doc(db, 'tapes', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveMediaAssetRemote(asset: MediaAsset): Promise<void> {
  const uid = requireUid();
  const { safeId, docData } = buildMediaAssetDoc(asset, uid);
  assertWithinDocLimit(docData, `Media asset "${asset.title}"`);
  const path = `mediaAssets/${safeId}`;
  try {
    await setDoc(doc(db, 'mediaAssets', safeId), docData);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteMediaAssetRemote(assetId: string): Promise<void> {
  const safeId = sanitizeId(assetId, 'media');
  const path = `mediaAssets/${safeId}`;
  try {
    await deleteDoc(doc(db, 'mediaAssets', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveHeroSlideshowRemote(config: HeroSlideshowConfig): Promise<void> {
  const uid = requireUid();
  const docData = buildHeroDoc(config, uid);
  assertWithinDocLimit(docData, 'Hero slideshow');
  const path = 'settings/heroSlideshow';
  try {
    await setDoc(doc(db, 'settings', 'heroSlideshow'), docData);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function createCommentRemote(comment: ReaderComment): Promise<void> {
  const safeId = sanitizeId(comment.id, 'cmt');
  const raw: Record<string, unknown> = {
    id: safeId,
    articleId: sanitizeId(comment.articleId, 'article'),
    authorName: clampString(comment.authorName.trim() || 'Anonymous Reader', 80),
    content: clampString(comment.content.trim(), 2000),
    createdAt: clampString(comment.createdAt || new Date().toISOString(), 40),
    status: comment.status,
    serverCreatedAt: serverTimestamp(),
  };
  if (comment.authorRole?.trim()) {
    raw.authorRole = clampString(comment.authorRole.trim(), 100);
  }
  const path = `comments/${safeId}`;
  try {
    await setDoc(doc(db, 'comments', safeId), stripUndefinedDeep(raw));
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateCommentStatusRemote(
  commentId: string,
  status: ReaderComment['status']
): Promise<void> {
  const safeId = sanitizeId(commentId, 'cmt');
  const path = `comments/${safeId}`;
  try {
    await updateDoc(doc(db, 'comments', safeId), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCommentRemote(commentId: string): Promise<void> {
  const safeId = sanitizeId(commentId, 'cmt');
  const path = `comments/${safeId}`;
  try {
    await deleteDoc(doc(db, 'comments', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function seedStarterArchiveToFirestore(payload: {
  articles: ArchiveArticle[];
  collections: MemoryBankCollection[];
  tapes: OralHistoryTape[];
  mediaAssets: MediaAsset[];
  heroSlideshow: HeroSlideshowConfig;
  comments: ReaderComment[];
}): Promise<number> {
  const uid = requireUid();
  let count = 0;

  // Batch 1: Articles + Hero Slideshow
  const batch1 = writeBatch(db);
  for (const article of payload.articles) {
    const { safeId, docData } = buildArticleDoc(article, uid);
    assertWithinDocLimit(docData, `Article "${article.title}"`);
    batch1.set(doc(db, 'articles', safeId), docData);
    count += 1;
  }
  batch1.set(doc(db, 'settings', 'heroSlideshow'), buildHeroDoc(payload.heroSlideshow, uid));
  count += 1;
  try {
    await batch1.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'articles/batch');
  }

  // Batch 2: Collections + Tapes + Media + Starter Comments
  const batch2 = writeBatch(db);
  for (const col of payload.collections) {
    const { safeId, docData } = buildCollectionDoc(col, uid);
    assertWithinDocLimit(docData, `Collection "${col.title}"`);
    batch2.set(doc(db, 'memoryCollections', safeId), docData);
    count += 1;
  }
  for (const tape of payload.tapes) {
    const { safeId, docData } = buildTapeDoc(tape, uid);
    assertWithinDocLimit(docData, `Tape "${tape.title}"`);
    batch2.set(doc(db, 'tapes', safeId), docData);
    count += 1;
  }
  for (const asset of payload.mediaAssets) {
    const { safeId, docData } = buildMediaAssetDoc(asset, uid);
    assertWithinDocLimit(docData, `Media asset "${asset.title}"`);
    batch2.set(doc(db, 'mediaAssets', safeId), docData);
    count += 1;
  }
  for (const cmt of payload.comments) {
    const safeId = sanitizeId(cmt.id, 'cmt');
    const cmtDoc: Record<string, unknown> = {
      id: safeId,
      articleId: sanitizeId(cmt.articleId, 'article'),
      authorName: clampString(cmt.authorName, 80),
      content: clampString(cmt.content, 2000),
      createdAt: clampString(cmt.createdAt, 40),
      status: cmt.status,
      serverCreatedAt: serverTimestamp(),
    };
    if (cmt.authorRole) cmtDoc.authorRole = clampString(cmt.authorRole, 100);
    batch2.set(doc(db, 'comments', safeId), stripUndefinedDeep(cmtDoc));
    count += 1;
  }
  try {
    await batch2.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'archive/batch');
  }

  return count;
}
