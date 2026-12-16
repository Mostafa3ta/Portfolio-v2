/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Stable first-party CV URL: /cv → Google Drive. Not permanent, so swapping the Drive file never gets stuck in browser caches.
      { source: '/cv', destination: 'https://drive.google.com/file/d/1orLEWUzGVhNENqga6Nei8P9fbCU-21yT/view', permanent: false },
      // The old projects archive now lives in the Work section of the home page.
      { source: '/projects', destination: '/#work', permanent: true },
    ];
  },
};

export default nextConfig;
