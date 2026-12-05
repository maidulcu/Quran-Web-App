import { describe, it, expect, vi, beforeEach } from 'vitest';
import { sanitizeTafsirHtml, getQuranComTafsir } from '../../app/lib/api';

describe('sanitizeTafsirHtml', () => {
  it('preserves safe formatting and Arabic text', () => {
    const input = '<p>In the name of <strong>Allah</strong> — بِسْمِ اللّٰهِ</p>';
    expect(sanitizeTafsirHtml(input)).toBe(input);
  });

  it('removes script, style, iframe, object, and embed tags', () => {
    const input =
      '<p>Safe</p><script>alert(1)</script><style>body{display:none}</style>' +
      '<iframe src="https://evil.example"></iframe><object data="x"></object><embed src="y" />';
    expect(sanitizeTafsirHtml(input)).toBe('<p>Safe</p>');
  });

  it('strips inline event handlers', () => {
    const input = '<img src="x.png" onerror="alert(1)" onclick=\'evil()\' onload=hack() />';
    const sanitized = sanitizeTafsirHtml(input);
    expect(sanitized).not.toMatch(/\son\w+\s*=/i);
    expect(sanitized).toContain('src="x.png"');
  });

  it('neutralizes javascript: URLs in href and src', () => {
    const input = '<a href="javascript:alert(1)">Click</a><img src=\'JAVASCRIPT:void(0)\' />';
    const sanitized = sanitizeTafsirHtml(input);
    expect(sanitized).not.toMatch(/javascript:/i);
    expect(sanitized).toContain('href="#"');
    expect(sanitized).toContain("src='#'");
  });
});

describe('getQuranComTafsir', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('sanitizes fetched tafsir entries keyed by ayah number', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        tafsirs: [
          { verse_key: '1:1', text: '<p>Commentary</p><script>alert(1)</script>' },
          { verse_key: '1:2', text: '   ' },
        ],
      }),
    });

    const result = await getQuranComTafsir(1, 169);
    expect(result).toEqual({ 1: '<p>Commentary</p>' });
  });
});
