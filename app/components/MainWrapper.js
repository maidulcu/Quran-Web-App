'use client';
import { useAudioState } from '../context/AudioPlayerContext';

export default function MainWrapper({ children }) {
  const { currentAyah } = useAudioState();

  return (
    <main id="main-content" className={`flex-grow transition-all ${currentAyah ? 'pb-36 md:pb-20' : 'pb-16 md:pb-0'}`}>
      {children}
    </main>
  );
}
