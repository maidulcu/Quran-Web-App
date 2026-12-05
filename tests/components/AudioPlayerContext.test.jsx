import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import {
  AudioPlayerProvider,
  useAudioControls,
  useAudioState,
} from '../../app/context/AudioPlayerContext';

vi.mock('../../app/lib/audioCache', () => ({
  getLocalAudioUrl: vi.fn().mockResolvedValue(null),
  cacheAudio: vi.fn(),
}));

describe('AudioPlayerContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.HTMLMediaElement.prototype.play = vi.fn().mockResolvedValue();
    window.HTMLMediaElement.prototype.pause = vi.fn();
  });

  const wrapper = ({ children }) => <AudioPlayerProvider>{children}</AudioPlayerProvider>;

  it('plays an ayah and tracks previous/next queue transitions', async () => {
    const { result } = renderHook(
      () => ({ controls: useAudioControls(), state: useAudioState() }),
      { wrapper }
    );

    const ayah1 = { surahName: 'Al-Fatihah', number: 1, audio: 'https://example.com/1.mp3' };
    const ayah2 = { surahName: 'Al-Fatihah', number: 2, audio: 'https://example.com/2.mp3' };
    const ayah3 = { surahName: 'Al-Fatihah', number: 3, audio: 'https://example.com/3.mp3' };

    await act(async () => {
      await result.current.controls.playAudio(ayah1);
      result.current.controls.setQueue([ayah2, ayah3]);
    });

    expect(result.current.state.currentAyah).toEqual(ayah1);
    expect(result.current.state.hasPrevious).toBe(false);
    expect(result.current.state.queue).toEqual([ayah2, ayah3]);

    await act(async () => {
      await result.current.controls.playNext();
    });

    expect(result.current.state.currentAyah).toEqual(ayah2);
    expect(result.current.state.hasPrevious).toBe(true);
    expect(result.current.state.queue).toEqual([ayah3]);

    await act(async () => {
      await result.current.controls.playPrevious();
    });

    expect(result.current.state.currentAyah).toEqual(ayah1);
    expect(result.current.state.hasPrevious).toBe(false);
    expect(result.current.state.queue).toEqual([ayah2, ayah3]);
  });
});
