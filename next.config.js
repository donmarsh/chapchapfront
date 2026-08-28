/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['localhost','chapchap.b-cdn.net','api.chapchapmall.com'],
    },
    logging: {
        fetches: {
          fullUrl: true,
          hmrRefreshes: true,
        },
      },
    
};

module.exports = nextConfig;
