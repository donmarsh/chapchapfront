/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['localhost','chapchap.b-cdn.net','api.chapchapmall.com','pub-f001782cf29246a4ae1eda4c928cc17f.r2.dev'],
    },
    logging: {
        fetches: {
          fullUrl: true,
          hmrRefreshes: true,
        },
      },
    
};

module.exports = nextConfig;
