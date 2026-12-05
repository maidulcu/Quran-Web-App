'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { storage } from '../lib/storage';
import { getSurahWordByWord } from '../lib/api';

const WBW_KEY = 'wordByWordEnabled';

export function useWordByWord() {
  const [enabled, setEnabled] = useState(false);
  const [wordData, setWordData] = useState({});
  const [loading, setLoading] = useState(false);
  const fetchingRef = useRef(false);

  useEffect(() => {
    storage.get(WBW_KEY).then(stored => {
      if (stored === 'true') setEnabled(true);
    }).catch(() => {});
  }, []);

  const toggle = useCallback(() => {
    setEnabled(prev => {
      const next = !prev;
      storage.set(WBW_KEY, next ? 'true' : 'false').catch(() => {});
      return next;
    });
  }, []);

  // Batch-fetch word-by-word data for a whole surah in one go. Safe to call
  // repeatedly: a second call while one is in flight is a no-op.
  const fetchSurahWords = useCallback(async (surahId) => {
    if (fetchingRef.current) return;
    if (wordData[surahId] !== undefined) return;
    fetchingRef.current = true;
    setLoading(true);
    try {
      const all = await getSurahWordByWord(surahId);
      setWordData(prev => ({ ...prev, [surahId]: all }));
    } catch {
      // Leave empty; lines simply render nothing.
    } finally {
      setLoading(false);
      fetchingRef.current = false;
    }
  }, [wordData]);

  // Look up words for a single ayah from the cached surah batch.
  const getWords = useCallback((surahId, ayahNumber) => {
    return wordData[surahId]?.[ayahNumber] || [];
  }, [wordData]);

  return { enabled, toggle, fetchSurahWords, getWords, wordData, loading };
}
