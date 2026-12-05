import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Home from '../../app/page';

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }) => <a href={href} {...props}>{children}</a>,
}));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock('../../app/hooks/useLastRead', () => ({
  useLastRead: () => ({
    lastRead: { surahNumber: 2, surahName: 'Al-Baqarah', ayahNumber: 255 },
  }),
}));

vi.mock('../../app/lib/verseOfDay', () => ({
  getVerseOfDay: () => ({ surahNumber: 1, ayahNumber: 1, surahName: 'Al-Fatihah', totalAyahs: 7 }),
}));

vi.mock('../../app/lib/api', () => ({
  getAyahMultipleEditions: vi.fn().mockResolvedValue({
    data: [
      { text: 'بِسْمِ اللّٰهِ' },
      { text: 'In the name of Allah' },
    ],
  }),
}));

describe('Home page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('links Last Read to #ayah-{n}, routes My Notes to /notes, and shares Verse of the Day', async () => {
    render(<Home />);

    const resumeLink = screen.getByRole('link', { name: /Last Read/i });
    expect(resumeLink).toHaveAttribute('href', '/surah/2#ayah-255');

    const notesLink = screen.getByRole('link', { name: /My Notes/i });
    expect(notesLink).toHaveAttribute('href', '/notes');

    const shareBtn = screen.getByRole('button', { name: /Share verse/i });
    await waitFor(() => expect(shareBtn).not.toBeDisabled());

    fireEvent.click(shareBtn);
    await waitFor(() => {
      expect(navigator.share).toHaveBeenCalledWith(
        expect.objectContaining({
          title: 'Verse of the Day — Surah Al-Fatihah',
          text: expect.stringContaining('In the name of Allah'),
        })
      );
    });
  });
});
