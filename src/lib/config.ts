const url = import.meta.env.VITE_API_URL?.replace(/\/$/, '');

if (!url) {
  // Fail loudly during setup instead of showing an empty site.
  console.error('Missing VITE_API_URL. Copy .env.example to .env.local.');
}

export const config = {
  /** Address of the Admin Dashboard, which also serves the API (Neon database). */
  apiUrl: url ?? '',
  /** Final public address (no trailing slash) or the current origin. */
  siteUrl: (import.meta.env.VITE_SITE_URL?.replace(/\/$/, '') || (typeof window !== 'undefined' ? window.location.origin : '')),
  mediaBucket: 'public-media',
};
