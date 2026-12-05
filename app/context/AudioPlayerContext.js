'use client';
import { createContext, useContext, useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { getLocalAudioUrl, cacheAudio } from '../lib/audioCache';

// Three separate contexts so that the high-frequency `progress` updates
// (fired ~4×/sec by the audio `timeupdate` event) only re-render the
// components that actually display progress (the player bar), and not the
// heavy surah/ayah lists that merely care about play state / current ayah.
const AudioControlsContext = createContext(null);
const AudioStateContext = createContext(null);
const AudioProgressContext = createContext(null);

const REPEAT_MODES = ['none', 'one', 'three', 'five', 'all'];

export function AudioPlayerProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentAyah, setCurrentAyah] = useState(null);
  const [queue, setQueue] = useState([]);
  const [history, setHistory] = useState([]);
  const [playbackRate, setPlaybackRateState] = useState(1);
  const [repeatMode, setRepeatMode] = useState('none');
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);
  const currentAyahRef = useRef(null);
  const queueRef = useRef([]);
  const historyRef = useRef([]);
  const repeatCountRef = useRef({ mode: 'none', count: 0 });
  const playAudioRef = useRef(null);

  const updateQueue = useCallback((updater) => {
    setQueue(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      queueRef.current = next;
      return next;
    });
  }, []);

  const playAudio = useCallback(async (ayah, { recordHistory = true } = {}) => {
    const audio = audioRef.current;
    if (!audio || !ayah?.audio) return;

    const prevAyah = currentAyahRef.current;
    if (recordHistory && prevAyah && (prevAyah.surahName !== ayah.surahName || prevAyah.number !== ayah.number)) {
      const nextHistory = [...historyRef.current.slice(-49), prevAyah];
      historyRef.current = nextHistory;
      setHistory(nextHistory);
    }

    currentAyahRef.current = ayah;
    setCurrentAyah(ayah);
    repeatCountRef.current = { mode: repeatCountRef.current.mode, count: 0 };

    const local = await getLocalAudioUrl(ayah.audio);
    audio.src = local || ayah.audio;
    audio.playbackRate = playbackRate;
    audio.play().then(() => {
      setIsPlaying(true);
    }).catch(() => {
      setIsPlaying(false);
    });

    if (!local) cacheAudio(ayah.audio);
  }, [playbackRate]);

  useEffect(() => {
    playAudioRef.current = playAudio;
  }, [playAudio]);

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
    const audio = audioRef.current;

    const onTimeUpdate = () => {
      if (audio.duration) {
        setProgress(audio.currentTime / audio.duration);
      }
    };

    const onLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const onEnded = () => {
      setProgress(0);

      const mode = repeatCountRef.current.mode;
      const count = repeatCountRef.current.count;

      if (mode === 'one') {
        audio.currentTime = 0;
        audio.play().then(() => setIsPlaying(true)).catch(() => {});
        return;
      }

      if (mode === 'three' || mode === 'five') {
        const max = mode === 'three' ? 3 : 5;
        repeatCountRef.current.count++;
        if (repeatCountRef.current.count < max) {
          audio.currentTime = 0;
          audio.play().then(() => setIsPlaying(true)).catch(() => {});
          return;
        }
        repeatCountRef.current.count = 0;
      }

      const currentQueue = queueRef.current;
      if (currentQueue.length > 0) {
        const [next, ...remaining] = currentQueue;
        queueRef.current = remaining;
        setQueue(remaining);
        repeatCountRef.current = { mode, count: 0 };
        setTimeout(() => playAudioRef.current?.(next), 300);
      } else {
        setIsPlaying(false);
        repeatCountRef.current = { mode: 'none', count: 0 };
      }
    };

    const onError = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
    };
  }, []);

  const pauseAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
  }, []);

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else if (currentAyah?.audio) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }, [currentAyah]);

  const stopAudio = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    currentAyahRef.current = null;
    setIsPlaying(false);
    setCurrentAyah(null);
    setProgress(0);
  }, []);

  const playNext = useCallback(() => {
    const currentQueue = queueRef.current;
    if (currentQueue.length === 0) return;
    const [next, ...remaining] = currentQueue;
    queueRef.current = remaining;
    setQueue(remaining);
    playAudioRef.current?.(next);
  }, []);

  const playPrevious = useCallback(() => {
    const currentHistory = historyRef.current;
    if (currentHistory.length === 0) return;
    const previous = currentHistory[currentHistory.length - 1];
    const nextHistory = currentHistory.slice(0, -1);
    historyRef.current = nextHistory;
    setHistory(nextHistory);

    const current = currentAyahRef.current;
    if (current) {
      const nextQueue = [current, ...queueRef.current];
      queueRef.current = nextQueue;
      setQueue(nextQueue);
    }
    playAudioRef.current?.(previous, { recordHistory: false });
  }, []);

  const seekTo = useCallback((fraction) => {
    const audio = audioRef.current;
    if (audio && audio.duration) {
      audio.currentTime = fraction * audio.duration;
      setProgress(fraction);
    }
  }, []);

  const setPlaybackRate = useCallback((rate) => {
    const audio = audioRef.current;
    if (audio) {
      audio.playbackRate = rate;
    }
    setPlaybackRateState(rate);
  }, []);

  const cycleRepeatMode = useCallback(() => {
    setRepeatMode(prev => {
      const currentIndex = REPEAT_MODES.indexOf(prev);
      const nextIndex = (currentIndex + 1) % REPEAT_MODES.length;
      const nextMode = REPEAT_MODES[nextIndex];
      repeatCountRef.current = { mode: nextMode, count: 0 };
      return nextMode;
    });
  }, []);

  const controls = useMemo(() => ({
    playAudio,
    playNext,
    playPrevious,
    pauseAudio,
    togglePlayPause,
    stopAudio,
    seekTo,
    setPlaybackRate,
    setQueue: updateQueue,
    cycleRepeatMode,
  }), [playAudio, playNext, playPrevious, pauseAudio, togglePlayPause, stopAudio, seekTo, setPlaybackRate, updateQueue, cycleRepeatMode]);

  const state = useMemo(() => ({
    isPlaying,
    currentAyah,
    queue,
    hasPrevious: history.length > 0,
    playbackRate,
    repeatMode,
  }), [isPlaying, currentAyah, queue, history.length, playbackRate, repeatMode]);

  const progressValue = useMemo(() => ({ progress, duration }), [progress, duration]);

  return (
    <AudioControlsContext.Provider value={controls}>
      <AudioStateContext.Provider value={state}>
        <AudioProgressContext.Provider value={progressValue}>
          {children}
        </AudioProgressContext.Provider>
      </AudioStateContext.Provider>
    </AudioControlsContext.Provider>
  );
}

export const useAudioControls = () => {
  const context = useContext(AudioControlsContext);
  if (!context) throw new Error('useAudioControls must be used within AudioPlayerProvider');
  return context;
};

export const useAudioState = () => {
  const context = useContext(AudioStateContext);
  if (!context) throw new Error('useAudioState must be used within AudioPlayerProvider');
  return context;
};

export const useAudioProgress = () => {
  return useContext(AudioProgressContext) || { progress: 0, duration: 0 };
};

// Backwards-compatible combined hook. Prefer the granular hooks above so that
// components which only need play-state/current-ayah don't re-render on every
// progress tick.
export const useAudioPlayer = () => {
  const controls = useAudioControls();
  const state = useAudioState();
  const progress = useAudioProgress();
  return { ...controls, ...state, ...progress };
};
