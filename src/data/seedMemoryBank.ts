import { HeroSlideshowConfig, MemoryBankCollection } from '../types/archive';
import { ARCHIVE_MEDIA_PATHS } from './seedArticles';

export const SEED_HERO_SLIDESHOW: HeroSlideshowConfig = {
  mode: 'builtin',
  embedUrl: '',
  intervalSeconds: 6,
  slides: [
    {
      id: 'hero-1',
      imageUrl: ARCHIVE_MEDIA_PATHS.covidEmptySeattle,
      title: 'When the City Went Silent',
      dateLabel: 'January – March 2020',
      caption: 'King County becomes the first U.S. epicenter while state systems stall.',
      linkedArticleId: 'prologue-2019-2020-backdrop',
    },
    {
      id: 'hero-2',
      imageUrl: ARCHIVE_MEDIA_PATHS.eastPrecinctVigil,
      title: 'Nights Along the Precinct',
      dateLabel: 'May – July 2020',
      caption: 'Vigils, barricades, and competing national spectacles across Capitol Hill.',
      linkedArticleId: 'extremism-militia-surveillance',
    },
    {
      id: 'hero-3',
      imageUrl: ARCHIVE_MEDIA_PATHS.mediaPropagandaScreens,
      title: 'Two Archives of the Same Year',
      dateLabel: '2020 – 2026',
      caption: 'What television loops and institutional records kept — and what they erased.',
      linkedArticleId: 'prelude-voices-breach-order',
    },
    {
      id: 'hero-4',
      imageUrl: ARCHIVE_MEDIA_PATHS.harborviewCorridor,
      title: 'Behind Closed Doors',
      dateLabel: 'March 2021',
      caption: 'Undocumented transfers, psychiatric holds, and missing release signatures.',
      linkedArticleId: 'arrest-2-harborview-658959',
    },
    {
      id: 'hero-5',
      imageUrl: ARCHIVE_MEDIA_PATHS.countyJailExterior,
      title: 'Ten Months Without a Trial',
      dateLabel: 'August 2022 – May 2023',
      caption: 'Pre-hearing restoration orders and prolonged pretrial detention in Seattle.',
      linkedArticleId: 'arrest-6-ten-months-solitary',
    },
    {
      id: 'hero-6',
      imageUrl: ARCHIVE_MEDIA_PATHS.kingCountyCourthouse,
      title: 'From Defendant to Petitioner',
      dateLabel: 'January 8, 2026',
      caption: 'Quiet Title filed in King County Superior Court to reclaim the written record.',
      linkedArticleId: 'quiet-title-2026-reclamation',
    },
  ],
};

export const SEED_MEMORY_COLLECTIONS: MemoryBankCollection[] = [
  {
    id: 'mem-covid-epicenter',
    title: 'COVID-19 & The First Epicenter',
    topic: 'COVID-19',
    dateRange: 'Jan 2020 – Jan 2021',
    shortDescription:
      'Empty streets, Kirkland outbreak headlines, unemployment freezes, and the 1.6-million-record Accellion breach.',
    narrativeIntro:
      'Before a single arrest occurred in this narrative, collective memory in Washington was already fractured by lockdown directives, competing conspiracy flyers, stalled pandemic relief, and the exposure of personal identity records.',
    coverType: 'image',
    coverImage: ARCHIVE_MEDIA_PATHS.covidEmptySeattle,
    linkedArticleId: 'prologue-2019-2020-backdrop',
    updatedAt: '2026-03-14',
    items: [
      {
        id: 'ci-1',
        type: 'image',
        title: 'Downtown Silence at Dusk',
        dateLabel: 'March 2020',
        source: 'Archival Field Study',
        url: ARCHIVE_MEDIA_PATHS.covidEmptySeattle,
        caption:
          'Following the February 29 emergency declaration, Seattle corridors emptied overnight while emergency systems stretched past capacity.',
      },
      {
        id: 'ci-2',
        type: 'narrative',
        title: 'Nine Months in “Pending”',
        dateLabel: 'Feb – Nov 2020',
        body: 'In February 2020, the narrator filed for pandemic unemployment assistance. After the “Scattered Canary” ring siphoned over $600 million, the state froze legitimate claims. Weeks later, misinformation networks labeled the pandemic a hoax while real households went without rent.',
        pullQuote:
          'Emergency rules compressed months of due process into automated freezes — and left ordinary residents standing inside the gap.',
      },
      {
        id: 'ci-3',
        type: 'slideshow',
        title: 'Institutional Containment Visual Sequence',
        dateLabel: '2019 – 2021',
        slides: [
          {
            url: ARCHIVE_MEDIA_PATHS.harborviewCorridor,
            caption: 'Harborview corridor — overlapping the Cesium-137 remediation and pandemic protocols.',
          },
          {
            url: ARCHIVE_MEDIA_PATHS.caseFilesDesk,
            caption: 'ESD audit packets, constituent letters, and Accellion breach disclosure notices.',
          },
          {
            url: ARCHIVE_MEDIA_PATHS.seattleStreetNight,
            caption: 'Midvale corridor during the winter 2020 account lockouts and unanswered reports.',
          },
        ],
      },
    ],
  },
  {
    id: 'mem-blm-east-precinct',
    title: 'Black Lives Matter & The East Precinct',
    topic: 'BLM & CHOP',
    dateRange: 'May – Jul 2020',
    shortDescription:
      'Candlelight vigils, boarded precincts, national news framing, and the city caught between two narratives.',
    narrativeIntro:
      'In the summer of 2020, Capitol Hill became a mirror projected across television screens nationwide. Depending on which channel played, viewers remembered a neighborhood vigil or a war zone — rarely the ordinary people living beside it.',
    coverType: 'image',
    coverImage: ARCHIVE_MEDIA_PATHS.eastPrecinctVigil,
    linkedArticleId: 'extremism-militia-surveillance',
    updatedAt: '2026-03-14',
    items: [
      {
        id: 'blm-1',
        type: 'image',
        title: 'Evening Vigil Outside the Boarded Facade',
        dateLabel: 'June 2020',
        source: 'Documentary Still',
        url: ARCHIVE_MEDIA_PATHS.eastPrecinctVigil,
        caption:
          'Residents gathered nightly beneath rain and mist after the East Precinct was boarded on June 8, 2020.',
      },
      {
        id: 'blm-2',
        type: 'narrative',
        title: 'Anticipatory Defensiveness & Parallel Surveillance',
        dateLabel: 'June – July 2020',
        body: 'Behind the street footage circulated on cable news, federal and municipal units — including the FBI Joint Terrorism Task Force, the Washington State Fusion Center, and plainclothes Situational Awareness Teams — tracked phones and movements in parallel. The city’s own Sentinel Event Review later documented institutional “anticipatory defensiveness.”',
        pullQuote:
          'When cameras replay the same thirty seconds of smoke a thousand times, the quiet hours vanish from collective memory.',
      },
      {
        id: 'blm-3',
        type: 'image',
        title: 'Downtown Alley After Clearing Order',
        dateLabel: 'July 2020',
        source: 'Field Archive',
        url: ARCHIVE_MEDIA_PATHS.downtownIntersection,
        caption:
          'Rain-washed streets in the aftermath of the July 1 clearing order and months of municipal civil-rights litigation.',
      },
    ],
  },
  {
    id: 'mem-extremism-jan6',
    title: 'Extremism, Militias & Jan. 6',
    topic: 'Extremism',
    dateRange: 'Feb 2020 – Jan 2021',
    shortDescription:
      'Redmond Atomwaffen raids, armed patrols in Omak, Olympia capitol clashes, and Seattle officers in Washington, D.C.',
    narrativeIntro:
      'Contains sensitive archival material documenting extremist propaganda, militia rallies, and the overlap between regional political violence and municipal institutions. Sensitive exhibits remain blurred until you choose to reveal them.',
    coverType: 'image',
    coverImage: ARCHIVE_MEDIA_PATHS.olympiaCapitol,
    linkedArticleId: 'extremism-militia-surveillance',
    updatedAt: '2026-03-14',
    items: [
      {
        id: 'ext-1',
        type: 'image',
        title: 'Overcast Capitol Grounds',
        dateLabel: 'Dec 2020',
        source: 'Documentary Photograph',
        url: ARCHIVE_MEDIA_PATHS.olympiaCapitol,
        caption:
          'Washington State Capitol campus in Olympia, site of armed standoffs and gunfire in December 2020.',
      },
      {
        id: 'ext-2',
        type: 'image',
        title: 'Capitol Breach & Regional Assembly',
        dateLabel: 'Jan 6, 2021',
        source: 'Archived Collage Exhibit',
        url: ARCHIVE_MEDIA_PATHS.capitolCollage,
        caption:
          'Six off-duty Seattle Police Department officers attended the January 6 rally — the largest identified municipal delegation nationwide.',
      },
      {
        id: 'ext-3',
        type: 'image',
        title: 'Extremist Propaganda Study (Sensitive)',
        dateLabel: 'Feb 2020',
        source: 'Restricted Archival Exhibit',
        url: ARCHIVE_MEDIA_PATHS.extremistCollage,
        sensitive: true,
        caption:
          'Historical propaganda reference assembled around the February 2020 Redmond Atomwaffen Division arrests. Click Reveal Exhibit to inspect.',
      },
    ],
  },
  {
    id: 'mem-broadcast-propaganda',
    title: 'Broadcast Framing & Propaganda Loops',
    topic: 'Media & Propaganda',
    dateRange: '2020 – 2025',
    shortDescription:
      'Television loops, sensational chyrons, VHS playback culture, and how repetition manufactures false certainty.',
    narrativeIntro:
      'Propaganda does not always lie in a single sentence; often it edits the frame, repeats the loop, and strips context until an audience remembers the headline instead of the human event.',
    coverType: 'image',
    coverImage: ARCHIVE_MEDIA_PATHS.mediaPropagandaScreens,
    linkedArticleId: 'eviction-scidpda-bush-hotel',
    updatedAt: '2026-03-14',
    items: [
      {
        id: 'med-1',
        type: 'image',
        title: 'Screening Room & Broadsheet Stack',
        dateLabel: '2020 – 2024',
        source: 'Archive Installation',
        url: ARCHIVE_MEDIA_PATHS.mediaPropagandaScreens,
        caption:
          'Side-by-side comparison of broadcast clips and printed headlines collected across Seattle’s major civic controversies.',
      },
      {
        id: 'med-2',
        type: 'slideshow',
        title: 'The Feedback Loop of Spectacle',
        dateLabel: '2020 – 2026',
        slides: [
          {
            url: ARCHIVE_MEDIA_PATHS.crtWall,
            caption: 'Wall of CRT monitors repeating competing fragments of the same protest night.',
          },
          {
            url: ARCHIVE_MEDIA_PATHS.vhsPlay,
            caption: 'Archival playback motif: rewinding the clip before institutional labels hardened.',
          },
          {
            url: ARCHIVE_MEDIA_PATHS.caseFilesDesk,
            caption: 'Public filings contrasted against short-form television news segments.',
          },
        ],
      },
      {
        id: 'med-3',
        type: 'narrative',
        title: 'Eight Days After the Broadcast',
        dateLabel: 'June 2024',
        body: 'On June 3, 2024, an interview about conditions inside the Bush Hotel aired on local television news. Eight days later, unlawful detainer paperwork was initiated — illustrating how stepping briefly into the public frame triggers lasting institutional pushback.',
        pullQuote:
          'Systems don’t forget data. They forget relationships, context, and meaning.',
      },
    ],
  },
  {
    id: 'mem-courts-custody',
    title: 'Custody, Courts & Civic Space',
    topic: 'Housing & Courts',
    dateRange: '2021 – 2026',
    shortDescription:
      'Courthouse steps, jail corridors, docket stacks, and the 2026 transition from defendant to petitioner.',
    narrativeIntro:
      'Nine dockets across five years leave behind granite steps, carbon-copy receipts, and quiet rooms where a single typed label outlasts dismissal. This visual collection gathers the spaces where official memory is authored.',
    coverType: 'image',
    coverImage: ARCHIVE_MEDIA_PATHS.kingCountyCourthouse,
    linkedArticleId: 'quiet-title-2026-reclamation',
    updatedAt: '2026-03-14',
    items: [
      {
        id: 'ct-1',
        type: 'image',
        title: 'King County Courthouse in Winter Rain',
        dateLabel: 'Jan 2026',
        source: 'Architectural Study',
        url: ARCHIVE_MEDIA_PATHS.kingCountyCourthouse,
        caption:
          'Where the January 8, 2026 Quiet Title petition (26-2-01443-4 SEA) shifted the narrator from defendant to petitioner.',
      },
      {
        id: 'ct-2',
        type: 'image',
        title: 'Correctional Facility at Dusk',
        dateLabel: '2022 – 2023',
        source: 'Documentary Still',
        url: ARCHIVE_MEDIA_PATHS.countyJailExterior,
        caption:
          'Exterior study of pretrial confinement during the ten-month wait for a competency restoration bed without trial.',
      },
      {
        id: 'ct-3',
        type: 'image',
        title: 'Seattle Collage Assembly (Sensitive)',
        dateLabel: '2020 – 2026',
        source: 'Personal Archive',
        url: ARCHIVE_MEDIA_PATHS.seattleCollage,
        sensitive: true,
        caption:
          'Personal archive assembly bridging street events, residential records, and municipal reporting. Click Reveal Exhibit to view.',
      },
    ],
  },
];
