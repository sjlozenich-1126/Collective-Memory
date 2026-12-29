import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ArchiveArticle, OralHistoryTape } from '../types/archive';

interface CassettePlayerWidgetProps {
  tapes: OralHistoryTape[];
  articles: ArchiveArticle[];
  onOpenArticle: (articleId: string) => void;
  tapeRequest?: { tapeId: string; nonce: number } | null;
}

function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getCueIndexForTime(tape: OralHistoryTape | undefined, time: number): number {
  if (!tape?.transcript?.length) return -1;
  let found = 0;
  for (let i = 0; i < tape.transcript.length; i++) {
    if (time >= tape.transcript[i].time) {
      found = i;
    }
  }
  return found;
}

function pickPreferredVoice(voices: SpeechSynthesisVoice[], preferredURI: string): SpeechSynthesisVoice | undefined {
  if (!voices.length) return undefined;
  if (preferredURI) {
    const exact = voices.find((v) => v.voiceURI === preferredURI);
    if (exact) return exact;
  }
  // Prefer natural-sounding English voices for documentary narration
  const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const pool = enVoices.length ? enVoices : voices;
  const preferred =
    pool.find((v) => /natural|neural|google us english|samantha|daniel|alex|aaron|david|mark/i.test(v.name)) ||
    pool.find((v) => v.lang.toLowerCase() === 'en-us') ||
    pool[0];
  return preferred;
}

export const CassettePlayerWidget: React.FC<CassettePlayerWidgetProps> = ({
  tapes,
  articles,
  onOpenArticle,
  tapeRequest,
}) => {
  const [minimized, setMinimized] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [actualDuration, setActualDuration] = useState<number | null>(null);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speechRate, setSpeechRate] = useState(0.95);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [ambientHissEnabled, setAmbientHissEnabled] = useState(false);
  const [hoverRatio, setHoverRatio] = useState<number | null>(null);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const waveformRef = useRef<HTMLDivElement | null>(null);
  const transcriptContainerRef = useRef<HTMLDivElement | null>(null);
  const activeCueElRef = useRef<HTMLButtonElement | null>(null);

  // Speech engine coordination refs (avoids stale callbacks on cancel/seek/switch)
  const speechSessionRef = useRef(0);
  const cueProgressRef = useRef<{
    tapeId: string;
    cueIdx: number;
    startTime: number;
    spanDuration: number;
    charCount: number;
    startedAtMs: number;
    usingBoundary: boolean;
  } | null>(null);
  const isPlayingRef = useRef(isPlaying);
  const isScrubbingRef = useRef(isScrubbing);
  const isMutedRef = useRef(isMuted);
  const volumeRef = useRef(volume);
  const voiceEnabledRef = useRef(voiceEnabled);
  const speechRateRef = useRef(speechRate);
  const selectedVoiceURIRef = useRef(selectedVoiceURI);
  const voicesRef = useRef(voices);
  const tapesRef = useRef(tapes);

  useEffect(() => { isPlayingRef.current = isPlaying; }, [isPlaying]);
  useEffect(() => { isScrubbingRef.current = isScrubbing; }, [isScrubbing]);
  useEffect(() => { isMutedRef.current = isMuted; }, [isMuted]);
  useEffect(() => { volumeRef.current = volume; }, [volume]);
  useEffect(() => { voiceEnabledRef.current = voiceEnabled; }, [voiceEnabled]);
  useEffect(() => { speechRateRef.current = speechRate; }, [speechRate]);
  useEffect(() => { selectedVoiceURIRef.current = selectedVoiceURI; }, [selectedVoiceURI]);
  useEffect(() => { voicesRef.current = voices; }, [voices]);
  useEffect(() => { tapesRef.current = tapes; }, [tapes]);

  // Web Audio refs for subtle analog cassette tape room-tone when toggled on
  const audioCtxRef = useRef<AudioContext | null>(null);
  const hissGainRef = useRef<GainNode | null>(null);

  const safeIndex = tapes.length > 0 ? Math.min(activeIndex, tapes.length - 1) : 0;
  const activeTape = tapes[safeIndex];
  const duration = activeTape?.audioUrl && actualDuration ? actualDuration : activeTape?.durationSeconds || 90;
  const progressRatio = duration > 0 ? Math.min(1, Math.max(0, currentTime / duration)) : 0;

  // Determine the currently active transcript cue
  const activeCueIndex = useMemo(
    () => getCueIndexForTime(activeTape, currentTime),
    [activeTape, currentTime]
  );
  const activeCue = activeCueIndex >= 0 ? activeTape?.transcript?.[activeCueIndex] : undefined;

  const linkedArticle = useMemo(
    () =>
      activeTape?.linkedArticleId
        ? articles.find((a) => a.id === activeTape.linkedArticleId)
        : undefined,
    [activeTape, articles]
  );

  // Discover available browser voices for read-aloud narration
  useEffect(() => {
    if (!speechSupported) return;
    const synth = window.speechSynthesis;
    const loadVoices = () => {
      const available = synth.getVoices();
      if (available.length > 0) {
        setVoices(available);
        setSelectedVoiceURI((prev) => {
          if (prev && available.some((v) => v.voiceURI === prev)) return prev;
          const best = pickPreferredVoice(available, '');
          return best?.voiceURI || '';
        });
      }
    };
    loadVoices();
    synth.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      synth.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, [speechSupported]);

  // Auto-scroll active transcript line into view inside the expanded deck
  useEffect(() => {
    if (!expanded || !activeCueElRef.current || !transcriptContainerRef.current) return;
    const container = transcriptContainerRef.current;
    const el = activeCueElRef.current;
    const topDiff = el.offsetTop - container.offsetTop;
    const targetTop = Math.max(0, topDiff - container.clientHeight / 3);
    container.scrollTo({ top: targetTop, behavior: 'smooth' });
  }, [activeCueIndex, expanded, activeTape?.id]);

  const stopSpeech = () => {
    speechSessionRef.current += 1;
    cueProgressRef.current = null;
    setIsSpeaking(false);
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser speech cancel errors
      }
    }
  };

  const speakCue = (
    tape: OralHistoryTape,
    cueIdx: number,
    options?: { rate?: number; voiceURI?: string }
  ) => {
    if (!speechSupported || tape.audioUrl) return;
    const cues = tape.transcript;
    if (!cues?.length || cueIdx < 0 || cueIdx >= cues.length) return;

    const synth = window.speechSynthesis;
    const sessionId = ++speechSessionRef.current;
    if (synth.speaking || synth.pending) {
      try {
        synth.cancel();
      } catch {
        // Ignore
      }
    }

    const cue = cues[cueIdx];
    const tapeDur = tape.durationSeconds || 90;
    const nextCueStart = cueIdx < cues.length - 1 ? cues[cueIdx + 1].time : tapeDur;
    const spanDuration = Math.max(1, nextCueStart - cue.time);
    const spokenText = cue.text.replace(/^[\s"“”'‘’]+|[\s"“”'‘’]+$/g, '').trim();
    if (!spokenText) return;

    const utterance = new SpeechSynthesisUtterance(spokenText);
    const chosenVoice = pickPreferredVoice(voicesRef.current, options?.voiceURI ?? selectedVoiceURIRef.current);
    utterance.voice = chosenVoice || null;
    utterance.lang = chosenVoice?.lang || 'en-US';
    utterance.rate = options?.rate ?? speechRateRef.current;
    utterance.pitch = 0.96;
    utterance.volume = isMutedRef.current ? 0 : Math.min(1, volumeRef.current);

    cueProgressRef.current = {
      tapeId: tape.id,
      cueIdx,
      startTime: cue.time,
      spanDuration,
      charCount: spokenText.length,
      startedAtMs: performance.now(),
      usingBoundary: false,
    };
    setSpeechError(null);
    setIsSpeaking(true);

    utterance.onboundary = (event) => {
      if (sessionId !== speechSessionRef.current) return;
      if (typeof event.charIndex === 'number' && spokenText.length > 0 && !isScrubbingRef.current) {
        if (cueProgressRef.current) cueProgressRef.current.usingBoundary = true;
        const ratio = Math.min(0.97, Math.max(0, event.charIndex / spokenText.length));
        setCurrentTime(cue.time + spanDuration * ratio);
      }
    };

    utterance.onend = () => {
      if (sessionId !== speechSessionRef.current) return;
      if (!isPlayingRef.current || isScrubbingRef.current || !voiceEnabledRef.current) {
        setIsSpeaking(false);
        return;
      }

      const nextIdx = cueIdx + 1;
      if (nextIdx < cues.length) {
        setCurrentTime(cues[nextIdx].time);
        speakCue(tape, nextIdx);
      } else {
        const list = tapesRef.current;
        const curIdx = list.findIndex((t) => t.id === tape.id);
        if (curIdx >= 0 && curIdx < list.length - 1) {
          const nextTape = list[curIdx + 1];
          setActiveIndex(curIdx + 1);
          setCurrentTime(0);
          if (!nextTape.audioUrl && voiceEnabledRef.current && !isMutedRef.current) {
            speakCue(nextTape, 0);
          } else {
            setIsSpeaking(false);
          }
        } else {
          setCurrentTime(tapeDur);
          setIsPlaying(false);
          setIsSpeaking(false);
        }
      }
    };

    utterance.onerror = (event) => {
      if (sessionId !== speechSessionRef.current) return;
      if (event.error === 'canceled' || event.error === 'interrupted') {
        setIsSpeaking(false);
        return;
      }
      setIsSpeaking(false);
      if (event.error === 'not-allowed') {
        setSpeechError('Browser blocked read-aloud audio. Click Play again.');
      } else {
        setSpeechError('Voice playback unavailable here; continuing transcript timer.');
      }
    };

    try {
      synth.speak(utterance);
      if (synth.paused) synth.resume();
    } catch {
      setIsSpeaking(false);
      setSpeechError('Voice playback could not start in this browser.');
    }
  };

  // Reset position when switching tracks
  useEffect(() => {
    setActualDuration(null);
    setSpeechError(null);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      if (activeTape?.audioUrl && isPlaying) {
        stopSpeech();
        audioRef.current.play().catch(() => {});
      }
    }
  }, [activeTape?.id, activeTape?.audioUrl]);

  // Sync HTML5 audio volume / mute and subtle room-tone hiss
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
    if (hissGainRef.current && audioCtxRef.current) {
      const target = isPlaying && ambientHissEnabled && !isMuted && !activeTape?.audioUrl
        ? volume * 0.018
        : 0;
      hissGainRef.current.gain.setTargetAtTime(target, audioCtxRef.current.currentTime, 0.12);
    }
  }, [volume, isMuted, isPlaying, ambientHissEnabled, activeTape?.audioUrl]);

  // Initialize / suspend subtle analog tape room-tone via Web Audio API
  const ensureTapeRoomTone = () => {
    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      const ctx = new AudioCtx();
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      // Warm brown-tinted analog cassette tape noise
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.03 * white) / 1.03;
        lastOut = output[i];
        output[i] *= 2.4;
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 680;
      filter.Q.value = 0.7;

      const gain = ctx.createGain();
      gain.gain.value = 0;

      noiseSource.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noiseSource.start();

      audioCtxRef.current = ctx;
      hissGainRef.current = gain;
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
  };

  // Cleanup Web Audio and speech synthesis on unmount
  useEffect(() => {
    return () => {
      speechSessionRef.current += 1;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  // Drive smooth waveform progress while a transcript-synced tape is playing.
  // When speech narration is actively speaking, clamp inside the current cue so
  // utterance.onend advances cleanly to the next sentence without cutting speech off.
  useEffect(() => {
    if (!isPlaying || activeTape?.audioUrl || isScrubbing) return;
    const interval = window.setInterval(() => {
      const cueMeta = cueProgressRef.current;
      if (
        isSpeaking &&
        voiceEnabled &&
        !isMuted &&
        cueMeta &&
        cueMeta.tapeId === activeTape.id
      ) {
        if (cueMeta.usingBoundary) return;
        const elapsedSec = (performance.now() - cueMeta.startedAtMs) / 1000;
        const estimatedSec = Math.max(3, (cueMeta.charCount / 14) / Math.max(0.5, speechRate));
        const ratio = Math.min(0.95, elapsedSec / estimatedSec);
        setCurrentTime(cueMeta.startTime + cueMeta.spanDuration * ratio);
        return;
      }

      setCurrentTime((prev) => {
        if (prev + 0.25 >= duration) {
          if (safeIndex < tapes.length - 1) {
            const nextTape = tapes[safeIndex + 1];
            setActiveIndex((idx) => idx + 1);
            if (!nextTape.audioUrl && voiceEnabled && speechSupported && !isMuted) {
              speakCue(nextTape, 0);
            }
            return 0;
          }
          setIsPlaying(false);
          return duration;
        }
        return prev + 0.25;
      });
    }, 250);
    return () => window.clearInterval(interval);
  }, [
    isPlaying,
    activeTape?.audioUrl,
    activeTape?.id,
    isScrubbing,
    duration,
    safeIndex,
    tapes,
    isSpeaking,
    voiceEnabled,
    isMuted,
    speechRate,
    speechSupported,
  ]);

  // Sync HTML5 audio play/pause when audioUrl exists
  useEffect(() => {
    if (!audioRef.current || !activeTape?.audioUrl) return;
    if (isPlaying) {
      stopSpeech();
      audioRef.current.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, activeTape?.audioUrl]);

  if (!activeTape) return null;

  const togglePlay = () => {
    if (!isPlaying) {
      const restarting = currentTime >= duration - 0.5;
      const startTime = restarting ? 0 : currentTime;
      if (restarting) {
        setCurrentTime(0);
        if (audioRef.current) audioRef.current.currentTime = 0;
      }
      isPlayingRef.current = true;
      setIsPlaying(true);

      if (!activeTape.audioUrl) {
        if (ambientHissEnabled) ensureTapeRoomTone();
        if (voiceEnabled && speechSupported && !isMuted) {
          const cueIdx = Math.max(0, getCueIndexForTime(activeTape, startTime));
          speakCue(activeTape, cueIdx);
        }
      }
    } else {
      isPlayingRef.current = false;
      setIsPlaying(false);
      stopSpeech();
    }
  };

  const seekToTime = (nextSeconds: number, options?: { speakNow?: boolean; forcePlay?: boolean }) => {
    const clamped = Math.max(0, Math.min(duration, nextSeconds));
    setCurrentTime(clamped);
    if (audioRef.current && activeTape.audioUrl) {
      audioRef.current.currentTime = clamped;
    }

    if (options?.forcePlay) {
      isPlayingRef.current = true;
      setIsPlaying(true);
      if (!activeTape.audioUrl && ambientHissEnabled) ensureTapeRoomTone();
    }

    const shouldSpeak =
      !activeTape.audioUrl &&
      voiceEnabled &&
      speechSupported &&
      !isMuted &&
      (options?.speakNow ?? isPlayingRef.current);

    if (shouldSpeak) {
      const cueIdx = Math.max(0, getCueIndexForTime(activeTape, clamped));
      speakCue(activeTape, cueIdx);
    } else if (!activeTape.audioUrl && !options?.forcePlay && !isPlayingRef.current) {
      stopSpeech();
    }
  };

  const handleSelectTape = (idx: number) => {
    const normalized = (idx + tapes.length) % tapes.length;
    const nextTape = tapes[normalized];
    stopSpeech();
    setActiveIndex(normalized);
    setCurrentTime(0);
    isPlayingRef.current = true;
    setIsPlaying(true);
    if (nextTape && !nextTape.audioUrl) {
      if (ambientHissEnabled) ensureTapeRoomTone();
      if (voiceEnabled && speechSupported && !isMuted) {
        speakCue(nextTape, 0);
      }
    }
  };

  const ratioFromClientX = (clientX: number): number => {
    const rect = waveformRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return 0;
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
  };

  const handleWaveformPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isScrubbingRef.current = true;
    setIsScrubbing(true);
    stopSpeech();
    const ratio = ratioFromClientX(e.clientX);
    seekToTime(ratio * duration, { speakNow: false });
  };

  const handleWaveformPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const ratio = ratioFromClientX(e.clientX);
    setHoverRatio(ratio);
    if (isScrubbing) {
      seekToTime(ratio * duration, { speakNow: false });
    }
  };

  const handleWaveformPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbing) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore release errors
    }
    const ratio = ratioFromClientX(e.clientX);
    isScrubbingRef.current = false;
    setIsScrubbing(false);
    seekToTime(ratio * duration, { speakNow: isPlayingRef.current });
  };

  // Respond to external "Listen" buttons on landing story bands / chapters
  useEffect(() => {
    if (!tapeRequest) return;
    const idx = tapes.findIndex((t) => t.id === tapeRequest.tapeId);
    if (idx < 0) return;
    setMinimized(false);
    setExpanded(true);
    handleSelectTape(idx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tapeRequest?.nonce]);

  const handleWaveformKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      seekToTime(currentTime + 5);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      seekToTime(currentTime - 5);
    }
  };

  // Compact reopen chip when dismissed
  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        aria-label="Open oral-history cassette player"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 bg-[#151413] border border-[#c59b57]/55 text-[#ece6da] shadow-2xl hover:border-[#c83e32] transition-colors cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className={`w-4 h-4 text-[#c59b57] reel-spin ${isPlaying ? 'is-playing' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="2.5" />
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
        </svg>
        <span className="font-mono text-[11px] uppercase tracking-wider whitespace-nowrap">
          {isPlaying ? 'Playing Tape' : 'Oral History'}
        </span>
      </button>
    );
  }

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 bg-[#121110]/96 backdrop-blur-md border-t border-[#ece6da]/16 shadow-[0_-12px_36px_rgba(0,0,0,0.65)]"
      role="region"
      aria-label="Oral-history cassette player"
    >
      {/* Hidden native audio element for uploaded/linked MP3/WAV/M4A files */}
      {activeTape.audioUrl && (
        <audio
          ref={audioRef}
          src={activeTape.audioUrl}
          preload="metadata"
          onLoadedMetadata={(e) => {
            const el = e.currentTarget;
            if (Number.isFinite(el.duration) && el.duration > 0) {
              setActualDuration(el.duration);
            }
          }}
          onTimeUpdate={(e) => {
            if (!isScrubbing) setCurrentTime(e.currentTarget.currentTime);
          }}
          onEnded={() => {
            if (safeIndex < tapes.length - 1) handleSelectTape(safeIndex + 1);
            else setIsPlaying(false);
          }}
        />
      )}

      {/* Expanded Tactile Microcassette Deck */}
      {expanded && (
        <div className="border-b border-[#ece6da]/12 bg-[#161412] max-h-[72vh] overflow-y-auto">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Visual Microcassette Body */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#23201c] border border-[#ece6da]/18 p-4 shadow-inner">
                {/* Warm Archival Paper Tape Label */}
                <div className="bg-[#e8e0cf] text-[#1a1816] px-4 py-3 border border-[#b9af9b]">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[#6a261f]">
                    <span>{activeTape.tapeCode}</span>
                    <span className="tabular-case">
                      {activeTape.caseNumber ? `Case ${activeTape.caseNumber}` : activeTape.dateLabel}
                    </span>
                  </div>
                  <p className="font-display text-lg font-bold leading-snug mt-1">
                    {activeTape.title}
                  </p>
                  <p className="font-serif italic text-xs text-[#4b443b] mt-0.5">
                    {activeTape.speaker} — {activeTape.speakerRole}
                  </p>
                </div>

                {/* Tape Window with Spinning Dual Reels */}
                <div className="mt-3 bg-[#12110f] border border-[#ece6da]/12 px-5 py-4 flex items-center justify-between gap-4 relative overflow-hidden">
                  {/* Left Supply Reel */}
                  <div className="relative flex flex-col items-center">
                    <svg
                      viewBox="0 0 64 64"
                      className={`w-14 h-14 text-[#d8d0bf] reel-spin ${isPlaying ? 'is-playing' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <circle cx="32" cy="32" r="26" stroke="rgba(197,155,87,0.35)" strokeWidth={Math.max(3, 12 - progressRatio * 9)} />
                      <circle cx="32" cy="32" r="14" stroke="#e8e0cf" strokeWidth="2.2" />
                      <path d="M32 18v8M32 38v8M18 32h8M38 32h8M22 22l5.5 5.5M36.5 36.5L42 42" stroke="#e8e0cf" />
                      <circle cx="32" cy="32" r="5" fill="#12110f" />
                    </svg>
                  </div>

                  {/* Center Magnetic Tape Ribbon Readout */}
                  <div className="flex-1 text-center font-mono">
                    <p className="text-lg font-semibold text-[#ece6da] tabular-case tracking-widest">
                      {formatTime(currentTime)} <span className="text-[#847d70] text-xs">/ {formatTime(duration)}</span>
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#c59b57] mt-1">
                      {activeTape.audioUrl
                        ? 'Recorded Audio'
                        : voiceEnabled && speechSupported
                          ? isSpeaking
                            ? 'Reading Transcript Aloud'
                            : 'Read-Aloud · Transcript Sync'
                          : 'Transcript Sync (Voice Off)'}
                    </p>
                  </div>

                  {/* Right Take-up Reel */}
                  <div className="relative flex flex-col items-center">
                    <svg
                      viewBox="0 0 64 64"
                      className={`w-14 h-14 text-[#d8d0bf] reel-spin ${isPlaying ? 'is-playing' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <circle cx="32" cy="32" r="26" stroke="rgba(197,155,87,0.35)" strokeWidth={Math.max(3, 3 + progressRatio * 9)} />
                      <circle cx="32" cy="32" r="14" stroke="#e8e0cf" strokeWidth="2.2" />
                      <path d="M32 18v8M32 38v8M18 32h8M38 32h8M22 22l5.5 5.5M36.5 36.5L42 42" stroke="#e8e0cf" />
                      <circle cx="32" cy="32" r="5" fill="#12110f" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Read-Aloud, Room Tone & Volume Controls */}
              <div className="space-y-2.5 font-mono text-[11px] text-[#b5aea0]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {!activeTape.audioUrl && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const next = !voiceEnabled;
                          voiceEnabledRef.current = next;
                          setVoiceEnabled(next);
                          if (!next) {
                            stopSpeech();
                          } else if (isPlaying && speechSupported && !isMuted) {
                            speakCue(activeTape, Math.max(0, activeCueIndex));
                          }
                        }}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 border transition-colors cursor-pointer whitespace-nowrap ${
                          voiceEnabled && speechSupported
                            ? 'border-[#c83e32]/75 text-[#ece6da] bg-[#c83e32]/15'
                            : 'border-[#ece6da]/14 text-[#847d70]'
                        }`}
                      >
                        {voiceEnabled && speechSupported ? (
                          <Mic className="w-3.5 h-3.5 text-[#c83e32]" />
                        ) : (
                          <MicOff className="w-3.5 h-3.5" />
                        )}
                        Voice: {voiceEnabled && speechSupported ? 'On' : 'Off'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          const speeds = [0.85, 0.95, 1.1, 1.25];
                          const idx = speeds.indexOf(speechRate);
                          const nextRate = speeds[(idx + 1) % speeds.length];
                          speechRateRef.current = nextRate;
                          setSpeechRate(nextRate);
                          if (isPlaying && voiceEnabled && speechSupported && !isMuted) {
                            speakCue(activeTape, Math.max(0, activeCueIndex), { rate: nextRate });
                          }
                        }}
                        aria-label="Change narration speed"
                        className="px-2 py-1.5 border border-[#ece6da]/14 text-[#b5aea0] hover:text-[#ece6da] hover:border-[#c59b57]/55 transition-colors cursor-pointer tabular-case whitespace-nowrap"
                      >
                        {speechRate.toFixed(2).replace(/\.00$/, '')}×
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          const next = !ambientHissEnabled;
                          setAmbientHissEnabled(next);
                          if (next && isPlaying) ensureTapeRoomTone();
                        }}
                        className={`px-2.5 py-1.5 border transition-colors cursor-pointer whitespace-nowrap ${
                          ambientHissEnabled
                            ? 'border-[#c59b57]/60 text-[#c59b57]'
                            : 'border-[#ece6da]/14 text-[#847d70]'
                        }`}
                      >
                        Room Tone: {ambientHissEnabled ? 'On' : 'Off'}
                      </button>
                    </div>
                  )}

                  <div className="flex items-center gap-2 ml-auto">
                    <button
                      type="button"
                      onClick={() => {
                        const nextMuted = !isMuted;
                        isMutedRef.current = nextMuted;
                        setIsMuted(nextMuted);
                        if (nextMuted) {
                          stopSpeech();
                        } else if (isPlaying && !activeTape.audioUrl && voiceEnabled && speechSupported) {
                          speakCue(activeTape, Math.max(0, activeCueIndex));
                        }
                      }}
                      aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                      className="p-1.5 text-[#ece6da] hover:text-[#c59b57] cursor-pointer"
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={isMuted ? 0 : volume}
                      onChange={(e) => {
                        const nextVol = Number(e.target.value);
                        isMutedRef.current = false;
                        volumeRef.current = nextVol;
                        setIsMuted(false);
                        setVolume(nextVol);
                      }}
                      aria-label="Tape volume"
                      className="w-24 accent-[#c83e32] cursor-pointer"
                    />
                  </div>
                </div>

                {/* Voice Picker for Transcript Read-Aloud */}
                {!activeTape.audioUrl && speechSupported && voices.length > 0 && voiceEnabled && (
                  <label className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-[#847d70]">
                    <span className="shrink-0">Narrator</span>
                    <select
                      value={selectedVoiceURI}
                      onChange={(e) => {
                        const uri = e.target.value;
                        selectedVoiceURIRef.current = uri;
                        setSelectedVoiceURI(uri);
                        if (isPlaying && !isMuted) {
                          speakCue(activeTape, Math.max(0, activeCueIndex), { voiceURI: uri });
                        }
                      }}
                      className="flex-1 min-w-0 bg-[#100f0e] border border-[#ece6da]/14 text-[#ece6da] font-mono text-[11px] px-2 py-1 focus:outline-none focus:border-[#c59b57]"
                    >
                      {voices
                        .filter((v) => v.lang.toLowerCase().startsWith('en') || v.voiceURI === selectedVoiceURI)
                        .map((voice) => (
                          <option key={voice.voiceURI} value={voice.voiceURI}>
                            {voice.name} ({voice.lang})
                          </option>
                        ))}
                    </select>
                  </label>
                )}

                {!activeTape.audioUrl && (!speechSupported || speechError) && (
                  <p className="font-serif italic text-xs text-[#c59b57]">
                    {speechError || 'This browser does not support built-in voice read-aloud. Upload an audio file in the Editorial Desk or follow the synced transcript.'}
                  </p>
                )}
              </div>
            </div>

            {/* Right: Waveform Scrubber, Transcript Cues, and Tape Index */}
            <div className="lg:col-span-7 space-y-5">
              {/* Interactive Multi-Bar Waveform Scrubber */}
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-[#9c9588] mb-2">
                  <span>Click or drag waveform to scrub testimony</span>
                  <span className="tabular-case text-[#ece6da]">
                    {hoverRatio !== null ? `Jump to ${formatTime(hoverRatio * duration)}` : `${Math.round(progressRatio * 100)}%`}
                  </span>
                </div>

                <div
                  ref={waveformRef}
                  role="slider"
                  tabIndex={0}
                  aria-label="Audio waveform scrubber"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(duration)}
                  aria-valuenow={Math.round(currentTime)}
                  onPointerDown={handleWaveformPointerDown}
                  onPointerMove={handleWaveformPointerMove}
                  onPointerUp={handleWaveformPointerUp}
                  onPointerLeave={() => setHoverRatio(null)}
                  onKeyDown={handleWaveformKeyDown}
                  className="relative h-20 w-full bg-[#0e0d0c] border border-[#ece6da]/14 px-2 py-2 flex items-center gap-[3px] select-none touch-none cursor-ew-resize focus-visible:outline-2 focus-visible:outline-[#c83e32]"
                >
                  {activeTape.waveform.map((amp, i) => {
                    const barRatio = i / Math.max(1, activeTape.waveform.length - 1);
                    const isPlayed = barRatio <= progressRatio;
                    const isHovered =
                      hoverRatio !== null &&
                      Math.abs(barRatio - hoverRatio) < 0.04;
                    return (
                      <span
                        key={i}
                        style={{ height: `${Math.round(amp * 100)}%` }}
                        className={`flex-1 transition-colors duration-100 ${
                          isPlayed
                            ? 'bg-[#c83e32]'
                            : isHovered
                              ? 'bg-[#c59b57]'
                              : 'bg-[#ece6da]/24'
                        }`}
                      />
                    );
                  })}

                  {/* Vertical playhead needle */}
                  <span
                    aria-hidden="true"
                    style={{ left: `${progressRatio * 100}%` }}
                    className="absolute top-0 bottom-0 w-px bg-[#ece6da] pointer-events-none"
                  />
                </div>
              </div>

              {/* Synced Verbatim Oral-History Transcript Cues */}
              <div
                ref={transcriptContainerRef}
                className="bg-[#100f0e] border border-[#ece6da]/12 p-4 max-h-44 overflow-y-auto space-y-2.5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c59b57]">
                  Synced Witness Transcript · Click any line to hear it read aloud
                </p>
                {activeTape.transcript.length === 0 ? (
                  <p className="font-serif italic text-xs text-[#847d70]">
                    No transcript cues added for this recording yet.
                  </p>
                ) : (
                  activeTape.transcript.map((cue, idx) => {
                    const active = idx === activeCueIndex;
                    return (
                      <button
                        key={`${activeTape.id}-cue-${idx}`}
                        ref={active ? activeCueElRef : null}
                        type="button"
                        onClick={() => seekToTime(cue.time, { forcePlay: true, speakNow: true })}
                        className={`w-full text-left flex items-start gap-3 py-1.5 px-2 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#c83e32]/14 text-[#ece6da]'
                            : 'text-[#9c9588] hover:text-[#ece6da]'
                        }`}
                      >
                        <span className="font-mono text-[11px] tabular-case text-[#c59b57] shrink-0 pt-0.5">
                          {formatTime(cue.time)}
                        </span>
                        <span className="font-serif text-sm leading-relaxed">
                          {cue.text}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Tape Selector Row & Chapter Link */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {tapes.map((tape, idx) => (
                    <button
                      key={tape.id}
                      type="button"
                      onClick={() => handleSelectTape(idx)}
                      className={`px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                        idx === safeIndex
                          ? 'bg-[#ece6da] text-[#141312] border-[#ece6da] font-semibold'
                          : 'bg-[#121110] text-[#9c9588] border-[#ece6da]/14 hover:text-[#ece6da]'
                      }`}
                    >
                      {tape.tapeCode}
                    </button>
                  ))}
                </div>

                {linkedArticle && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenArticle(linkedArticle.id);
                      setExpanded(false);
                    }}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#c59b57] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Open Chapter
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sleek Docked Mini Cassette Bar (<= 58px height to respect 15% mobile sticky cap) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-3">
        {/* Left: Transport Buttons + Spinning Mini Reel */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleSelectTape(safeIndex - 1)}
            aria-label="Previous tape"
            className="hidden sm:inline-flex p-1.5 text-[#9c9588] hover:text-[#ece6da] cursor-pointer"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => seekToTime(currentTime - 10)}
            aria-label="Rewind 10 seconds"
            className="hidden md:inline-flex p-1.5 text-[#9c9588] hover:text-[#ece6da] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause oral history tape' : 'Play oral history tape'}
            className="w-9 h-9 bg-[#c83e32] text-white hover:bg-[#a93228] transition-colors inline-flex items-center justify-center shrink-0 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5 fill-current" />}
          </button>

          <button
            type="button"
            onClick={() => seekToTime(currentTime + 10)}
            aria-label="Forward 10 seconds"
            className="hidden md:inline-flex p-1.5 text-[#9c9588] hover:text-[#ece6da] cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => handleSelectTape(safeIndex + 1)}
            aria-label="Next tape"
            className="hidden sm:inline-flex p-1.5 text-[#9c9588] hover:text-[#ece6da] cursor-pointer"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Center: Tape Info & Mini Waveform Progress */}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex-1 min-w-0 flex items-center gap-3 text-left cursor-pointer group"
        >
          <svg
            viewBox="0 0 24 24"
            className={`hidden sm:block w-5 h-5 shrink-0 text-[#c59b57] reel-spin ${isPlaying ? 'is-playing' : ''}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="2.5" />
            <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
          </svg>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 font-mono text-[10px] text-[#c59b57] uppercase tracking-wider truncate">
              <span>{activeTape.tapeCode}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#9c9588] truncate">
                {isPlaying && activeCue ? activeTape.title : activeTape.speaker}
              </span>
            </div>
            <p
              className={`truncate leading-tight ${
                isPlaying && activeCue
                  ? 'font-serif italic text-xs sm:text-sm text-[#ece6da]'
                  : 'font-display text-sm font-semibold text-[#ece6da] group-hover:text-white'
              }`}
            >
              {isPlaying && activeCue ? activeCue.text : activeTape.title}
            </p>
          </div>

          <div className="hidden md:flex items-center gap-3 w-40 lg:w-56 shrink-0">
            <div className="flex-1 h-1 bg-[#ece6da]/15 overflow-hidden">
              <div
                className="h-full bg-[#c83e32] transition-[width] duration-150"
                style={{ width: `${progressRatio * 100}%` }}
              />
            </div>
            <span className="font-mono text-[11px] text-[#b5aea0] tabular-case">
              {formatTime(currentTime)}
            </span>
          </div>
        </button>

        {/* Right: Expand / Minimize */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? 'Collapse cassette deck' : 'Expand cassette deck'}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#ece6da]/16 font-mono text-[11px] uppercase tracking-wider text-[#ece6da] hover:border-[#c59b57] transition-colors cursor-pointer whitespace-nowrap"
          >
            {expanded ? (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Hide Deck</span>
              </>
            ) : (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Deck</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setExpanded(false);
              setMinimized(true);
            }}
            aria-label="Minimize player"
            className="p-1.5 text-[#847d70] hover:text-[#ece6da] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
