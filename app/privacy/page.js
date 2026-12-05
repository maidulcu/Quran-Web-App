import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | Al-Quran',
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-sm ring-1 ring-outline-variant/40 dark:ring-outline-variant-dark/40">
        <h1 className="text-headline-lg-mobile font-display font-semibold text-primary dark:text-primary-300 mb-2">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 font-body">
          Al-Quran by Dynamic Web Lab · Last updated: 15 August 2026
        </p>

        <section className="space-y-4 text-gray-700 dark:text-gray-300 font-body text-sm leading-relaxed">
          <p>
            This Privacy Policy explains how the <strong>Al-Quran</strong> mobile application
            (&ldquo;the App&rdquo;) handles information. The App is provided by{' '}
            <strong>Dynamic Web Lab</strong> and is designed as a reader and audio player for the
            Holy Quran. We are committed to protecting your privacy.
          </p>

          <h2 className="text-base font-semibold text-gray-900 dark:text-white pt-2">Information We Store On Your Device</h2>
          <p>
            The App lets you bookmark verses, write personal notes, track your reading progress, and
            customise settings (theme, font, translation, and word-by-word preferences). This
            information is stored <strong>locally on your device</strong> using the device&rsquo;s
            secure storage and is <strong>never transmitted to us or to any third party</strong>.
            Uninstalling the App removes this data.
          </p>

          <h2 className="text-base font-semibold text-gray-900 dark:text-white pt-2">Network Activity</h2>
          <p>
            To display Quran text, translations, tafsir, and audio recitations, the App fetches
            content from public Quran APIs (<code>api.alquran.cloud</code> and{' '}
            <code>api.quran.com</code>) and may stream audio files. These requests contain only the
            content you request &mdash; <strong>no personal information</strong> is sent with them.
          </p>

          <h2 className="text-base font-semibold text-gray-900 dark:text-white pt-2">Permissions Used</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Internet</strong> &mdash; to fetch Quran content and audio.</li>
            <li><strong>Access Network State</strong> &mdash; to detect connectivity for offline mode.</li>
            <li><strong>Vibrate</strong> &mdash; optional feedback during audio playback.</li>
            <li><strong>Wake Lock</strong> &mdash; to keep the screen awake while playing audio.</li>
          </ul>

          <h2 className="text-base font-semibold text-gray-900 dark:text-white pt-2">Analytics, Advertising &amp; Children</h2>
          <p>
            The App does <strong>not</strong> use advertising, analytics, or any tracking SDKs, and
            does not collect location data. It is suitable for users of all ages, including children,
            and collects no personal data from any user.
          </p>

          <h2 className="text-base font-semibold text-gray-900 dark:text-white pt-2">Your Choices</h2>
          <p>
            You may delete all locally stored data at any time by clearing the App&rsquo;s data or
            uninstalling the App from your device.
          </p>

          <h2 className="text-base font-semibold text-gray-900 dark:text-white pt-2">Contact</h2>
          <p>
            If you have any questions about this Privacy Policy, contact us at{' '}
            <a href="mailto:privacy@dynamicweblab.com" className="text-primary hover:underline">
              privacy@dynamicweblab.com
            </a>{' '}
            or visit{' '}
            <a href="https://dynamicweblab.com" className="text-primary hover:underline">
              dynamicweblab.com
            </a>.
          </p>

          <p className="text-xs text-gray-400 dark:text-gray-500 pt-2">
            This policy may be updated from time to time. Material changes will be reflected by the
            &ldquo;Last updated&rdquo; date above.
          </p>
        </section>

        <div className="mt-6">
          <Link href="/" className="text-primary font-medium text-sm hover:underline">
            &larr; Back to Al-Quran
          </Link>
        </div>
      </div>
    </div>
  );
}
