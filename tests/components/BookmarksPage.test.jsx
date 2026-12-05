import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Bookmarks from '../../app/bookmarks/page';

const mockClearBookmarks = vi.fn();
const mockRemoveBookmark = vi.fn();

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }) => <a href={href} {...props}>{children}</a>,
}));

vi.mock('../../app/hooks/useBookmarks', () => ({
  useBookmarks: () => ({
    isLoading: false,
    bookmarks: [
      {
        surahNumber: 2,
        surahName: 'Al-Baqarah',
        number: 255,
        text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ',
        savedAt: 1700000000000,
      },
    ],
    removeBookmark: mockRemoveBookmark,
    clearBookmarks: mockClearBookmarks,
  }),
}));

describe('Bookmarks page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('links ayah bookmarks to #ayah-{number} and wires Clear All and Edit delete', () => {
    render(<Bookmarks />);

    const link = screen.getByRole('link', { name: /Go to Ayah/i });
    expect(link).toHaveAttribute('href', '/surah/2#ayah-255');

    fireEvent.click(screen.getByRole('button', { name: /Clear All/i }));
    expect(mockClearBookmarks).toHaveBeenCalledOnce();

    fireEvent.click(screen.getByRole('button', { name: /Edit/i }));
    fireEvent.click(screen.getByRole('button', { name: /Remove bookmark/i }));
    expect(mockRemoveBookmark).toHaveBeenCalledWith(2, 255);
  });
});
