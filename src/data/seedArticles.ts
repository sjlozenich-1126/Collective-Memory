import { ArchiveArticle } from '../types/archive';

export const ARCHIVE_MEDIA_PATHS = {
  vhsPlay: '/assets/aistudio/7052d479be89ff28c0f1828c85ac50ec_4bac0372.gif',
  crtWall: '/assets/aistudio/zeg-young-mbe_F4rTxOc-unsplash__1__e92fcb4f.jpg',
  seattleCollage:
    '/assets/aistudio/Vintage_Merry_Christmas_Photo_Collage_Desktop_Wallpaper__1__b8275e93.png',
  capitolCollage:
    '/assets/aistudio/Aesthetic_Vintage_Lifestyle_Photo_Collage_Instagram_Post__13__e1919696.png',
  extremistCollage:
    '/assets/aistudio/Aesthetic_Vintage_Lifestyle_Photo_Collage_Instagram_Post__10__a2fd1f5b.png',
  seattleStreetNight: '/src/assets/images/seattle_rainy_night_street_1798477730186.jpg',
  harborviewCorridor: '/src/assets/images/harborview_corridor_night_1798477730314.jpg',
  countyJailExterior: '/src/assets/images/county_jail_exterior_dusk_1798477732017.jpg',
  downtownIntersection: '/src/assets/images/downtown_seattle_alley_wet_1798477730914.jpg',
  caseFilesDesk: '/src/assets/images/archival_case_files_desk_1798477731609.jpg',
  olympiaCapitol: '/src/assets/images/olympia_capitol_overcast_1798477731933.jpg',
  covidEmptySeattle: '/src/assets/images/covid_empty_seattle_2020_1798514480879.jpg',
  eastPrecinctVigil: '/src/assets/images/east_precinct_night_vigil_1798514479190.jpg',
  mediaPropagandaScreens: '/src/assets/images/media_propaganda_screens_1798514482031.jpg',
  kingCountyCourthouse: '/src/assets/images/king_county_courthouse_rain_1798514482021.jpg',
};

export const SEED_ARTICLES: ArchiveArticle[] = [
  {
    id: 'prologue-2019-2020-backdrop',
    slug: 'caught-between-my-eyes-and-my-memory',
    chapterIndex: 'Prologue',
    title: 'Caught Between My Eyes and My Memory: The 2019–2020 Fracture',
    subtitle:
      'Before the first arrest, King County was already absorbing a Cesium-137 release, the first U.S. COVID-19 epicenter, Atomwaffen raids, $600 million in unemployment fraud, and a 1.6-million-record data breach.',
    category: 'Institutional Analysis',
    dateLabel: 'May 2019 – Jan 2021',
    year: 2020,
    readMinutes: 11,
    featuredTier: 'lead',
    excerpt:
      'It began as an attempt to understand what had happened — not just the truth, but an entire side of the story erased as if it had never occurred. A reality lived and seen, flattened by institutions into alternative facts.',
    coverImage: ARCHIVE_MEDIA_PATHS.seattleCollage,
    coverCaption:
      'Exhibit 01 — Archival scrapbook assembly: 2020 Seattle unrest, portrait of narrator Shane Lozenich, Midvale Ave residence, and reporting on Seattle police officers at the Jan. 6 rally.',
    coverSensitive: true,
    triggerWarning: {
      enabled: true,
      summary:
        'Contains archival references to domestic extremist symbols, civil unrest, fatal shootings during CHOP, and severe psychological distress.',
      topics: ['Extremist imagery in exhibit', 'Civil unrest', 'Fatal shootings', 'Systemic surveillance'],
    },
    divergence: {
      humanRecall:
        'Living inside overlapping civic emergencies: delayed pandemic assistance, exposed personal identity records, nightly street confrontations, and unanswered calls for help.',
      systemRecall:
        'Compartmentalized agency logs — NNSA remediation files, ESD fraud audits, SPD Sentinel Event reviews, and municipal emergency orders treated as isolated incidents.',
      mediaFraming:
        'Polarized national spectacle framing Seattle simultaneously as a "summer of love" and a "lawless autonomous zone," erasing ordinary residents caught inside.',
      proceduralOutcome:
        'Institutional strain normalized emergency shortcuts, setting the baseline atmosphere in which subsequent personal legal encounters unfolded.',
    },
    sections: [
      {
        id: 'reclaiming-erased-side',
        heading: 'Reclaiming the Erased Narrative',
        paragraphs: [
          'It began as an attempt to understand what had happened — not just the truth, but an entire side of the story erased as if it had never occurred. A space I was living in, caught somewhere between my eyes and my memory. A reality I had lived and seen, taken and flattened by the institutions into alternative facts and a narrative of their own.',
          'The regional story that frames this personal account did not begin in 2020. In May 2019, a commercial contractor decommissioning a blood irradiator at the University of Washington’s Harborview Research and Training Building in Seattle improperly used an electric cutter. The saw sliced through the sealed Cesium-137 capsule, releasing radioactive powder and contaminating the building. Multi-agency remediation by the National Nuclear Security Administration, Washington Department of Health, and national laboratories stretched over 18 months into 2020 and beyond.',
          'Cesium-137 is the isotope of greatest concern in radiological dispersal scenarios. While no active dirty-bomb plots occurred in Washington in early 2020, the Joint Investigation Team report released around April 2020 kept radiological response readiness, FBI Weapons of Mass Destruction units, and regional hazmat training permanently in the foreground.',
        ],
        pullQuote:
          'The Past is not just what happened — it is what we remember, what we misremember, and what the system refuses to forget.',
        marginNote:
          'Fig. 1 — Harborview Research & Training Building remediation spanned 18+ months across 2019–2021, overlapping directly with the pandemic response.',
        media: [
          {
            id: 'med-pro-1',
            type: 'image',
            layout: 'wide',
            url: ARCHIVE_MEDIA_PATHS.harborviewCorridor,
            caption:
              'Institutional corridor study evoking the multi-agency containment posture at Harborview during the 2019–2021 Cesium-137 remediation.',
            exhibitCode: 'EXH-007',
            frameStyle: 'documentary',
          },
        ],
      },
      {
        id: 'epicenter-and-strain',
        heading: 'Institutional Strain & The Initial U.S. Epicenter',
        paragraphs: [
          'Washington entered 2020 already carrying deep structural strains. Seattle’s violent crime rate stood at 585 per 100,000 and property crime at 4,496 per 100,000. Roughly 80 percent of Seattle Police Department officers lived outside the city. A 2016 audit had flagged overtime irregularities and unmonitored paper logs while annual overtime still exceeded $30 million. King County Correctional Facility faced chronic understaffing, forced overtime, and frequent 23-hour lockdowns.',
          'In January 2020, the first confirmed COVID-19 case in the United States was diagnosed in a Snohomish County man recently returned from Wuhan and isolated at Providence Regional Medical Center in Everett. By mid-to-late February, a cluster at Life Care Center of Kirkland proved to be the first major U.S. nursing-home outbreak. On February 29, the first confirmed U.S. COVID death was reported in King County. Governor Jay Inslee declared a state of emergency, while extremist networks — including QAnon adherents and Washington State Three Percenters — circulated claims that the pandemic was a hoax.',
        ],
        marginNote:
          'Feb 2020: Narrator applied for pandemic unemployment assistance as economic shutdowns began across King County.',
      },
      {
        id: 'fraud-chop-and-breach',
        heading: 'ESD Collapse, CHOP, and the Accellion Breach',
        paragraphs: [
          'Between March and May 2020, the Employment Security Department fast-tracked unemployment claims under federal pandemic rules. An international cyber-criminal ring known as "Scattered Canary" exploited stolen identity data to siphon more than $600 million from the system. The state froze payouts in mid-May to verify identities, stranding legitimate claimants for months. An internal ESD employee later faced a 20-count federal indictment for misappropriating more than $315,000, and Abidemi Rufai pleaded guilty after using stolen personal data of over 20,000 Americans.',
          'Following the May 25 murder of George Floyd, intense nightly confrontations erupted around Seattle’s East Precinct. On June 8, SPD evacuated and boarded up the precinct; protesters established CHAZ/CHOP across Cal Anderson Park. Fatal shootings on June 20 (Horace Lorenzo Anderson Jr., 19) and June 29 (Antonio Mays Jr., 16) preceded a July 1 clearing order assisted by the FBI. Throughout the unrest, multi-agency surveillance — SPD, FBI Joint Terrorism Task Force, Washington State Fusion Center, plainclothes Situational Awareness Teams, and Mobile Device Forensic Tools — operated in parallel.',
          'On December 25, 2020, hackers exploited a zero-day vulnerability in Accellion file-transfer software used by the Washington State Auditor’s Office. In January 2021, the state disclosed that personal information — including Social Security numbers — of approximately 1.6 million unemployment claimants had been compromised. Among those who received official breach notices was the narrator of this archive.',
        ],
        marginNote:
          'Later federal civil-rights litigation over 2020 crowd-control munitions produced a $10 million settlement; the Seattle OIG Sentinel Event Review documented "anticipatory defensiveness."',
        media: [
          {
            id: 'med-pro-2',
            type: 'gallery',
            layout: 'wide',
            url: ARCHIVE_MEDIA_PATHS.caseFilesDesk,
            secondaryUrl: ARCHIVE_MEDIA_PATHS.crtWall,
            caption: 'Overlapping ESD audits, breach letters, and public record archives.',
            secondaryCaption: 'Broadcast media wall framing competing Seattle unrest narratives.',
            exhibitCode: 'EXH-010',
            frameStyle: 'scrapbook',
          },
        ],
      },
    ],
    relatedIds: ['extremism-militia-surveillance', 'prelude-voices-breach-order', 'arrest-1-case-658931'],
    author: 'Shane Lozenich',
    updatedAt: '2026-03-14',
  },
  {
    id: 'prelude-voices-breach-order',
    slug: 'prelude-voices-breach-and-unfiled-reports',
    chapterIndex: 'Chapter 01',
    title: 'Before the First Arrest: The Breach, The Voices, and the Unfiled 911 Calls',
    subtitle:
      'From November 2020 to February 2021, delayed unemployment funds, compromised accounts, unexplained audio harassment, and deteriorating lockdown living conditions culminated in Civil Protection Order 21-2-02528-1 SEA.',
    category: 'Personal Narrative',
    caseNumber: '21-2-02528-1 SEA',
    dateLabel: 'Nov 2020 – Feb 24, 2021',
    year: 2021,
    readMinutes: 9,
    featuredTier: 'secondary',
    excerpt:
      'After nine months waiting on pandemic assistance, funds arrived on November 28, 2020. That same week, strange messages, locked accounts, and threatening voices began — while repeated calls to 911 produced zero police reports.',
    coverImage: ARCHIVE_MEDIA_PATHS.vhsPlay,
    coverCaption:
      'Exhibit 02 — Analog signal distortion motif: representing the perceptual fracture between lived auditory harassment, digital account compromise, and administrative silence.',
    triggerWarning: {
      enabled: true,
      summary:
        'Discusses domestic conflict, threats of violence, severe sleep deprivation, auditory harassment, and fears concerning child safety.',
      topics: ['Threats of violence', 'Domestic abuse allegations', 'Severe psychological distress'],
    },
    divergence: {
      humanRecall:
        'Three years as a peaceful tenant paying rent; multiple unanswered 911 calls reporting physical abuse and neighborhood harassment; growing fear around compromised accounts and unfamiliar AV frequency gear.',
      systemRecall:
        'Zero police incident reports generated from narrator’s calls; only the roommate’s February 24, 2021 domestic-violence protection petition entered the permanent judicial record.',
      proceduralOutcome:
        'Case 21-2-02528-1 SEA became the originating legal instrument that triggered three municipal arrests and years of compounding institutional labels.',
    },
    sections: [
      {
        id: 'november-escalation',
        heading: 'Nine Months Pending — Then Sudden Rupture',
        paragraphs: [
          'For nearly three years, I had rented a room in a single-family home at 4135 Midvale Ave N owned by a high school orchestra teacher who worked north of Seattle. When COVID closed schools, my roommate began teaching music classes from home. Constant proximity under lockdown eroded our relationship; arguments grew aggressive and controlling.',
          'Since February 2020, my pandemic unemployment claim had sat in "pending" despite a July Saturday callback confirming everything was approved and merely awaited manual release. On November 19, 2020, I wrote to Senator Jamie Pedersen and Representative Nicole Macri asking for constituent assistance. On November 28, 2020, the funds were finally deposited.',
          'Around the exact period of the State Auditor’s Office Accellion breach, I began losing access to my email and Google Drive. Strange social-media and text messages arrived from unknown senders claiming they were watching me, threatening to kill me, and describing my clothing in detail. One message sent through a friend’s profile invited me to his house; when I arrived, he was shocked and confirmed he had never sent it.',
        ],
        marginNote:
          'Constituent correspondence dated Nov 19, 2020 was copied to Sen. Jamie Pedersen, Rep. Frank Chopp, and Rep. Nicole Macri.',
        media: [
          {
            id: 'med-ch1-1',
            type: 'image',
            layout: 'wide',
            url: ARCHIVE_MEDIA_PATHS.seattleStreetNight,
            caption:
              'Rain-slicked North Seattle residential streetscape echoing the winter 2020 lockdown atmosphere along Midvale Ave N.',
            exhibitCode: 'EXH-006',
            frameStyle: 'documentary',
          },
        ],
      },
      {
        id: 'voices-and-unanswered-calls',
        heading: 'Unanswered 911 Calls & The Missing Neighbors',
        paragraphs: [
          'Between November 28 and December 6, 2020, voices began taunting and harassing me — initially sounding like the neighbors next door, heard especially at night or alone in my art studio. The voices made comments about my family and Serbian heritage and delivered threats of gunfire. Severe headaches, sharp pains around the ears and jaw, vibrations, and high-frequency sounds followed.',
          'On December 6, 2020, I called 911 asking to be transferred to the non-emergency line and walked to 8th and Virginia to speak with police in person. They refused to take a report there and instructed me to report from home — the very place I feared for my safety. On December 9, police again refused to respond. On December 15, officers finally checked next door; two strangers I had never seen before answered the door. I left a voicemail at the school the neighbors’ children attended and never heard back.',
          'Meanwhile, my roommate ordered unusual AV equipment — an electrometer, switchboard, and frequency devices — ostensibly for remote music teaching. One night during a debilitating migraine that felt like a shrieking frequency behind my eyes, I ran upstairs and confronted him at the dials. Tensions snapped into physical altercations: he barged into the bathroom while I was showering and bit me when I pushed the door shut; another day an acquaintance of his pulled a knife at the front door. My 911 calls reporting the abuse were never formalized into police reports.',
        ],
        pullQuote:
          'My roommate managed to obtain a protection order against me. Meanwhile, none of my own reports ever materialized into anything official.',
      },
      {
        id: 'originating-instrument',
        heading: 'February 24, 2021: The Originating Instrument',
        paragraphs: [
          'In the last week of February 2021, two King County Sheriff’s deputies arrived at the Midvale house, served protection-order paperwork (Case No. 21-2-02528-1 SEA), and ordered immediate departure. I packed what I could and stayed in a hotel for roughly a week.',
          'With few belongings, mounting exhaustion, and no clear housing plan — and believing my three-year rental agreement with the homeowner still conferred tenant rights — I returned to the house. That return initiated a five-year cascade through municipal jail, Harborview Medical Center, Western State Hospital, and King County Superior Court.',
        ],
        marginNote:
          'Case 21-2-02528-1 SEA remained active for years and underpinned municipal arrests in March 2021, May 2021, and March 2022.',
        media: [
          {
            id: 'med-ch1-2',
            type: 'gallery',
            layout: 'wide',
            url: ARCHIVE_MEDIA_PATHS.caseFilesDesk,
            secondaryUrl: ARCHIVE_MEDIA_PATHS.vhsPlay,
            caption: 'Correspondence, unfiled 911 logs, and constituent outreach notes.',
            secondaryCaption: 'VHS signal static motif: fractured audio and account recall.',
            exhibitCode: 'EXH-001',
            frameStyle: 'scrapbook',
          },
        ],
      },
    ],
    relatedIds: ['prologue-2019-2020-backdrop', 'arrest-1-case-658931', 'arrest-2-harborview-658959'],
    author: 'Shane Lozenich',
    updatedAt: '2026-03-14',
  },
  {
    id: 'arrest-1-case-658931',
    slug: 'arrest-1-case-658931-pulled-from-bed',
    chapterIndex: 'Chapter 02 · Arrest I',
    title: 'Case No. 658931: Pulled From Bed, Dismissed Without Complaint',
    subtitle:
      'On the morning of March 7, 2021, two Seattle Police officers entered a locked bedroom and initiated the first booking record — a case dismissed the next day with no formal complaint filed, yet permanently archived.',
    category: 'Arrest Dossier',
    caseNumber: '658931',
    dateLabel: 'March 7–8, 2021',
    year: 2021,
    readMinutes: 6,
    featuredTier: 'secondary',
    excerpt:
      'City of Seattle vs. Shane Lozenich, Judge Catherine McDowall. One night in King County Jail. No formal complaint filed; dismissed without prejudice. Yet the system permanently indexed "DV suspect."',
    coverImage: ARCHIVE_MEDIA_PATHS.crtWall,
    coverCaption:
      'Exhibit 03 — The institutional archive preserves every booking timestamp even when charges are dismissed without complaint.',
    triggerWarning: {
      enabled: false,
      summary: '',
      topics: [],
    },
    divergence: {
      humanRecall:
        'Confusion, trauma, digital stalking, and belief that a three-year rental agreement conferred rights to retrieve shelter and belongings. No intent to violate an order. Case dismissed.',
      systemRecall:
        '"DV suspect." "Arrested for NCO violation." "Detained 24 hrs." Archived permanently across dispatch and court indexes.',
      proceduralOutcome:
        'Released March 8, 2021; no complaint filed; case dismissed without prejudice — yet the record remained active as risk precedent.',
    },
    sections: [
      {
        id: 'morning-of-march-7',
        heading: 'The Morning of March 7, 2021',
        paragraphs: [
          'On the morning of March 7th, while I was still lying in bed, two Seattle Police Department officers entered my room and arrested me for allegedly violating the temporary no-contact order issued through King County two weeks earlier. They pulled me from bed and handcuffed me on the spot.',
          'I was transported to King County Jail, booked under Case No. 658931 (City of Seattle vs. Shane Lozenich, Judge Catherine McDowall), spent one night in custody, and was released on March 8, 2021. No formal complaint was ever filed against me, and the case was dismissed without prejudice.',
        ],
        marginNote:
          'Docket Record: Case No. 658931 · Arrested 03/07/2021 · Released 03/08/2021 · Charge: Violation of No Contact Order (DV) — No Complaint Filed.',
        media: [
          {
            id: 'med-arr1-1',
            type: 'image',
            layout: 'wide',
            url: ARCHIVE_MEDIA_PATHS.countyJailExterior,
            caption:
              'Pacific Northwest municipal detention exterior at dusk. Case 658931 ended in dismissal without complaint after one night inside.',
            exhibitCode: 'EXH-008',
            frameStyle: 'documentary',
          },
        ],
      },
      {
        id: 'how-dismissal-becomes-precedent',
        heading: 'When Dismissal Does Not Erase the Label',
        paragraphs: [
          'In human experience, a dismissed arrest without a formal complaint means the matter is over — a misunderstanding resolved. In institutional memory, dismissal is merely a secondary status code appended to a permanent event record.',
          'Because the system never forgets an arrest timestamp, every subsequent officer running the name encountered "DV suspect" and "NCO violation" first — stripping away the months of unrecorded 911 calls, the Accellion breach, and the disputed tenancy. Three days later, the second arrest would escalate the classification into psychiatric detention.',
        ],
        pullQuote:
          'If a case is dismissed, the event remains. If a charge is dropped, the record persists. If a person heals, the label stays.',
      },
    ],
    relatedIds: ['prelude-voices-breach-order', 'arrest-2-harborview-658959', 'arrest-3-case-660121'],
    author: 'Shane Lozenich',
    updatedAt: '2026-03-14',
  },
  {
    id: 'arrest-2-harborview-658959',
    slug: 'arrest-2-case-658959-camouflage-and-harborview',
    chapterIndex: 'Chapter 03 · Arrest II',
    title: 'Case No. 658959: Military Camouflage on the Street, Restraints at Harborview',
    subtitle:
      'Three days after release, returning for belongings after a text from the roommate ended in an arrest by officers including one in military camouflage, a detour to an unmarked lot, and an undocumented transfer to Harborview ER.',
    category: 'Arrest Dossier',
    caseNumber: '658959',
    dateLabel: 'March 10 – April 2021',
    year: 2021,
    readMinutes: 12,
    featuredTier: 'secondary',
    excerpt:
      'Charges were dismissed on March 24 without prejudice — yet immediately upon release in street clothes, officers handcuffed the narrator and drove directly across the street to Harborview Hospital for an undocumented hold, forced injection, and leather restraints.',
    coverImage: ARCHIVE_MEDIA_PATHS.vhsPlay,
    coverCaption:
      'Exhibit 04 — Archival tape frame: Case 658959 marks the pivot from municipal misdemeanor enforcement into involuntary psychiatric and medical custody.',
    triggerWarning: {
      enabled: true,
      summary:
        'Detailed first-person account of involuntary medical restraint, forced intramuscular injection, severe dystonic medication spasms, and descriptions of acute sensory harassment.',
      topics: ['Forced medication & restraints', 'Medical trauma', 'Severe dystonic reactions', 'Psychological distress'],
    },
    divergence: {
      humanRecall:
        'Returned after roommate texted asking when belongings would be picked up; borrowed $40 with explicit permission to buy food; arrested a block away; transferred without court paperwork to Harborview and medicated against stated refusal.',
      systemRecall:
        '"Psychiatric subject." "Competency concern." "Mental health flag." Theft & NCO violation charges dismissed via competency referral.',
      proceduralOutcome:
        'Criminal charges dismissed March 24 without prejudice, immediately replaced by involuntary hospitalization, restraints, Haloperidol/Risperdal reactions, and a two-week psychiatric transfer.',
    },
    sections: [
      {
        id: 'swedish-er-and-march-10-return',
        heading: 'March 9 at Swedish ER & The Afternoon of March 10',
        paragraphs: [
          'The night before the arrest, in severe pain and hearing voices, I went to Swedish Hospital’s emergency room. According to my recollection, a physician examined my head with a large magnet, paused and remarked "Here it is — a microchip," refused my request for an X-ray or MRI to verify, and told me to leave.',
          'On the afternoon of March 10, after my former roommate texted asking when I planned to collect my belongings, I walked back to Midvale Ave N. I also knocked next door to check whether my neighbor Toby and her children had returned; a woman who sounded like her but looked entirely different claimed to be Toby. Next door, the back door was unlocked. I called upstairs, spoke briefly with my former roommate, and asked to borrow $40 from his usual cash spot for food since I had just been released from jail two days earlier. He agreed.',
          'Returning from the nearby store a block away, three officers — one dressed in full military camouflage — rounded the corner and immediately handcuffed me. When I produced paperwork believing the order had been lifted upon release, an officer glanced at it, folded it, and handed it back. While searching my backpack, the officer in camouflage spoke with my roommate on the porch. I quietly disclosed the voices and harassment to a female officer, who wrote down a phone number I had heard repeated ("1-800-732-6029, ext. 302") on the palm of her hand and walked away.',
        ],
        marginNote:
          'Before arriving at downtown King County Jail, the transport drove north to an unmarked fenced vehicle lot and held the narrator in an empty single cell for roughly an hour with no explanation.',
        media: [
          {
            id: 'med-arr2-1',
            type: 'gallery',
            layout: 'wide',
            url: ARCHIVE_MEDIA_PATHS.seattleStreetNight,
            secondaryUrl: ARCHIVE_MEDIA_PATHS.caseFilesDesk,
            caption: 'Block surrounding Midvale Ave N on the rainy return for belongings.',
            secondaryCaption: 'Released paperwork presented to arresting officers on March 10.',
            exhibitCode: 'EXH-006',
            frameStyle: 'scrapbook',
          },
        ],
      },
      {
        id: 'competency-bypass-and-harborview-transfer',
        heading: 'March 24: Released in Street Clothes, Handcuffed Across the Street',
        paragraphs: [
          'At court on March 11, I learned Seattle had filed charges for violating a no-contact order and theft over the $40. A stand-in public defender unfamiliar with the case did not challenge the order; instead, they raised competency to stand trial. Having never heard from my assigned defender, I declined to participate in an evaluation on March 19. On March 24, in a hearing I did not attend, the judge dismissed the charges without prejudice and ordered a referral for evaluation.',
          'Later that day I was officially released from jail in my street clothes — yet not permitted to leave. Two officers placed me back in handcuffs, guided me into a windowless metal transport van, and drove directly across the street into Harborview Hospital’s emergency entrance under what they called a "72-hour hold," even though no such order existed in my release paperwork.',
          'Inside the ER, staff and officers argued over who had authorized the hold; during a phone call at the nurse’s station, a court contact named "Marianna" was mentioned. Placed on an uncurtained bed, I was surrounded by staff as a nurse approached with a large syringe. I stated clearly that I felt fine and did not want medication. Officers forcefully held my arms down while the nurse injected an unidentified substance without screening or consent, then locked me inside a converted supply closet with no sink or restroom.',
        ],
        pullQuote:
          'I was officially released from jail and in my street clothes — yet not permitted to leave the facility.',
      },
      {
        id: 'restraints-dystonia-and-neurosyphilis',
        heading: 'Leather Restraints, Dystonic Spasms & Unexplained Psychiatric Transfer',
        paragraphs: [
          'Hours later, staff strapped both arms in leather restraints to bed rails and wheeled me publicly across the main ER floor to an upper ward. A portable chest X-ray noted a dark spot, prompting an MRI with contrast that induced vomiting. Medical staff then administered Haloperidol and Risperdal — triggering severe involuntary dystonic contractions lasting over two hours: limbs twisting, neck locking, violent abdominal spasms, slurred speech, and panic.',
          'Bloodwork the following day indicated neurosyphilis (initial tuberculosis concerns were later ruled out), leading to a seven-day intravenous penicillin course and a lumbar puncture. While medical treatment itself may have been clinically warranted, admission occurred under duress and without voluntary informed consent — and midway through IV antibiotics, I was transferred without explanation to a psychiatric floor for two weeks.',
          'From this point onward, daily experiences of what I experienced as remote electronic or "voice-to-skull" harassment — taunting internal voices, distressing audio, heart-rate drops, and physical pain — intensified. Subsequent outreach to municipal officials, federal agencies, nonprofits, and religious institutions produced dismissal or escalated enforcement.',
        ],
        marginNote:
          'Harborview Medical Center stood at the exact complex still undergoing multi-year federal remediation from the May 2019 Cesium-137 breach.',
        media: [
          {
            id: 'med-arr2-2',
            type: 'image',
            layout: 'wide',
            url: ARCHIVE_MEDIA_PATHS.harborviewCorridor,
            caption:
              'Empty late-night hospital corridor representing the undocumented transfer, forced injection, and two-week psychiatric floor hold.',
            exhibitCode: 'EXH-007',
            frameStyle: 'documentary',
          },
        ],
      },
    ],
    relatedIds: ['arrest-1-case-658931', 'arrest-3-case-660121', 'arrest-4-western-state'],
    author: 'Shane Lozenich',
    updatedAt: '2026-03-14',
  },
  {
    id: 'arrest-3-case-660121',
    slug: 'arrest-3-case-660121-empty-mailbox',
    chapterIndex: 'Chapter 04 · Arrest III',
    title: 'Case No. 660121: An Empty Mailbox, A Trauma Flight Response, and a Redacted Evaluation',
    subtitle:
      'Invited by text to pick up important mail on May 15, 2021, the narrator found an empty mailbox and ran in fear when a patrol car pulled up — a response coded as "evasion" and dismissed via a redacted March 22 evaluation.',
    category: 'Arrest Dossier',
    caseNumber: '660121',
    dateLabel: 'May 15–17, 2021',
    year: 2021,
    readMinutes: 5,
    featuredTier: 'archive',
    excerpt:
      'When a traumatized resident runs from a cruiser that never flashed its lights or ordered a stop, institutional memory logs "evasion / repeat offender" rather than trauma after involuntary hospital restraint.',
    coverImage: ARCHIVE_MEDIA_PATHS.crtWall,
    coverCaption:
      'Exhibit 05 — Pattern consolidation: Case 660121 cited a redacted March 22, 2021 evaluation to dismiss charges while cementing the "repeat offender" tag.',
    triggerWarning: {
      enabled: false,
      summary: '',
      topics: [],
    },
    divergence: {
      humanRecall:
        'Texted by former roommate to collect important mail left in mailbox; found mailbox empty and walked away; fled out of fear from prior traumatic arrests when patrol vehicle shadowed to bus stop.',
      systemRecall:
        '"Evasion / flight." "Repeat offender." "Pattern indicator." Dismissed for competency referencing redacted 3/22/21 evaluation.',
      proceduralOutcome:
        'Two days in county jail; dismissed on competency grounds without examining how police were alerted to an unoccupied house.',
    },
    sections: [
      {
        id: 'empty-mailbox-and-pursuit',
        heading: 'The Text Message & The Pursuit to the Highway',
        paragraphs: [
          'On the afternoon of May 15, 2021, I walked to the former residence after my former roommate texted the night before saying important mail had arrived and would be left in the mailbox. When I arrived, the mailbox was empty. No one answered the front or back doors, so I turned around and headed toward the bus stop.',
          'Blocks away, a police vehicle pulled alongside me and rolled down its window asking if I was alright. Still shaken by the March arrests and Harborview restraints, I walked faster. When the cruiser pulled ahead to block me, I sprinted up the hill to a corner hotel seeking a back exit. Finding none, I ran back toward the highway until two additional patrol cars arrived with lights flashing and placed me in handcuffs.',
          'I explained that the very person holding the protection order had texted me to pick up my mail — and was rarely home — raising the unanswered question of how officers knew I had walked past the mailbox within minutes. Released after two days without speaking to anyone inside, the case was later dismissed on "competency" citing a redacted evaluation dated March 22, 2021 — a date on which I had refused evaluation without counsel.',
        ],
        marginNote:
          'Case No. 660121 demonstrates how prior system classifications transform a human trauma response into "risk" and "flight" metadata.',
        media: [
          {
            id: 'med-arr3-1',
            type: 'image',
            layout: 'wide',
            url: ARCHIVE_MEDIA_PATHS.downtownIntersection,
            caption:
              'Empty night intersection reflecting the pursuit from the mailbox to the highway after two traumatic prior arrests.',
            exhibitCode: 'EXH-009',
            frameStyle: 'documentary',
          },
        ],
      },
    ],
    relatedIds: ['arrest-2-harborview-658959', 'arrest-4-western-state', 'arrest-5-case-664676'],
    author: 'Shane Lozenich',
    updatedAt: '2026-03-14',
  },
  {
    id: 'arrest-4-western-state',
    slug: 'arrest-4-columbia-and-4th-western-state',
    chapterIndex: 'Chapter 05 · Arrest IV',
    title: 'Case No. 21-1-04347-2 SEA: Unmarked Vehicles at Columbia & 4th, and Western State Hospital',
    subtitle:
      'Stopped downtown under another man’s name without Miranda warnings, charged with felony threats and cyberstalking, and diverted to 45-day inpatient restoration citing an August 31 evaluation that never occurred with notice.',
    category: 'Arrest Dossier',
    caseNumber: '21-1-04347-2 SEA',
    dateLabel: 'July 23, 2021 – Jan 2022',
    year: 2021,
    readMinutes: 11,
    featuredTier: 'secondary',
    excerpt:
      'An unrelated older man’s passport photocopy was produced from a curb search; a restoration order signed by Judge Melinda Young lacked defense counsel’s signature; and a 2017 food-stamp office visit was cited to justify 20mg of olanzapine.',
    coverImage: ARCHIVE_MEDIA_PATHS.capitolCollage,
    coverCaption:
      'Exhibit 06 — Archival collage: national institutional tension mirrored in local felony escalation, unmarked seizures, and administrative restoration orders.',
    triggerWarning: {
      enabled: true,
      summary:
        'Covers warrantless seizure, disputed felony allegations, involuntary psychiatric hospitalization, and coerced medication.',
      topics: ['Involuntary hospitalization', 'Forced medication', 'Due-process violations'],
    },
    divergence: {
      humanRecall:
        'Stopped by unmarked vehicles asking for "Jonathan Nelson"; handcuffed before answering; phone logged as evidence without warrant; sent to Western State Hospital on Nov 22 instead of attending court; medicated based on an incomplete 2017 food-stamp visit.',
      systemRecall:
        '"Felony harassment." "Cyberstalking." "Bomb threat." "Restoration order." "Psychiatric instability."',
      proceduralOutcome:
        'Completed restoration early in Jan 2022; pressured into Mental Health Court diversion to avoid risking 18 months in jail; released end of January with no clear written Mental Health Court conditions.',
    },
    sections: [
      {
        id: 'columbia-and-4th',
        heading: 'July 23, 2021: "Are You Jonathan Nelson?"',
        paragraphs: [
          'On the evening of July 23, 2021, walking to a friend’s residence near Columbia Street and 4th Avenue in downtown Seattle, two unmarked vehicles abruptly pulled over. Occupants without visible agency insignia asked if my name was Jonathan Nelson. Before I could finish saying no, several men jumped out, grabbed my arms, removed my backpack, and handcuffed me without explanation or Miranda warnings.',
          'Seated on the curb while my bag was searched, one individual pulled a photocopy of an older man’s passport and Social Security card from his pocket and asked why it had been in my backpack. The pictured man looked nothing like me; I had never seen the document. Still without Miranda warnings, I was driven blocks away to King County Jail.',
          'Only at booking did I learn the charges: felony harassment, telephone harassment, cyberstalking, threats against the Seattle mayor and a detective, misdemeanor violation of a no-contact order, and felony threats to bomb or damage property at UW and Harborview Medical Research Center. My phone was logged into evidence without a warrant shown at the time.',
        ],
        marginNote:
          'Assigned public defender Amy Parker raised competency at the August 10 court appearance rather than contesting probable cause or the warrantless phone seizure.',
        media: [
          {
            id: 'med-arr4-1',
            type: 'image',
            layout: 'wide',
            url: ARCHIVE_MEDIA_PATHS.downtownIntersection,
            caption:
              'Downtown Seattle streetscape evoking the July 23, 2021 unmarked stop near Columbia Street and 4th Avenue.',
            exhibitCode: 'EXH-009',
            frameStyle: 'documentary',
          },
        ],
      },
      {
        id: 'ghost-evaluation-and-reroute',
        heading: 'The August 31 Evaluation & The November 22 Reroute',
        paragraphs: [
          'On September 2, county staff interviewed me for what they assured was a confidential "needs report" that would not be used in my case. A week later, an order signed by Judge Melinda Young arrived in my cell mandating a 45-day inpatient restoration at Western State Hospital — citing a competency evaluation supposedly completed on August 31. No evaluation had occurred with my notice or presence, and no competency hearing date had been provided. Where my attorney’s signature belonged, the document read only "approved on record."',
          'Through slow jail "kites," a release planner informed me on October 22 that Amy Parker had a motion hearing set for October 27 where I might win release — well past the original 14-day transfer deadline. Yet on November 22, when inmates lined up for courthouse transport, officers pulled me out of line and diverted me directly to Western State Hospital.',
        ],
        pullQuote:
          'When I asked the Western State psychiatrist why I was being ordered to take 20mg of olanzapine, he cited a routine, incomplete 2017 DSHS food-stamp appointment.',
      },
      {
        id: 'dshs-crossover-and-diversion',
        heading: 'The 2017 Food-Stamp File & Mental Health Court Pressure',
        paragraphs: [
          'Upon arrival at Western State Hospital, I was administered a COVID booster and ordered onto 20mg of olanzapine. When I asked why, the facility psychiatrist referenced a 2017 DSHS meeting he claimed indicated anxiety — an appointment where I had simply left early due to lack of privacy while applying for food stamps and finished privately with the office manager days later. Because DSHS oversees both public benefits and state psychiatric hospitals, an administrative benefits note was retroactively bridged into forensic restoration.',
          'Released early from restoration in January 2022 and returned to county jail, I wanted to stand trial and speak directly to the judge. Counsel warned a conviction could carry up to 18 months and advised shifting the case into an 18-month Mental Health Court program to secure release. By late January I walked out of jail — yet my release documents contained no formal order assigning Mental Health Court conditions.',
        ],
        media: [
          {
            id: 'med-arr4-2',
            type: 'gallery',
            layout: 'wide',
            url: ARCHIVE_MEDIA_PATHS.harborviewCorridor,
            secondaryUrl: ARCHIVE_MEDIA_PATHS.caseFilesDesk,
            caption: 'Forensic restoration ward corridor atmosphere.',
            secondaryCaption: 'Cross-agency DSHS records linking benefits to court orders.',
            exhibitCode: 'EXH-007',
            frameStyle: 'scrapbook',
          },
        ],
      },
    ],
    relatedIds: ['arrest-3-case-660121', 'arrest-5-case-664676', 'arrest-6-ten-months-solitary'],
    author: 'Shane Lozenich',
    updatedAt: '2026-03-14',
  },
  {
    id: 'arrest-5-case-664676',
    slug: 'arrest-5-case-664676-consent-overruled',
    chapterIndex: 'Chapter 06 · Arrest V',
    title: 'Case No. 664676: When Human Consent Is Overruled by Paperwork',
    subtitle:
      'On March 30, 2022, walking to the grocery store alongside the former roommate who had invited him to stay temporarily, waiting officers ignored the roommate’s explicit consent.',
    category: 'Arrest Dossier',
    caseNumber: '664676',
    dateLabel: 'March 30–31, 2022',
    year: 2022,
    readMinutes: 4,
    featuredTier: 'archive',
    excerpt:
      'Brian told the officers directly that it was okay for Shane to stay there. Their reply encapsulated Demopocrisy in seven words: "It wasn’t his decision to make."',
    coverImage: ARCHIVE_MEDIA_PATHS.crtWall,
    coverCaption:
      'Exhibit 07 — Procedural rigidity over lived reality: Case 664676 dismissed within 24 hours without counsel or complaint.',
    triggerWarning: {
      enabled: false,
      summary: '',
      topics: [],
    },
    divergence: {
      humanRecall:
        'Nowhere to go after January release; former roommate agreed to temporary stay while saving for a new apartment; walking together to buy dinner when intercepted in the front yard.',
      systemRecall: '"Trespass." "Arrest event." "Risk classification."',
      proceduralOutcome:
        'One night in county jail; no attorney appointed; no formal complaint filed; dismissed within 24 hours.',
    },
    sections: [
      {
        id: 'front-yard-interception',
        heading: 'March 30, 2022: The Front Yard Interception',
        paragraphs: [
          'Released in January 2022 with nowhere to stay, I temporarily returned to my former residence with Brian’s explicit agreement so I could save money for an apartment of my own. On March 30, we exited the back door together to walk to the grocery store for dinner.',
          'Waiting in the front yard were two police officers who immediately placed me in handcuffs for violating the active protection order. Brian stepped forward and told them directly that I had his permission to stay there. The officers replied that it was not his decision to make — the court order was what mattered.',
          'I spent one night in county jail and was released the following day. No attorney was appointed, and no formal complaint was filed. Afterward, I stayed with a friend until securing my own lease downtown — where, four months later, the longest detention of all would begin.',
        ],
        media: [
          {
            id: 'med-arr5-1',
            type: 'image',
            layout: 'inline',
            url: ARCHIVE_MEDIA_PATHS.seattleStreetNight,
            caption: 'Residential street corridor where consent was overruled by standing paperwork.',
            exhibitCode: 'EXH-006',
            frameStyle: 'scrapbook',
          },
        ],
      },
    ],
    relatedIds: ['arrest-4-western-state', 'arrest-6-ten-months-solitary', 'eviction-scidpda-bush-hotel'],
    author: 'Shane Lozenich',
    updatedAt: '2026-03-14',
  },
  {
    id: 'arrest-6-ten-months-solitary',
    slug: 'arrest-6-hallway-ambush-ten-months-custody',
    chapterIndex: 'Chapter 07 · Arrest VI',
    title: 'Case No. 22-1-04242-3 SEA: The Hallway Ambush, Ten Months in Custody, and Solitary',
    subtitle:
      'Ambush inside a key-fob and hard-key secure apartment building on August 10, 2022 led to ten months of pretrial detention, contaminated jail water, an unprosecuted cellmate assault, and solitary confinement in a swastika-marked cell.',
    category: 'Arrest Dossier',
    caseNumber: '22-1-04242-3 SEA',
    dateLabel: 'Aug 10, 2022 – May 5, 2023',
    year: 2022,
    readMinutes: 13,
    featuredTier: 'lead',
    excerpt:
      'Released on May 5, 2023 after credit for time served — serving a full ten-month sentence without trial, conviction, or plea deal, while losing employment and housing in the process.',
    coverImage: ARCHIVE_MEDIA_PATHS.seattleCollage,
    coverCaption:
      'Exhibit 08 — Visual archive of 2020–2023 King County institutional failures, jail custody, and compounding housing collapse.',
    coverSensitive: true,
    triggerWarning: {
      enabled: true,
      summary:
        'Contains descriptions of physical assault in custody (fractured nose, choking), contaminated water illness, solitary confinement, and hate-symbol graffiti.',
      topics: ['In-custody physical assault', 'Solitary confinement', 'Hate symbols in jail cell', 'Prolonged pretrial detention'],
    },
    divergence: {
      humanRecall:
        'Warrantless ambush inside secure key-fob building; no Miranda; voicemail not directly received by plaintiff; restoration order filed a day before hearing despite prior competence; assaulted by cellmate and placed in solitary; released after 10 months with no trial.',
      systemRecall:
        '"Felony threats against the Governor." "High-risk political threat." "Competency concern." "Long-term detention."',
      proceduralOutcome:
        'Released May 5, 2023 on credit for time served without trial, conviction, or plea; case passed across multiple attorneys for over a year afterward while still pending in Superior Court.',
    },
    sections: [
      {
        id: 'secure-building-ambush',
        heading: 'August 10, 2022: Ambush Inside a Locked Building',
        paragraphs: [
          'In 2022 I had signed a lease for a downtown apartment managed by SCIDpda (Bush Hotel), steps away from the art studio where I worked. Accessing my floor required both a main-entrance key fob and a physical elevator key, with no remote electronic entry.',
          'On the afternoon of August 10, a stranger claiming to be a King County social worker pounded on my apartment door shouting my name while I prepared for work. Uncomfortable with how a stranger had bypassed building security, I told him to leave and waited twenty minutes until the hallway fell silent. Looking through the peephole and seeing the corridor clear, I stepped out for work — and was ambushed by multiple men hiding around the corner in Seattle police uniforms and military-style gear.',
          'A man in military-style clothing handcuffed me without a warrant or Miranda rights, stated I was being arrested for threatening the governor, and interrogated me publicly in the hallway. A second officer in a police uniform then swapped the handcuffs and repeated the exact same questions. Outside, a Washington State Patrol officer drove me exactly five blocks to King County Jail while the others followed, parking behind the jail for an hour while typing into a laptop before booking.',
        ],
        marginNote:
          'At booking, the narrator noted the wristband booking number format differed from prior jail admissions; charges were later clarified as stemming from a voicemail left on the governor’s office line, never heard directly by the governor.',
        media: [
          {
            id: 'med-arr6-1',
            type: 'gallery',
            layout: 'wide',
            url: ARCHIVE_MEDIA_PATHS.countyJailExterior,
            secondaryUrl: ARCHIVE_MEDIA_PATHS.downtownIntersection,
            caption: 'County detention exterior during ten-month pretrial wait.',
            secondaryCaption: 'Downtown corridor five blocks from the Bush Hotel residence.',
            exhibitCode: 'EXH-008',
            frameStyle: 'documentary',
          },
        ],
      },
      {
        id: 'pre-hearing-restoration-order',
        heading: 'A Restoration Order Filed Before the Hearing Took Place',
        paragraphs: [
          'At the initial filing hearing, an unfamiliar substitute public defender appeared instead of my existing attorney Christine. Despite no direct receipt of any threat by the plaintiff and no presented evidence, charges were filed and tacked onto Christine’s pending file. At the omnibus hearing, Christine raised mental competency — asserting "delusions" even though I had already been evaluated and deemed competent earlier.',
          'After visitor-booth phone failures delayed the assessment until September 8, Christine visited on September 13 — one day before my scheduled September 14 court hearing — and informed me the judge had already entered a 45-day restoration order to Western State Hospital, though no bed was available. She offered no clear answer as to how an order had been signed prior to the hearing itself.',
        ],
        pullQuote:
          'On September 13 — one day before my scheduled hearing — my attorney told me the judge had already ordered a 45-day restoration commitment. I realized then we were not on the same side.',
      },
      {
        id: 'water-assault-and-solitary',
        heading: 'Ten Months in Limbo: Contaminated Water, Assault, and Swastika Graffiti',
        paragraphs: [
          'Waiting for a non-existent hospital bed turned into ten months inside King County Jail with virtually no communication from counsel. During those months, the facility’s water supply became contaminated and numerous detainees fell ill.',
          'Inside my cell, a cellmate described as an ex-Marine pulled me off the top bunk, slammed me to the concrete floor, fractured my nose, punched my face, and choked me. Medical staff documented my injuries and took photographs — yet I was placed into solitary confinement for several days inside a bare cell with no mattress or sheets and swastika graffiti scratched across the walls. Classifications eventually acknowledged me as the victim and moved me to a different general-population cell, yet the jail never pressed charges against my attacker nor notified my attorney.',
          'In early May 2023, counsel returned admitting my rights were being violated and proposing a motion for release. Two hearings resulted in credit for time served and release on May 5, 2023 — ten months served without trial, conviction, or plea, while the Superior Court case remained unresolved and passed between multiple attorneys more than a year later.',
        ],
        marginNote:
          'Consequences of ten-month pretrial detention: immediate job loss at the downtown art studio and ten months of compounding rent arrears.',
        media: [
          {
            id: 'med-arr6-2',
            type: 'image',
            layout: 'wide',
            url: ARCHIVE_MEDIA_PATHS.olympiaCapitol,
            caption:
              'Washington State Capitol complex under overcast skies — contextualizing the charged voicemail allegation involving the governor’s office.',
            exhibitCode: 'EXH-011',
            frameStyle: 'documentary',
          },
        ],
      },
    ],
    relatedIds: ['arrest-5-case-664676', 'eviction-scidpda-bush-hotel', 'quiet-title-2026-reclamation'],
    author: 'Shane Lozenich',
    updatedAt: '2026-03-14',
  },
  {
    id: 'eviction-scidpda-bush-hotel',
    slug: 'scidpda-bush-hotel-eviction-and-kiro-interview',
    chapterIndex: 'Chapter 08 · Civil Record',
    title: 'Case No. 25-2-17456-5 SEA: Refused Rent Relief, Ignored Receipts, and Eight Days After KIRO News',
    subtitle:
      'After ten months in jail caused job loss, Telecare Corp. offered to pay all back rent in full — an offer building management refused. Eight days after a public street interview on neighborhood safety, eviction papers arrived.',
    category: 'Housing & Civil',
    caseNumber: '25-2-17456-5 SEA',
    dateLabel: 'June 2023 – Jan 7, 2026',
    year: 2025,
    readMinutes: 8,
    featuredTier: 'archive',
    excerpt:
      'SCIDpda Bush Hotel vs. Shane Lozenich, Judge Jennifer Petersen. A housing-system counterpart to earlier criminal procedural failures: refused third-party funds, unanswered money-order receipts, and eviction following protected speech.',
    coverImage: ARCHIVE_MEDIA_PATHS.crtWall,
    coverCaption:
      'Exhibit 09 — Media mediation meets housing enforcement: public naming in local English and Chinese news preceded unlawful detainer service by eight days.',
    triggerWarning: {
      enabled: false,
      summary: '',
      topics: [],
    },
    divergence: {
      humanRecall:
        'Lost job due to ten-month pretrial jail stay; Telecare Corp. assigned a case manager to pay arrears in full, which management refused; maintained rent plus $250/month plan and saved receipts; served eviction 8 days after KIRO News interview.',
      systemRecall: '"Unlawful detainer." "Tenant in arrears." "Lease violation." "Eviction justified."',
      mediaFraming:
        'June 3, 2024 neighborhood safety article publishing full name and comments in English and Chinese regarding a Chinatown-International District drug bust.',
      proceduralOutcome:
        'Contested pro se alongside near-weekly criminal competency hearings; Writ of Restitution issued Aug 29, 2025; physical eviction concluded Dec 2025; Satisfaction of Judgment closed Jan 7, 2026.',
    },
    sections: [
      {
        id: 'telecare-refusal',
        heading: 'Certified Funds Refused, Payment Plan Maintained',
        paragraphs: [
          'While still incarcerated during the 2022–2023 detention, representatives from Telecare Corp. offered to pay off my back rent and assist with ongoing payments. In June 2023 they assigned a case manager who repeatedly emailed SCIDpda Bush Hotel management requesting an I-9 form and formal arrears invoice.',
          'By October 2023, after months of outreach from both the case manager and myself, management declined to provide an invoice or accept third-party payment, forcing Telecare to close the assistance file. Relying on gig work, I continued paying regular monthly rent plus an extra $250 per month toward arrears.',
          'When I believed the arrears cleared, management issued a notice claiming several months remained unpaid. I located and forwarded the matching money-order receipts — receiving silence in reply, followed by a rent-increase notice slid under the door, the customary lease-renewal format used by the company.',
        ],
        marginNote:
          'Docket: SCIDpda Bush Hotel / Residential vs. Shane Lozenich · Case No. 25-2-17456-5 SEA · Judge Jennifer Petersen.',
        media: [
          {
            id: 'med-evic-1',
            type: 'image',
            layout: 'wide',
            url: ARCHIVE_MEDIA_PATHS.caseFilesDesk,
            caption:
              'Saved money-order receipts, rent-relief emails, and pro se eviction responses filed alongside criminal hearings.',
            exhibitCode: 'EXH-010',
            frameStyle: 'scrapbook',
          },
        ],
      },
      {
        id: 'kiro-interview-and-eviction',
        heading: 'June 3, 2024: Protected Public Speech — Then June 11 Service',
        paragraphs: [
          'On June 3, 2024, I was stopped on the street and interviewed by KIRO News regarding neighborhood safety in the Chinatown-International District following a drug bust, remarking that nighttime security would be helpful. My full name and remarks ran in both English and Chinese.',
          'Eight days later, on June 11, an attorney served unlawful-detainer paperwork after only a single intervening notice. Contesting the eviction pro se while simultaneously navigating near-weekly criminal competency hearings through 2025, a Writ of Restitution issued August 29, 2025. Physical eviction processing concluded in December, and a Satisfaction of Judgment closed the civil docket on January 7, 2026 — one day before the Quiet Title petition was filed.',
        ],
      },
    ],
    relatedIds: ['arrest-6-ten-months-solitary', 'quiet-title-2026-reclamation', 'prologue-2019-2020-backdrop'],
    author: 'Shane Lozenich',
    updatedAt: '2026-03-14',
  },
  {
    id: 'quiet-title-2026-reclamation',
    slug: 'quiet-title-case-26-2-01443-4-sea-reclamation',
    chapterIndex: 'Chapter 09 · Reclamation',
    title: 'Case No. 26-2-01443-4 SEA: The Mirror Case — From Defendant to Petitioner',
    subtitle:
      'Filed January 8, 2026 in King County Superior Court (trial set January 11, 2027), the Quiet Title action over the Seattle-Bremerton Majorat tests what happens when a subject challenges the system’s accumulated memory.',
    category: 'Institutional Analysis',
    caseNumber: '26-2-01443-4 SEA',
    dateLabel: 'Jan 8, 2026 – Trial Jan 11, 2027',
    year: 2026,
    readMinutes: 9,
    featuredTier: 'secondary',
    excerpt:
      'You are not being acted upon; you are acting. You are not the defendant; you are the petitioner. Yet the system’s accumulated memory from 2021–2025 still shapes how the filing is read.',
    coverImage: ARCHIVE_MEDIA_PATHS.capitolCollage,
    coverCaption:
      'Exhibit 10 — The Bridge Case: Case 26-2-01443-4 SEA ends The Present and begins The Coherence Check.',
    triggerWarning: {
      enabled: false,
      summary: '',
      topics: [],
    },
    divergence: {
      humanRecall:
        'Petition to quiet title framed as a corrective legal instrument addressing systemic due-process collapse and calling for neutral oversight and jurisdictional clarity over the Seattle-Bremerton corridor.',
      systemRecall:
        '"Unusual jurisdictional claim." "Sovereignty challenge." "Non-standard petitioner." "Potential instability." "Administrative anomaly."',
      proceduralOutcome:
        'Assigned to Judge Karen Matson Donohue in King County Superior Court; civil trial scheduled for January 11, 2027.',
    },
    sections: [
      {
        id: 'mirror-image-filing',
        heading: 'January 8, 2026: Reversing the Polarity',
        paragraphs: [
          'On January 8, 2026 — one day after the Bush Hotel civil docket closed — I filed a Quiet Title action in King County Superior Court, Case No. 26-2-01443-4 SEA, captioned Shane Lozenich vs. The State of Washington (also referencing the City of Seattle). Assigned to Judge Karen Matson Donohue with trial scheduled for January 11, 2027, the petition concerns what it designates the Seattle-Bremerton Majorat: King County north of Interstate 90, including Seattle, Mercer Island, Issaquah, North Bend, and Vashon and Maury Islands.',
          'Rather than a conventional land dispute, the petition is explicitly framed as a corrective instrument challenging state and municipal jurisdiction over a strategic corridor linking Seattle and the Kitsap Peninsula. Supporting filings include area-of-designation maps, a Majorat detail report, hinge-cities analysis, urban-development and orca-whale conservation proposals, a NATO contract proposal, and a Notice of Non-Consent to Quasi-Governmental Jurisdiction.',
        ],
        pullQuote:
          'The system is not responding to the petition — it is responding to its memory of the petitioner.',
      },
      {
        id: 'interpretive-system-memory',
        heading: 'When System Memory Becomes Interpretive, Not Merely Archival',
        paragraphs: [
          'Case 26-2-01443-4 SEA is the mirror image of the preceding eight cases. Here, the subject is not being processed as a defendant but acting as a petitioner challenging institutional authority. Yet five years of prior system labels — dismissed arrests, competency orders, and unlawful-detainer codes — follow the petitioner across legal domains.',
          'Where the subject presents structural analysis, system memory reads "instability." Where the subject raises a jurisdictional question, system memory reads "threat." Where the subject invokes international models of neutral oversight, system memory reads "anomaly." This is Stage 7 of the narrative conflict cycle — Subject-Side Reclamation: refusing to let bureaucratic memory remain the unchallenged author of lived reality.',
        ],
        marginNote:
          'Trial Date Set: January 11, 2027 · King County Superior Court · Judge Karen Matson Donohue.',
        media: [
          {
            id: 'med-qt-1',
            type: 'gallery',
            layout: 'wide',
            url: ARCHIVE_MEDIA_PATHS.olympiaCapitol,
            secondaryUrl: ARCHIVE_MEDIA_PATHS.countyJailExterior,
            caption: 'State authority challenged in Shane Lozenich vs. State of Washington.',
            secondaryCaption: 'King County judicial forum for the January 11, 2027 trial.',
            exhibitCode: 'EXH-011',
            frameStyle: 'documentary',
          },
        ],
      },
    ],
    relatedIds: ['eviction-scidpda-bush-hotel', 'prologue-2019-2020-backdrop', 'extremism-militia-surveillance'],
    author: 'Shane Lozenich',
    updatedAt: '2026-03-14',
  },
  {
    id: 'extremism-militia-surveillance',
    slug: 'extremism-militias-trafficking-and-surveillance-2020-2021',
    chapterIndex: 'Investigative Dossier',
    title: 'Atomwaffen, Armed Militias, and the Multi-Agency Surveillance Apparatus (2020–2021)',
    subtitle:
      'Mapping the documented paramilitary convergence in Washington State: the Redmond Atomwaffen arrests, Omak and Olympia armed standoffs, six Seattle officers on January 6, and overlapping intelligence operations.',
    category: 'Extremism & Militias',
    dateLabel: 'Feb 2020 – Aug 2025',
    year: 2020,
    readMinutes: 10,
    featuredTier: 'secondary',
    excerpt:
      'From neo-Nazi "Erste Säule" intimidation campaigns and armed patrols across 34 states to wired FBI informants inside CHOP and Seattle’s six-officer delegation to Washington, D.C., this dossier documents the volatile backdrop of 2020–2021.',
    coverImage: ARCHIVE_MEDIA_PATHS.extremistCollage,
    coverCaption:
      'Exhibit 11 — Restricted archival evidence collage: Atomwaffen Division propaganda posters, paramilitary "hate camp" imagery, and federal case exhibits.',
    coverSensitive: true,
    triggerWarning: {
      enabled: true,
      summary:
        'Contains investigative reporting and archival visual exhibits documenting neo-Nazi extremism (Atomwaffen Division), hate symbols, armed militia clashes, and political violence.',
      topics: ['Neo-Nazi & hate symbols', 'Armed militias & gunfire', 'Domestic terrorism prosecutions', 'Covert surveillance'],
    },
    divergence: {
      humanRecall:
        'Residents experiencing armed street patrols, extremist flyers mailed to local journalists, gunfire at the State Capitol, and opaque plainclothes surveillance operating without public transparency.',
      systemRecall:
        'Fragmented federal indictments, OPA internal discipline reviews, redacted Fusion Center records, and a five-year public-records court battle delaying release of four SPD officers’ names until 2025.',
      mediaFraming:
        'Episodic breaking-news cycles treating each extremist plot or protest clash in isolation rather than as a continuous regional security ecosystem.',
      proceduralOutcome:
        'Washington enacted emergency open-carry bans at protests and Capitol grounds in 2021; two SPD officers were terminated over Jan. 6 while four were cleared and shielded from public naming until 2025.',
    },
    sections: [
      {
        id: 'atomwaffen-redmond',
        heading: 'February 26, 2020: Atomwaffen Division Arrests in Washington',
        paragraphs: [
          'On February 26, 2020, the FBI and Department of Justice announced arrests of high-ranking Atomwaffen Division members. Cameron Brandon Shea was arrested by the Joint Terrorism Task Force in Redmond, and Kaleb Cole — former Washington State chapter leader linked to the Arlington/Blaine area — was charged in a cyberstalking and mailing campaign ("Erste Säule" / First Pillar) sending swastika-laden threats to journalists, activists, and a KING 5 reporter.',
          'Washington had hosted one of the nation’s largest Atomwaffen chapters and paramilitary "hate camps." On March 9, figurehead James Mason announced the group was disbanding due to federal infiltration. Prosecutors highlighted the network’s documented interest in radiological and chemical agents, including a 2017 Florida garage discovery linked to Brandon Russell containing thorium, americium, and cyanide — an alarming parallel in a state simultaneously remediating the Harborview Cesium-137 release.',
        ],
        marginNote:
          'Accelerationist networks also circulated infrastructure sabotage plans in late 2020, including cell-tower attacks and an unsealed "Lights Out" grid-targeting plot.',
      },
      {
        id: 'militia-convergence-omak-olympia',
        heading: 'Armed Militia Patrols: Omak, Olympia, and 34 States',
        paragraphs: [
          'Following George Floyd’s murder, armed militia actors mobilized rapidly. On June 4, 2020, armed Montana Three Percenters and militia members lined rooftops and storefronts along a George Floyd march in Omak, Washington (population under 5,000) after local organizers received online threats calling the march "free target practice." By mid-June, researchers documented 136 instances of paramilitary and far-right armed groups appearing at racial-justice protests nationwide.',
          'Between May and October 2020, ACLED and MilitiaWatch recorded militia activity across at least 34 states and Washington, D.C., including the October 2020 arrests in the Wolverine Watchmen plot to abduct Michigan Governor Gretchen Whitmer and armed post-election intimidation outside Michigan Secretary of State Jocelyn Benson’s Detroit home.',
          'In Olympia, post-election weekend clashes escalated around the Washington State Capitol. Gunfire erupted on December 5, and on December 12 roughly 60–70 armed far-right demonstrators clashed with over 100 counter-protesters on Capitol grounds; a 25-year-old Shoreline man was charged with first-degree assault after shooting a counter-protester in the visitor lot. In response, Washington lawmakers passed an emergency 2021 ban on open-carrying weapons within 250 feet of permitted demonstrations and on western Capitol grounds.',
        ],
        pullQuote:
          'Multi-agency surveillance operated in parallel — SPD, FBI Joint Terrorism Task Force, Washington State Fusion Center, plainclothes teams, and wired informants moving through CHOP.',
        media: [
          {
            id: 'med-ext-1',
            type: 'image',
            layout: 'wide',
            url: ARCHIVE_MEDIA_PATHS.olympiaCapitol,
            caption:
              'Washington State Capitol grounds in Olympia — site of armed December 2020 clashes and subsequent 2021 open-carry legislation.',
            exhibitCode: 'EXH-011',
            frameStyle: 'documentary',
          },
          {
            id: 'med-ext-2',
            type: 'image',
            layout: 'inline',
            url: ARCHIVE_MEDIA_PATHS.capitolCollage,
            caption:
              'Archival collage of January 6, 2021 Capitol events preceding the five-year Seattle police anonymity dispute.',
            exhibitCode: 'EXH-004',
            frameStyle: 'scrapbook',
          },
        ],
      },
      {
        id: 'six-spd-officers-jan-6',
        heading: 'Six Seattle Officers on January 6 & Five Years of Secrecy',
        paragraphs: [
          'Six off-duty Seattle Police Department officers traveled to Washington, D.C. for the January 6, 2021 "Stop the Steal" rally — the largest known municipal police delegation identified nationwide. Following a six-month Office of Police Accountability investigation, Interim Chief Adrian Diaz terminated married officers Alexander Everett and Caitlin Rochelle Everett in August 2021 after video evidence showed they crossed Capitol barriers into restricted grounds during active violence and misrepresented their actions internally.',
          'The remaining four officers — Sgt. Jacob Briskey, Sgt. Scotty Bach, Detective Michael Settle, and Officer Jason Marchione — were cleared on First Amendment grounds. Yet prolonged litigation over public-records requests delayed full public disclosure of their identities until 2025, underscoring enduring fractures in institutional transparency, public trust, and political alignment inside the ranks.',
        ],
        marginNote:
          'See Exhibit 01 newspaper clipping: "Seattle cops who went to Jan. 6 rally ask Supreme Court for anonymity."',
      },
    ],
    relatedIds: ['prologue-2019-2020-backdrop', 'arrest-6-ten-months-solitary', 'quiet-title-2026-reclamation'],
    author: 'Shane Lozenich',
    updatedAt: '2026-03-14',
  },
];
