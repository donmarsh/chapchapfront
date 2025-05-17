/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['localhost','chapchap.marshsoft.org'],
    },
    logging: {
        fetches: {
          fullUrl: true,
          hmrRefreshes: true,
        },
      },
    
};

module.exports = nextConfig;
