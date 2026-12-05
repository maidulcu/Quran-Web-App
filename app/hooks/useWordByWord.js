'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { storage } from '../lib/storage';
import { getSurahWordByWord } from '../lib/api';

const WBW_KEY = 'wordByWordEnabled';

export function useWordByWord() {
  const [enabled, setEnabled] = useState(false);
  const [wordData, setWordData] = useState({});
  const [loading, setLoading] = useState(false);
  const fetchingRef = useRef(new Set());
  const loadedRef = useRef(new Set());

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
  // repeatedly: duplicate calls for the same surah while in flight are no-ops.
  const fetchSurahWords = useCallback(async (surahId) => {
    if (fetchingRef.current.has(surahId) || loadedRef.current.has(surahId)) return;
    fetchingRef.current.add(surahId);
    setLoading(true);
    try {
      const all = await getSurahWordByWord(surahId);
      loadedRef.current.add(surahId);
      setWordData(prev => ({ ...prev, [surahId]: all }));
    } catch {
      // Leave empty; lines simply render nothing.
    } finally {
      fetchingRef.current.delete(surahId);
      setLoading(fetchingRef.current.size > 0);
    }
  }, []);

  // Look up words for a single ayah from the cached surah batch.
  const getWords = useCallback((surahId, ayahNumber) => {
    return wordData[surahId]?.[ayahNumber] || [];
  }, [wordData]);

  return { enabled, toggle, fetchSurahWords, getWords, wordData, loading };
}
