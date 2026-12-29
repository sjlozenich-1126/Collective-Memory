export type ArticleCategory =
  | 'Personal Narrative'
  | 'Arrest Dossier'
  | 'Extremism & Militias'
  | 'Institutional Analysis'
  | 'Housing & Civil';

export type MediaBlockLayout = 'inline' | 'wide' | 'split';

export interface ArticleMediaBlock {
  id: string;
  type: 'image' | 'gallery' | 'video';
  layout: MediaBlockLayout;
  url: string;
  secondaryUrl?: string;
  posterUrl?: string;
  caption: string;
  secondaryCaption?: string;
  exhibitCode?: string;
  sensitive?: boolean;
  frameStyle?: 'documentary' | 'scrapbook';
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  pullQuote?: string;
  marginNote?: string;
  media?: ArticleMediaBlock[];
}

export interface MemoryDivergenceNote {
  humanRecall: string;
  systemRecall: string;
  mediaFraming?: string;
  proceduralOutcome: string;
}

export interface TriggerWarningConfig {
  enabled: boolean;
  summary: string;
  topics: string[];
}

export interface ArchiveArticle {
  id: string;
  slug: string;
  chapterIndex: string;
  title: string;
  subtitle: string;
  category: ArticleCategory;
  caseNumber?: string;
  dateLabel: string;
  year: number;
  readMinutes: number;
  featuredTier: 'lead' | 'secondary' | 'archive';
  excerpt: string;
  coverImage: string;
  coverCaption: string;
  coverSensitive?: boolean;
  coverVideoUrl?: string;
  coverVideoPoster?: string;
  coverVideoCaption?: string;
  triggerWarning: TriggerWarningConfig;
  divergence: MemoryDivergenceNote;
  sections: ArticleSection[];
  relatedIds: string[];
  author: string;
  updatedAt: string;
}

export interface ReaderComment {
  id: string;
  articleId: string;
  authorName: string;
  authorRole?: string;
  content: string;
  createdAt: string;
  status: 'approved' | 'pending' | 'hidden';
}

export interface MediaAsset {
  id: string;
  title: string;
  url: string;
  caption: string;
  exhibitCode: string;
  sensitive: boolean;
  category: string;
  mediaType?: 'image' | 'video';
  addedAt: string;
}

export interface TimelineEntry {
  id: string;
  date: string;
  year: number;
  track: 'public' | 'personal';
  theme: 'Institutional Strain' | 'Extremism & Militias' | 'Arrests & Detention' | 'Housing & Civil';
  title: string;
  caseNumber?: string;
  summary: string;
  linkedArticleId?: string;
  sensitive?: boolean;
}

export interface CaseDivergenceRow {
  caseNumber: string;
  period: string;
  humanMemory: string;
  systemMemory: string;
  statusLabel: string;
  linkedArticleId?: string;
}

export interface MacroEventRow {
  event: string;
  period: string;
  subjectMemory: string;
  systemMemory: string;
  mediaMemory: string;
}

export interface ConflictStage {
  step: number;
  name: string;
  role: string;
  description: string;
  caseIllustration: string;
}

export interface ReadingPreferences {
  fontSize: 'standard' | 'large' | 'xlarge';
  paperSurface: 'dark' | 'archival-paper';
  offlineMode: boolean;
}

export type BoardNodeType = 'individual' | 'agency' | 'timeline';

export type BoardThread = 'arrests' | 'extremism' | 'housing' | 'memory';

export interface BoardNode {
  id: string;
  type: BoardNodeType;
  thread: BoardThread;
  title: string;
  subtitle: string;
  summary: string;
  dateOrCase?: string;
  exhibitCode: string;
  image?: string;
  sensitive?: boolean;
  linkedArticleId?: string;
  x: number;
  y: number;
  rotation: number;
  isCustom?: boolean;
}

export interface BoardEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  thread: BoardThread;
  isCustom?: boolean;
}

export interface TapeTranscriptCue {
  time: number;
  text: string;
}

export interface OralHistoryTape {
  id: string;
  tapeCode: string;
  title: string;
  speaker: string;
  speakerRole: string;
  dateLabel: string;
  caseNumber?: string;
  durationSeconds: number;
  audioUrl?: string;
  transcript: TapeTranscriptCue[];
  linkedArticleId?: string;
  waveform: number[];
  isCustom?: boolean;
}

export interface HeroSlide {
  id: string;
  imageUrl: string;
  videoUrl?: string;
  title: string;
  dateLabel: string;
  caption: string;
  linkedArticleId?: string;
}

export interface HeroSlideshowConfig {
  mode: 'builtin' | 'embed';
  embedUrl: string;
  intervalSeconds: number;
  slides: HeroSlide[];
}

export type MemoryBankTopic =
  | 'COVID-19'
  | 'BLM & CHOP'
  | 'Extremism'
  | 'Media & Propaganda'
  | 'Housing & Courts'
  | 'Personal Archive';

export interface MemoryBankSlide {
  url: string;
  caption: string;
}

export interface MemoryBankItem {
  id: string;
  type: 'image' | 'video' | 'slideshow' | 'narrative';
  title: string;
  dateLabel?: string;
  source?: string;
  url?: string;
  posterUrl?: string;
  caption?: string;
  body?: string;
  pullQuote?: string;
  sensitive?: boolean;
  slides?: MemoryBankSlide[];
}

export interface MemoryBankCollection {
  id: string;
  title: string;
  topic: MemoryBankTopic;
  dateRange: string;
  shortDescription: string;
  narrativeIntro: string;
  coverType: 'image' | 'video';
  coverImage: string;
  coverVideoUrl?: string;
  coverSensitive?: boolean;
  linkedArticleId?: string;
  items: MemoryBankItem[];
  updatedAt: string;
}

export type ActiveRoute =
  | { view: 'home' }
  | { view: 'article'; articleId: string }
  | { view: 'timeline' }
  | { view: 'memory-bank'; collectionId?: string }
  | { view: 'framework' }
  | { view: 'saved' }
  | { view: 'admin' };
