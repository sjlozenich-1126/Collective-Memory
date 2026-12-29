import { OralHistoryTape } from '../types/archive';

/**
 * Generates deterministic, organic speech-cadence waveform amplitudes
 * so every cassette displays a unique archival reel silhouette.
 */
export function generateWaveform(seed: number, bars = 72): number[] {
  const result: number[] = [];
  for (let i = 0; i < bars; i++) {
    const t = i / bars;
    // Envelope tapers smoothly at tape lead-in and lead-out
    const envelope = Math.sin(Math.PI * Math.min(1, Math.max(0.06, t)));
    const cadence =
      Math.abs(Math.sin((i + seed * 3.1) * 0.43)) * 0.52 +
      Math.abs(Math.cos((i * 1.17 + seed) * 0.79)) * 0.34 +
      Math.abs(Math.sin((i * 2.3 + seed * 0.6))) * 0.22;
    // Periodic quiet pauses simulating natural witness breathing
    const pause = Math.sin((i + seed * 2) * 0.27) < -0.78 ? 0.28 : 1;
    const raw = (0.16 + cadence * envelope * 0.84) * pause;
    result.push(Number(Math.min(1, Math.max(0.14, raw)).toFixed(2)));
  }
  return result;
}

export const SEED_ORAL_HISTORY_TAPES: OralHistoryTape[] = [
  {
    id: 'tape-01',
    tapeCode: 'SIDE A · 01',
    title: 'Caught Between My Eyes and My Memory',
    speaker: 'Shane Lozenich',
    speakerRole: 'Narrator · Oral Prologue',
    dateLabel: 'May 2019 – Jan 2021',
    durationSeconds: 108,
    linkedArticleId: 'prologue-2019-2020-backdrop',
    waveform: generateWaveform(1),
    transcript: [
      {
        time: 0,
        text: '“It began as an attempt to understand what had happened — not just the truth, but an entire side of the story erased as if it had never occurred.”',
      },
      {
        time: 22,
        text: '“A space I was living in, caught somewhere between my eyes and my memory. A reality I had lived and seen, taken and flattened by the institutions into alternative facts.”',
      },
      {
        time: 48,
        text: '“The Past is not just what happened — it is what we remember, what we misremember, and what the system refuses to forget.”',
      },
      {
        time: 74,
        text: '“By January 2021, the Accellion breach had exposed 1.6 million unemployment claimants. Among those who received official breach notices was the narrator of this archive.”',
      },
    ],
  },
  {
    id: 'tape-02',
    tapeCode: 'SIDE A · 02',
    title: 'The Unfiled 911 Calls & Nov. 28 Rupture',
    speaker: 'Shane Lozenich',
    speakerRole: 'Witness Statement · Midvale Ave N',
    dateLabel: 'Nov – Dec 2020',
    caseNumber: '21-2-02528-1 SEA',
    durationSeconds: 96,
    linkedArticleId: 'prelude-voices-breach-order',
    waveform: generateWaveform(4.2),
    transcript: [
      {
        time: 0,
        text: '“Since February 2020, my pandemic unemployment claim sat in pending. On November 28, after writing to legislators, the funds finally arrived.”',
      },
      {
        time: 24,
        text: '“Around that exact week I began losing access to my email and Google Drive. Strange messages claimed they were watching me and describing my clothing.”',
      },
      {
        time: 50,
        text: '“On December 6 I walked to 8th and Virginia to speak with police in person. They refused to take a report there and told me to report from home.”',
      },
      {
        time: 72,
        text: '“My roommate managed to obtain a protection order against me. Meanwhile, none of my own reports ever materialized into anything official.”',
      },
    ],
  },
  {
    id: 'tape-03',
    tapeCode: 'SIDE A · 03',
    title: 'Released in Street Clothes, Handcuffed Across the Street',
    speaker: 'Shane Lozenich',
    speakerRole: 'Custody & Medical Testimony',
    dateLabel: 'March 24, 2021',
    caseNumber: '658959',
    durationSeconds: 118,
    linkedArticleId: 'arrest-2-harborview-658959',
    waveform: generateWaveform(7.6),
    transcript: [
      {
        time: 0,
        text: '“On March 24, in a hearing I did not attend, the judge dismissed the charges without prejudice and ordered a referral for evaluation.”',
      },
      {
        time: 26,
        text: '“I was officially released from jail in my street clothes — yet not permitted to leave the facility. Officers drove me straight across the street to Harborview.”',
      },
      {
        time: 56,
        text: '“Inside the ER, staff and officers argued over who had authorized the 72-hour hold. No such order existed anywhere in my release paperwork.”',
      },
      {
        time: 86,
        text: '“I stated clearly that I felt fine and did not want medication. They strapped both arms in leather restraints and transferred me to a psychiatric floor for two weeks.”',
      },
    ],
  },
  {
    id: 'tape-04',
    tapeCode: 'SIDE B · 01',
    title: 'Pre-Hearing Restoration Orders & Ten Months Pretrial',
    speaker: 'Shane Lozenich',
    speakerRole: 'Detention Log · King County Jail',
    dateLabel: 'Aug 2022 – May 2023',
    caseNumber: '22-1-04242-3 SEA',
    durationSeconds: 124,
    linkedArticleId: 'arrest-6-ten-months-solitary',
    waveform: generateWaveform(11.3),
    transcript: [
      {
        time: 0,
        text: '“Stepping out of my locked apartment into the hallway, I was ambushed by multiple men hiding around the corner in police uniforms and military-style gear.”',
      },
      {
        time: 32,
        text: '“On September 13 — one day before my scheduled hearing — my attorney told me the judge had already ordered a 45-day restoration commitment. I realized we were not on the same side.”',
      },
      {
        time: 68,
        text: '“Waiting for a non-existent hospital bed turned into ten months inside King County Jail with contaminated water and virtually no communication from counsel.”',
      },
      {
        time: 96,
        text: '“On May 5, 2023, I walked out on credit for time served — ten months without trial, conviction, or plea, having lost both my studio job and my housing.”',
      },
    ],
  },
  {
    id: 'tape-05',
    tapeCode: 'SIDE B · 02',
    title: 'From Defendant to Petitioner: The Mirror Case',
    speaker: 'Shane Lozenich',
    speakerRole: 'Closing Note · Subject-Side Reclamation',
    dateLabel: 'Jan 8, 2026',
    caseNumber: '26-2-01443-4 SEA',
    durationSeconds: 92,
    linkedArticleId: 'quiet-title-2026-reclamation',
    waveform: generateWaveform(15.8),
    transcript: [
      {
        time: 0,
        text: '“On January 8, 2026 — one day after the Bush Hotel eviction docket closed — I filed a Quiet Title action in King County Superior Court.”',
      },
      {
        time: 26,
        text: '“Here, you are not being acted upon; you are acting. You are not the defendant; you are the petitioner.”',
      },
      {
        time: 52,
        text: '“Yet the system is not responding to the petition — it is responding to its accumulated memory of the petitioner.”',
      },
      {
        time: 72,
        text: '“Reclamation means refusing to let bureaucratic memory remain the unchallenged author of lived reality.”',
      },
    ],
  },
];
