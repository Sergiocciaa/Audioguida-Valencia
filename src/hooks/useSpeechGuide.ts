import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AudioTrack, GuideItem } from '../types/guide';

export type PlaybackRate = 0.8 | 1 | 1.2;

export function splitSentences(text: string): string[] {
  const parts = text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [text];
}

function selectBestItalianVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!voices.length) return null;

  const italianVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith('it')
  );
  if (!italianVoices.length) return null;

  const preferredKeywords = [
    'google italiano',
    'natural',
    'neural',
    'enhanced',
    'premium',
    'elsa',
    'isabella',
    'alice',
    'federica',
    'luca',
    'cosimo',
  ];

  const scored = italianVoices
    .map((voice) => {
      const name = voice.name.toLowerCase();
      const lang = voice.lang.toLowerCase();
      let score = 0;
      if (lang === 'it-it' || lang === 'it_it') score += 20;
      if (!voice.localService) score += 8;
      for (let i = 0; i < preferredKeywords.length; i++) {
        if (name.includes(preferredKeywords[i])) {
          score += 50 - i * 2;
        }
      }
      return { voice, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored[0]?.voice ?? italianVoices[0];
}

export function itemToAudioTrack(item: GuideItem): AudioTrack {
  return {
    id: item.id,
    kind: item.kind,
    title: item.name,
    subtitle:
      item.kind === 'monument'
        ? `${item.district} · ${item.visitMinutes} min`
        : `${item.category} · ${item.district}`,
    script: item.audioScript,
    item,
  };
}

export function useSpeechGuide() {
  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [rate, setRateState] = useState<PlaybackRate>(1);
  const [activeSentenceIndex, setActiveSentenceIndex] = useState(0);
  const [queue, setQueue] = useState<AudioTrack[]>([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>('');
  const [ttsSupported, setTtsSupported] = useState<boolean>(true);

  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const sessionRef = useRef<number>(0);
  const rateRef = useRef<PlaybackRate>(1);
  const currentTrackRef = useRef<AudioTrack | null>(null);
  const queueRef = useRef<AudioTrack[]>([]);
  const queueIndexRef = useRef<number>(0);
  const sentenceIndexRef = useRef<number>(0);

  useEffect(() => {
    rateRef.current = rate;
  }, [rate]);

  useEffect(() => {
    currentTrackRef.current = currentTrack;
  }, [currentTrack]);

  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  useEffect(() => {
    queueIndexRef.current = queueIndex;
  }, [queueIndex]);

  useEffect(() => {
    try {
      if (
        typeof window === 'undefined' ||
        !('speechSynthesis' in window) ||
        !window.speechSynthesis
      ) {
        setTtsSupported(false);
        return;
      }

      const synth = window.speechSynthesis;

      const loadVoices = () => {
        try {
          const voices = synth.getVoices();
          const best = selectBestItalianVoice(voices);
          voiceRef.current = best;
          if (best) {
            setSelectedVoiceName(best.name);
          }
        } catch {
          // Ignore voice enumeration errors in restricted environments
        }
      };

      loadVoices();
      if (typeof synth.addEventListener === 'function') {
        synth.addEventListener('voiceschanged', loadVoices);
      }
      return () => {
        try {
          if (typeof synth.removeEventListener === 'function') {
            synth.removeEventListener('voiceschanged', loadVoices);
          }
          synth.cancel();
        } catch {
          // Ignore cleanup errors
        }
      };
    } catch {
      setTtsSupported(false);
    }
  }, []);

  const speakSentenceAt = useCallback(
    (track: AudioTrack, sentenceIdx: number, sessionId: number, playbackRate: PlaybackRate) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return;
      }
      if (sessionRef.current !== sessionId) return;

      const sentences = splitSentences(track.script);
      if (sentenceIdx >= sentences.length) {
        const activeQueue = queueRef.current;
        const currentQIdx = queueIndexRef.current;
        if (activeQueue.length > 0 && currentQIdx + 1 < activeQueue.length) {
          const nextIdx = currentQIdx + 1;
          const nextTrack = activeQueue[nextIdx];
          setQueueIndex(nextIdx);
          queueIndexRef.current = nextIdx;
          setCurrentTrack(nextTrack);
          currentTrackRef.current = nextTrack;
          setActiveSentenceIndex(0);
          sentenceIndexRef.current = 0;
          setIsPlaying(true);
          setIsPaused(false);
          speakSentenceAt(nextTrack, 0, sessionId, rateRef.current);
        } else {
          setIsPlaying(false);
          setIsPaused(false);
          setActiveSentenceIndex(0);
          sentenceIndexRef.current = 0;
        }
        return;
      }

      sentenceIndexRef.current = sentenceIdx;
      setActiveSentenceIndex(sentenceIdx);

      const utterance = new SpeechSynthesisUtterance(sentences[sentenceIdx]);
      utterance.lang = 'it-IT';
      utterance.rate = playbackRate;
      utterance.pitch = 1;
      if (voiceRef.current) {
        utterance.voice = voiceRef.current;
      }

      utterance.onend = () => {
        if (sessionRef.current !== sessionId) return;
        speakSentenceAt(track, sentenceIdx + 1, sessionId, rateRef.current);
      };

      utterance.onerror = (e) => {
        if (e.error === 'interrupted' || e.error === 'canceled') return;
        if (sessionRef.current !== sessionId) return;
        setIsPlaying(false);
        setIsPaused(false);
      };

      window.speechSynthesis.speak(utterance);
    },
    []
  );

  const stop = useCallback(() => {
    sessionRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentTrack(null);
    currentTrackRef.current = null;
    setActiveSentenceIndex(0);
    sentenceIndexRef.current = 0;
    setQueue([]);
    queueRef.current = [];
    setQueueIndex(0);
    queueIndexRef.current = 0;
  }, []);

  const playTrack = useCallback(
    (track: AudioTrack, startSentence = 0) => {
      sessionRef.current += 1;
      const newSession = sessionRef.current;

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }

      setQueue([]);
      queueRef.current = [];
      setQueueIndex(0);
      queueIndexRef.current = 0;

      setCurrentTrack(track);
      currentTrackRef.current = track;
      setActiveSentenceIndex(startSentence);
      sentenceIndexRef.current = startSentence;
      setIsPlaying(true);
      setIsPaused(false);

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        speakSentenceAt(track, startSentence, newSession, rateRef.current);
      }
    },
    [speakSentenceAt]
  );

  const playItem = useCallback(
    (item: GuideItem) => {
      playTrack(itemToAudioTrack(item));
    },
    [playTrack]
  );

  const startTourQueue = useCallback(
    (items: GuideItem[]) => {
      if (!items.length) return;
      const tracks = items.map(itemToAudioTrack);
      sessionRef.current += 1;
      const newSession = sessionRef.current;

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }

      setQueue(tracks);
      queueRef.current = tracks;
      setQueueIndex(0);
      queueIndexRef.current = 0;

      setCurrentTrack(tracks[0]);
      currentTrackRef.current = tracks[0];
      setActiveSentenceIndex(0);
      sentenceIndexRef.current = 0;
      setIsPlaying(true);
      setIsPaused(false);

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        speakSentenceAt(tracks[0], 0, newSession, rateRef.current);
      }
    },
    [speakSentenceAt]
  );

  const pause = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isPlaying && !isPaused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      setIsPlaying(false);
    }
  }, [isPlaying, isPaused]);

  const resume = useCallback(() => {
    const track = currentTrackRef.current;
    if (!track) return;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
        setIsPlaying(true);
        return;
      }
      sessionRef.current += 1;
      const newSession = sessionRef.current;
      window.speechSynthesis.cancel();
      setIsPaused(false);
      setIsPlaying(true);
      speakSentenceAt(track, sentenceIndexRef.current, newSession, rateRef.current);
    }
  }, [speakSentenceAt]);

  const toggleItem = useCallback(
    (item: GuideItem) => {
      if (currentTrackRef.current?.id === item.id) {
        if (isPlaying) {
          pause();
        } else {
          resume();
        }
      } else {
        playItem(item);
      }
    },
    [isPlaying, pause, resume, playItem]
  );

  const setRate = useCallback(
    (newRate: PlaybackRate) => {
      setRateState(newRate);
      rateRef.current = newRate;
      const track = currentTrackRef.current;
      if (track && (isPlaying || isPaused)) {
        sessionRef.current += 1;
        const newSession = sessionRef.current;
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
        if (isPlaying) {
          speakSentenceAt(track, sentenceIndexRef.current, newSession, newRate);
        }
      }
    },
    [isPlaying, isPaused, speakSentenceAt]
  );

  const nextInQueue = useCallback(() => {
    if (queueRef.current.length > 0 && queueIndexRef.current + 1 < queueRef.current.length) {
      const nextIdx = queueIndexRef.current + 1;
      const nextTrack = queueRef.current[nextIdx];
      sessionRef.current += 1;
      const newSession = sessionRef.current;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setQueueIndex(nextIdx);
      queueIndexRef.current = nextIdx;
      setCurrentTrack(nextTrack);
      currentTrackRef.current = nextTrack;
      setActiveSentenceIndex(0);
      sentenceIndexRef.current = 0;
      setIsPlaying(true);
      setIsPaused(false);
      speakSentenceAt(nextTrack, 0, newSession, rateRef.current);
    }
  }, [speakSentenceAt]);

  const sentences = useMemo(
    () => (currentTrack ? splitSentences(currentTrack.script) : []),
    [currentTrack]
  );

  return {
    currentTrack,
    isPlaying,
    isPaused,
    rate,
    activeSentenceIndex,
    sentences,
    queue,
    queueIndex,
    selectedVoiceName,
    ttsSupported,
    playItem,
    playTrack,
    toggleItem,
    startTourQueue,
    nextInQueue,
    pause,
    resume,
    stop,
    setRate,
  };
}
