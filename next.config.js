/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['localhost','chapchap.marshsoft.org','chapchap.b-cdn.net'],
    },
    logging: {
        fetches: {
          fullUrl: true,
          hmrRefreshes: true,
        },
      },
    
};

module.exports = nextConfig;
