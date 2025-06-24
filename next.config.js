/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['localhost','chapchap.marshsoft.org','chapchap.b-cdn.net','chapchap.marshsoft.tech'],
    },
    logging: {
        fetches: {
          fullUrl: true,
          hmrRefreshes: true,
        },
      },
    
};

module.exports = nextConfig;
