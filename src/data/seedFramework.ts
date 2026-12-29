import {
  CaseDivergenceRow,
  ConflictStage,
  MacroEventRow,
  MediaAsset,
  ReaderComment,
  TimelineEntry,
} from '../types/archive';
import { ARCHIVE_MEDIA_PATHS } from './seedArticles';

export const SEED_TIMELINE: TimelineEntry[] = [
  {
    id: 'tl-1',
    date: 'May 2019',
    year: 2019,
    track: 'public',
    theme: 'Institutional Strain',
    title: 'Harborview Cesium-137 Radiological Breach',
    summary:
      'Contractor slices sealed Cesium-137 capsule inside UW Harborview Research & Training Building, triggering an 18+ month NNSA, WA DOH, and FBI WMD remediation and training effort.',
    linkedArticleId: 'prologue-2019-2020-backdrop',
  },
  {
    id: 'tl-2',
    date: 'Jan – Feb 2020',
    year: 2020,
    track: 'public',
    theme: 'Institutional Strain',
    title: 'First U.S. COVID-19 Case, Kirkland Outbreak & First Death',
    summary:
      'Snohomish County patient isolated in Everett; Life Care Center Kirkland cluster emerges; Governor Jay Inslee declares state of emergency on Feb 29.',
    linkedArticleId: 'prologue-2019-2020-backdrop',
  },
  {
    id: 'tl-3',
    date: 'Feb 2020',
    year: 2020,
    track: 'personal',
    theme: 'Housing & Civil',
    title: 'Pandemic Unemployment Application Filed',
    summary:
      'Narrator applies for Washington pandemic unemployment assistance; claim remains stalled in "pending" for nine months amid ESD system breakdown.',
    linkedArticleId: 'prelude-voices-breach-order',
  },
  {
    id: 'tl-4',
    date: 'Feb 26, 2020',
    year: 2020,
    track: 'public',
    theme: 'Extremism & Militias',
    title: 'FBI & DOJ Arrest Atomwaffen Division Leaders in Redmond',
    summary:
      'Joint Terrorism Task Force arrests Cameron Brandon Shea and charges former WA chapter leader Kaleb Cole over the "Erste Säule" intimidation campaign targeting Seattle journalists.',
    linkedArticleId: 'extremism-militia-surveillance',
    sensitive: true,
  },
  {
    id: 'tl-5',
    date: 'Apr – May 2020',
    year: 2020,
    track: 'public',
    theme: 'Institutional Strain',
    title: '$600M "Scattered Canary" ESD Unemployment Fraud & Payout Freeze',
    summary:
      'International fraud ring siphons over $600M from Washington ESD; state freezes legitimate payouts while an internal ESD employee is later indicted on 20 federal counts.',
    linkedArticleId: 'prologue-2019-2020-backdrop',
  },
  {
    id: 'tl-6',
    date: 'Jun 4 – Jul 1, 2020',
    year: 2020,
    track: 'public',
    theme: 'Extremism & Militias',
    title: 'Omak Armed Militia Patrols, CHAZ/CHOP & Multi-Agency Surveillance',
    summary:
      'Armed Three Percenters line Omak march; SPD evacuates East Precinct June 8; fatal shootings on June 20 and 29 precede July 1 FBI-assisted clearing amid JTTF and Fusion Center operations.',
    linkedArticleId: 'extremism-militia-surveillance',
  },
  {
    id: 'tl-7',
    date: 'Nov 19 – Dec 15, 2020',
    year: 2020,
    track: 'personal',
    theme: 'Arrests & Detention',
    title: 'Assistance Approved, Voices Begin & Unanswered 911 Reports',
    summary:
      'After constituent emails to Sen. Pedersen & Rep. Macri, funds release Nov 28. Account lockouts, harassing voices, and physical tension begin; Dec 6 & 9 police reports refused.',
    linkedArticleId: 'prelude-voices-breach-order',
  },
  {
    id: 'tl-8',
    date: 'Dec 5 – 25, 2020',
    year: 2020,
    track: 'public',
    theme: 'Extremism & Militias',
    title: 'Olympia Capitol Gunfire & Accellion 1.6M Data Breach',
    summary:
      'Armed right/left clashes and shooting on WA Capitol campus Dec 5 & 12; Dec 25 zero-day Accellion breach exposes SSNs of 1.6 million Washington unemployment claimants including the narrator.',
    linkedArticleId: 'prologue-2019-2020-backdrop',
  },
  {
    id: 'tl-9',
    date: 'Jan 6, 2021',
    year: 2021,
    track: 'public',
    theme: 'Extremism & Militias',
    title: 'Six Off-Duty Seattle Police Officers Attend D.C. Rally',
    summary:
      'Largest identified municipal police delegation at the Jan. 6 rally; two officers terminated in Aug 2021 while four names remain sealed in litigation until 2025.',
    linkedArticleId: 'extremism-militia-surveillance',
  },
  {
    id: 'tl-10',
    date: 'Feb 24, 2021',
    year: 2021,
    track: 'personal',
    theme: 'Housing & Civil',
    title: 'Civil Protection Order Filed (Originating Instrument)',
    caseNumber: '21-2-02528-1 SEA',
    summary:
      'Roommate obtains temporary protection order while narrator’s own 911 abuse calls remain unrecorded; deputies order immediate departure from Midvale residence.',
    linkedArticleId: 'prelude-voices-breach-order',
  },
  {
    id: 'tl-11',
    date: 'Mar 7 – 8, 2021',
    year: 2021,
    track: 'personal',
    theme: 'Arrests & Detention',
    title: 'Arrest I — Pulled From Bed & Dismissed Without Complaint',
    caseNumber: '658931',
    summary:
      'SPD officers enter bedroom and arrest narrator for NCO violation. Released next day with no formal complaint filed; dismissed without prejudice.',
    linkedArticleId: 'arrest-1-case-658931',
  },
  {
    id: 'tl-12',
    date: 'Mar 10 – Apr 2021',
    year: 2021,
    track: 'personal',
    theme: 'Arrests & Detention',
    title: 'Arrest II — Military Camouflage Arrest & Harborview Forced Hold',
    caseNumber: '658959',
    summary:
      'Arrested returning for belongings & borrowed $40; charges dismissed March 24, immediately followed by undocumented transfer to Harborview ER, forced injection, leather restraints, and dystonic reactions.',
    linkedArticleId: 'arrest-2-harborview-658959',
    sensitive: true,
  },
  {
    id: 'tl-13',
    date: 'May 15 – 17, 2021',
    year: 2021,
    track: 'personal',
    theme: 'Arrests & Detention',
    title: 'Arrest III — Empty Mailbox & Redacted Evaluation Dismissal',
    caseNumber: '660121',
    summary:
      'Texted to retrieve important mail; flees patrol vehicle in trauma response; case later dismissed referencing redacted 3/22/21 competency evaluation.',
    linkedArticleId: 'arrest-3-case-660121',
  },
  {
    id: 'tl-14',
    date: 'Jul 23, 2021 – Jan 2022',
    year: 2021,
    track: 'personal',
    theme: 'Arrests & Detention',
    title: 'Arrest IV — Unmarked Seizure at Columbia & 4th; Western State Hospital',
    caseNumber: '21-1-04347-2 SEA',
    summary:
      'Stopped under mistaken name "Jonathan Nelson" without Miranda; phone seized without warrant; Nov 22 surprise reroute to Western State Hospital with forced olanzapine justified by 2017 DSHS benefits visit.',
    linkedArticleId: 'arrest-4-western-state',
    sensitive: true,
  },
  {
    id: 'tl-15',
    date: 'Mar 30, 2022',
    year: 2022,
    track: 'personal',
    theme: 'Arrests & Detention',
    title: 'Arrest V — Roommate Consent Overruled in Front Yard',
    caseNumber: '664676',
    summary:
      'Arrested leaving for groceries with roommate who explicitly told officers staying was permitted. Released within 24 hours without attorney or formal complaint.',
    linkedArticleId: 'arrest-5-case-664676',
  },
  {
    id: 'tl-16',
    date: 'Aug 10, 2022 – May 5, 2023',
    year: 2022,
    track: 'personal',
    theme: 'Arrests & Detention',
    title: 'Arrest VI — Secure Hallway Ambush & Ten Months Pretrial Custody',
    caseNumber: '22-1-04242-3 SEA',
    summary:
      'Ambush inside key-fob secure building; restoration order filed before hearing; contaminated jail water, fractured nose from cellmate assault, solitary cell with swastika graffiti; released on time served without trial.',
    linkedArticleId: 'arrest-6-ten-months-solitary',
    sensitive: true,
  },
  {
    id: 'tl-17',
    date: 'Jun 2023 – Jan 7, 2026',
    year: 2025,
    track: 'personal',
    theme: 'Housing & Civil',
    title: 'SCIDpda Bush Hotel Eviction Following KIRO News Interview',
    caseNumber: '25-2-17456-5 SEA',
    summary:
      'Building management refuses Telecare Corp. rent-relief funds and ignores money-order receipts; unlawful detainer filed 8 days after June 3, 2024 KIRO News interview. Writ issued Aug 29, 2025; closed Jan 7, 2026.',
    linkedArticleId: 'eviction-scidpda-bush-hotel',
  },
  {
    id: 'tl-18',
    date: 'Jan 8, 2026',
    year: 2026,
    track: 'personal',
    theme: 'Housing & Civil',
    title: 'Quiet Title Action Filed: Seattle-Bremerton Majorat',
    caseNumber: '26-2-01443-4 SEA',
    summary:
      'Narrator shifts from defendant to petitioner in Shane Lozenich vs. State of Washington before Judge Karen Matson Donohue; civil trial scheduled for January 11, 2027.',
    linkedArticleId: 'quiet-title-2026-reclamation',
  },
];

export const CASE_DIVERGENCE_MATRIX: CaseDivergenceRow[] = [
  {
    caseNumber: '658931',
    period: 'Mar 2021',
    humanMemory:
      'Confusion, trauma, digital stalking. Believed rental agreement conferred rights. No criminal intent. Case dismissed.',
    systemMemory: '"DV suspect." "Arrested for NCO violation." "Detained 24 hrs."',
    statusLabel: 'Dismissed · No Complaint',
    linkedArticleId: 'arrest-1-case-658931',
  },
  {
    caseNumber: '658959',
    period: 'Mar – Apr 2021',
    humanMemory:
      'Trauma, overwhelm, fear. Returned after text; borrowed $40 with permission. Undocumented transfer to Harborview and forced medication.',
    systemMemory: '"Psychiatric subject." "Competency concern." "Mental health flag."',
    statusLabel: 'Dismissed · Forced Hold',
    linkedArticleId: 'arrest-2-harborview-658959',
  },
  {
    caseNumber: '660121',
    period: 'May 2021',
    humanMemory:
      'Invited by text to collect mail; mailbox empty; trauma flight response misread by pursuing officers. Case dismissed.',
    systemMemory: '"Evasion / flight." "Repeat offender." "Pattern indicator."',
    statusLabel: 'Dismissed · Redacted Eval',
    linkedArticleId: 'arrest-3-case-660121',
  },
  {
    caseNumber: '21-1-04347-2 SEA',
    period: 'Jul 2021 – Jan 2022',
    humanMemory:
      'Warrantless stop under wrong name; phone seized; no hearing before 45-day restoration order; forced olanzapine citing 2017 food-stamp visit.',
    systemMemory: '"Felony harassment." "Cyberstalking." "Bomb threat." "Restoration order." "Psychiatric instability."',
    statusLabel: 'Western State · Diverted',
    linkedArticleId: 'arrest-4-western-state',
  },
  {
    caseNumber: '664676',
    period: 'Mar 2022',
    humanMemory:
      'Explicit permission granted by homeowner to stay temporarily; arrested leaving for groceries; no complainant. Dismissed within 24 hours.',
    systemMemory: '"Trespass." "Arrest event." "Risk classification."',
    statusLabel: 'Dismissed · 24 Hours',
    linkedArticleId: 'arrest-5-case-664676',
  },
  {
    caseNumber: '22-1-04342-2 SEA',
    period: '2022',
    humanMemory: 'No warrant, no hearing. Coercion and forced medication cycles. Procedural case collapses.',
    systemMemory: '"Felony defendant." "Restoration order." "Psychiatric instability."',
    statusLabel: 'Procedural Collapse',
    linkedArticleId: 'arrest-6-ten-months-solitary',
  },
  {
    caseNumber: '22-1-04242-3 SEA',
    period: 'Aug 2022 – May 2023',
    humanMemory:
      'Warrantless ambush inside locked building; no Miranda; contaminated water; cellmate assault; solitary confinement; released after 10 months without trial.',
    systemMemory: '"Felony threats against the Governor." "High-risk political threat." "Competency concern." "Long-term detention."',
    statusLabel: 'Time Served · No Trial',
    linkedArticleId: 'arrest-6-ten-months-solitary',
  },
  {
    caseNumber: '25-2-17456-5 SEA',
    period: '2023 – Jan 2026',
    humanMemory:
      'Rent arrears caused by 10-month jail stay; nonprofit funds refused by manager; receipts ignored; served eviction 8 days after KIRO News interview.',
    systemMemory: '"Unlawful detainer." "Tenant in arrears." "Lease violation." "Eviction justified."',
    statusLabel: 'Writ Issued · Closed Jan 2026',
    linkedArticleId: 'eviction-scidpda-bush-hotel',
  },
  {
    caseNumber: '26-2-01443-4 SEA',
    period: 'Jan 2026 – Trial 2027',
    humanMemory:
      'Petition to quiet title over Seattle-Bremerton Majorat; corrective instrument calling for neutral oversight and judicial accountability.',
    systemMemory: '"Unusual jurisdictional claim." "Sovereignty challenge." "Non-standard petitioner." "Administrative anomaly."',
    statusLabel: 'Active · Trial Jan 11, 2027',
    linkedArticleId: 'quiet-title-2026-reclamation',
  },
];

export const MACRO_EVENTS_MATRIX: MacroEventRow[] = [
  {
    event: 'COVID-19 Pandemic',
    period: '2020–2023',
    subjectMemory:
      'Fear, isolation, job loss, illness, confusion, trauma, and evolving meaning ("I didn’t realize how scared I was; I see it differently now").',
    systemMemory:
      'Case counts, emergency mandates, hospital capacity logs, economic datasets, and enforcement records. Rigid and non-interpretive.',
    mediaMemory:
      'Competing narratives over origins, policy success or failure, villains and heroes — constantly rewritten without coherence.',
  },
  {
    event: 'Black Lives Matter Protests',
    period: '2020–2021',
    subjectMemory:
      'Protest, grief, solidarity, fear from crowd-control munitions, community trauma, and personal political awakening.',
    systemMemory:
      'Police incident reports, arrest logs, emergency curfew declarations, Sentinel Event reviews, and $10M civil settlement records.',
    mediaMemory:
      'Highly polarized framing pitting civic uprising against property destruction; coverage varied sharply by outlet.',
  },
  {
    event: 'CHOP / Capitol Hill Protest',
    period: 'June 2020',
    subjectMemory:
      'Community experiment, hope, confusion, fear around perimeter shootings, and intimate proximity to municipal breakdown.',
    systemMemory:
      'SPD East Precinct withdrawal logs, emergency staging directives, FBI informant reports, and July 1 clearing orders.',
    mediaMemory:
      'Binary spectacle swinging between "Summer of Love block party" and "lawless occupied territory."',
  },
  {
    event: 'January 6, 2021',
    period: '2021–2025',
    subjectMemory:
      'Shock, anger, confusion, political trauma, and personal reckoning with institutional fragility.',
    systemMemory:
      'Federal indictments, Capitol Police security logs, Congressional reports, and SPD Office of Police Accountability files.',
    mediaMemory:
      'Deeply divergent political narratives over causes, culpability, and institutional legitimacy that remain contested years later.',
  },
  {
    event: 'Israel / Palestine',
    period: '2023–2024',
    subjectMemory: 'Personal grief, fear, identity conflict, moral distress, and emotional overload.',
    systemMemory:
      'Diplomatic communiqués, casualty registries, international humanitarian law assessments, and institutional policy statements.',
    mediaMemory:
      'Intense global polarization, selective framing, and emotionally charged competing narrative loops.',
  },
];

export const CONFLICT_CYCLE_STAGES: ConflictStage[] = [
  {
    step: 1,
    name: 'Dissonance (Element)',
    role: 'Reactive Signal',
    description:
      'An initial state of tension where an individual’s lived reality clashes directly with institutional records or expectations.',
    caseIllustration:
      'Attempting to report digital compromise, 1.6M Accellion breach exposure, and domestic abuse while police decline to open incident logs.',
  },
  {
    step: 2,
    name: 'Legitimation',
    role: 'Hegemonic Elevation',
    description:
      'The institution establishes its own archive as the sole objective truth — not through facts, but through authority over what counts as fact.',
    caseIllustration:
      'Booking logs, protection-order timestamps, and unverified third-party notes are treated as definitive court baselines.',
  },
  {
    step: 3,
    name: 'Disqualification',
    role: 'Epistemic Erasure',
    description:
      'Lived human memory is stripped of credibility — labeled emotional, distorted, "lacking insight," or symptomatic.',
    caseIllustration:
      'Technologically complex victim complaints and disputed arrests are reframed as "delusional themes" to invoke competency proceedings.',
  },
  {
    step: 4,
    name: 'Mediation (Reactive)',
    role: 'Allosteric Modulator',
    description:
      'A third constructed narrative — media framing or defensive administrative intervention — binds at a separate site and alters how both signals are read.',
    caseIllustration:
      'Local reporting and bureaucratic risk assessments reframe context into public spectacle without engaging the underlying evidence.',
  },
  {
    step: 5,
    name: 'Dissonance (Failure Mode)',
    role: 'Systemic Collapse',
    description:
      'When disqualification, legitimation, and mediation run unchecked, shared reality and procedural transparency collapse entirely.',
    caseIllustration:
      'Ten months of pretrial detention, restoration orders signed prior to hearings, jail assault without prosecution, and release without trial.',
  },
  {
    step: 6,
    name: 'Precedent',
    role: 'Memory as Destiny',
    description:
      'The system converts its past failures into reusable future benchmarks: "Because we recorded you this way, we must act this way again."',
    caseIllustration:
      'Each dismissed arrest justifies the next escalation; 2021–2025 tags shape how the 2026 Quiet Title petition is interpreted.',
  },
  {
    step: 7,
    name: 'Reclamation',
    role: 'Generative Counter-Force',
    description:
      'The subject steps outside passive processing to re-enter history as narrator — archiving failures, subverting tools, and rebuilding coherence.',
    caseIllustration:
      'The Demopocrisy Collective Memory Archive and Case No. 26-2-01443-4 SEA asserting independent narrative and jurisdictional inquiry.',
  },
];

export const ALLOSTERIC_EQUIVALENCE = [
  { narrative: 'Subject Memory', biochemical: 'Primary ligand (authentic lived signal)' },
  { narrative: 'System Memory', biochemical: 'Receptor baseline conformation (institutional archive)' },
  { narrative: 'Media / Narrative Memory', biochemical: 'Allosteric modulator (binds separately, alters signal meaning)' },
  { narrative: 'Competing Memory', biochemical: 'Altered downstream cellular response' },
  { narrative: 'Dissonance', biochemical: 'Signal distortion and interference' },
  { narrative: 'Legitimation', biochemical: 'Stabilization of one institutional conformation as "true"' },
  { narrative: 'Disqualification', biochemical: 'Destabilization and silencing of the subject’s primary signal' },
];

export const SEED_MEDIA_ASSETS: MediaAsset[] = [
  {
    id: 'media-1',
    title: 'VHS Signal Playback Static',
    url: ARCHIVE_MEDIA_PATHS.vhsPlay,
    caption: 'Retro VHS playback scanlines symbolizing the fracture between human recall and archived system playback.',
    exhibitCode: 'EXH-001',
    sensitive: false,
    category: 'Atmospheric',
    addedAt: '2026-02-10',
  },
  {
    id: 'media-2',
    title: 'Wall of Analog CRT Broadcasts',
    url: ARCHIVE_MEDIA_PATHS.crtWall,
    caption: 'Multi-screen broadcast wall representing Media Memory — the narrative-producing organ of institutional hegemony.',
    exhibitCode: 'EXH-002',
    sensitive: false,
    category: 'Media Memory',
    addedAt: '2026-02-12',
  },
  {
    id: 'media-3',
    title: 'Seattle 2020–2021 Scrapbook Assembly',
    url: ARCHIVE_MEDIA_PATHS.seattleCollage,
    caption: 'Collage combining 2020 burning vehicles, Midvale Ave residence, portrait of Shane Lozenich, SPD Jan. 6 anonymity clipping, and extremist exhibit.',
    exhibitCode: 'EXH-003',
    sensitive: true,
    category: 'Scrapbook Collage',
    addedAt: '2026-02-18',
  },
  {
    id: 'media-4',
    title: 'January 6 Capitol Archival Collage',
    url: ARCHIVE_MEDIA_PATHS.capitolCollage,
    caption: 'Polaroid and monochrome archival assembly of January 6, 2021 Capitol grounds confrontations.',
    exhibitCode: 'EXH-004',
    sensitive: false,
    category: 'Scrapbook Collage',
    addedAt: '2026-02-20',
  },
  {
    id: 'media-5',
    title: 'Atomwaffen Division & Extremist Evidence Collage',
    url: ARCHIVE_MEDIA_PATHS.extremistCollage,
    caption: 'Restricted documentary evidence collage documenting Atomwaffen Division propaganda, paramilitary camps, and federal exhibits.',
    exhibitCode: 'EXH-005',
    sensitive: true,
    category: 'Extremism Evidence',
    mediaType: 'image',
    addedAt: '2026-02-24',
  },
  {
    id: 'media-6',
    title: 'North Seattle Residential Street at Night',
    url: ARCHIVE_MEDIA_PATHS.seattleStreetNight,
    caption: 'Rain-slicked North Seattle streetscape evoking the Midvale Ave N corridor under winter lockdown.',
    exhibitCode: 'EXH-006',
    sensitive: false,
    category: 'Documentary Still',
    mediaType: 'image',
    addedAt: '2026-03-01',
  },
  {
    id: 'media-7',
    title: 'Institutional Hospital Corridor',
    url: ARCHIVE_MEDIA_PATHS.harborviewCorridor,
    caption: 'Late-night institutional corridor representing involuntary psychiatric holds and hospital transfers.',
    exhibitCode: 'EXH-007',
    sensitive: false,
    category: 'Documentary Still',
    mediaType: 'image',
    addedAt: '2026-03-02',
  },
  {
    id: 'media-8',
    title: 'Brutalist Detention & Courthouse Exterior',
    url: ARCHIVE_MEDIA_PATHS.countyJailExterior,
    caption: 'Concrete municipal detention architecture under overcast Pacific Northwest dusk.',
    exhibitCode: 'EXH-008',
    sensitive: false,
    category: 'Documentary Still',
    mediaType: 'image',
    addedAt: '2026-03-03',
  },
  {
    id: 'media-9',
    title: 'Downtown Seattle Intersection After Rain',
    url: ARCHIVE_MEDIA_PATHS.downtownIntersection,
    caption: 'Empty downtown corridor at night reflecting the Columbia Street & 4th Avenue seizure.',
    exhibitCode: 'EXH-009',
    sensitive: false,
    category: 'Documentary Still',
    mediaType: 'image',
    addedAt: '2026-03-04',
  },
  {
    id: 'media-10',
    title: 'Archival Case Files & Microcassette Desk',
    url: ARCHIVE_MEDIA_PATHS.caseFilesDesk,
    caption: 'Paper folders, bound court binders, contact strips, and analog voice recorder from the dossier archive.',
    exhibitCode: 'EXH-010',
    sensitive: false,
    category: 'Archival Exhibit',
    mediaType: 'image',
    addedAt: '2026-03-05',
  },
  {
    id: 'media-11',
    title: 'Washington State Capitol Under Storm Clouds',
    url: ARCHIVE_MEDIA_PATHS.olympiaCapitol,
    caption: 'Neoclassical domed capitol building framed behind evergreens during the 2020–2021 political reckoning.',
    exhibitCode: 'EXH-011',
    sensitive: false,
    category: 'Documentary Still',
    mediaType: 'image',
    addedAt: '2026-03-06',
  },
  {
    id: 'media-12',
    title: 'Empty Downtown Seattle — Lockdown Dusk',
    url: ARCHIVE_MEDIA_PATHS.covidEmptySeattle,
    caption: 'Quiet rain-slicked Seattle intersection reflecting early 2020 COVID-19 lockdown stillness.',
    exhibitCode: 'EXH-012',
    sensitive: false,
    category: 'Documentary Still',
    mediaType: 'image',
    addedAt: '2026-03-07',
  },
  {
    id: 'media-13',
    title: 'East Precinct Night Vigil',
    url: ARCHIVE_MEDIA_PATHS.eastPrecinctVigil,
    caption: 'Evening candlelight gathering facing a boarded civic facade during summer 2020.',
    exhibitCode: 'EXH-013',
    sensitive: false,
    category: 'Documentary Still',
    mediaType: 'image',
    addedAt: '2026-03-08',
  },
  {
    id: 'media-14',
    title: 'Broadcast Screens & Broadsheet Stack',
    url: ARCHIVE_MEDIA_PATHS.mediaPropagandaScreens,
    caption: 'Archive screening room contrasting repeating news broadcasts with stacked print headlines.',
    exhibitCode: 'EXH-014',
    sensitive: false,
    category: 'Media & Propaganda',
    mediaType: 'image',
    addedAt: '2026-03-09',
  },
  {
    id: 'media-15',
    title: 'King County Courthouse in Rain',
    url: ARCHIVE_MEDIA_PATHS.kingCountyCourthouse,
    caption: 'Monumental stone courthouse facade under Pacific Northwest clouds at twilight.',
    exhibitCode: 'EXH-015',
    sensitive: false,
    category: 'Documentary Still',
    mediaType: 'image',
    addedAt: '2026-03-10',
  },
];

export const SEED_COMMENTS: ReaderComment[] = [
  {
    id: 'cmt-1',
    articleId: 'prologue-2019-2020-backdrop',
    authorName: 'Maren Lindqvist',
    authorRole: 'Legal Archivist, Pacific Northwest',
    content:
      'Placing the 2019 Harborview Cesium-137 remediation and the December 2020 Accellion breach on the same chronological spine makes the administrative strain in King County immediately legible. Most reporting treats these events as completely unrelated silos.',
    createdAt: '2026-03-18T14:22:00Z',
    status: 'approved',
  },
  {
    id: 'cmt-2',
    articleId: 'arrest-2-harborview-658959',
    authorName: 'Devon Morales',
    authorRole: 'Public Defense Paralegal',
    content:
      'The distinction between a dismissed charge and a surviving database flag is something clients live with every single day. Thank you for documenting the procedural gap between release paperwork and emergency holds so clearly.',
    createdAt: '2026-03-21T09:15:00Z',
    status: 'approved',
  },
  {
    id: 'cmt-3',
    articleId: 'arrest-6-ten-months-solitary',
    authorName: 'Hannah Reyes',
    authorRole: 'Seattle Resident',
    content:
      'Serving ten months pretrial without a trial or conviction while waiting on a state hospital restoration bed is a crisis across Washington courts. The side-by-side Human vs. System Recall framing captures why families feel completely unheard.',
    createdAt: '2026-03-25T19:40:00Z',
    status: 'approved',
  },
  {
    id: 'cmt-4',
    articleId: 'quiet-title-2026-reclamation',
    authorName: 'Anonymous Reader',
    authorRole: 'Community Witness',
    content:
      'Submitting a note for moderation — I also received the 2021 Washington State Auditor Accellion breach letter and had my unemployment frozen for four months in 2020. Would love to see a follow-up dossier on the ESD audit records.',
    createdAt: '2026-03-28T11:05:00Z',
    status: 'pending',
  },
];
