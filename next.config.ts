// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactStrictMode: true,
//   async redirects() {
//     return [
//         {
//           source: "/account",
//           destination: "http://localhost:3001/account",
//           permanent: false,
//           basePath:false,


//         },
//         {
//           source: "/account/:path*",
//           destination: "http://localhost:3001/account/:path*",
//           permanent: false,
//           basePath:false,

//         },
//         {
//           source: "/tech",
//           destination: "http://localhost:3002/tech",
//           permanent: false,
//           basePath:false,
//         },
//         {
//           source: "/tech/:path*",
//           destination: "http://localhost:3002/tech/:path*",
//           permanent: false,
//           basePath:false,

//         },
//       ]
//   },
// };

// module.exports = nextConfig;

///** @type {import('next').NextConfig} */
//const nextConfig = {
 // reactStrictMode: true,
 // trailingSlash: false,
 // async rewrites() {
   // return [
     // {
//        source: "/account",
  //      destination: "http://localhost:3001/account/",
    //  },
      //{
  //      source: "/account/:path*",
    //    destination: "http://localhost:3001/account/:path*",
      //},
  //    {
    //    source: "/tech",
      //  destination: "http://localhost:3002/tech/",
   //   },
     // {
 ///       source: "/tech/:path*",
      //  destination: "http://localhost:3002/tech/:path*",
    //  },
   // ];
 // },
//};
//module.exports = nextConfig;

// Shell App next.config.js
// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactStrictMode: true,
//   assetPrefix: process.env.ASSET_PREFIX || '', // Allows override in dev
// };

// module.exports = nextConfig;

//yahan
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  async rewrites() {
    return [
      // Static asset proxying for Next.js _next files
      {
        source: '/techassist-app/_next/static/:path*',
        destination: '/api/proxy/tech-app/_next/static/:path*',
      },
      {
        source: '/techassist-app/_next/:path*',
        destination: '/api/proxy/tech-app/_next/:path*',
      },
      {
        source: '/account-app/_next/static/:path*',
        destination: '/api/proxy/nextjs-app/_next/static/:path*',
      },
      {
        source: '/account-app/_next/:path*',
        destination: '/api/proxy/nextjs-app/_next/:path*',
      },
      // Proxy API calls from services
      {
        source: '/api/techassist-app/:path*',
        destination: '/api/proxy/tech-app/api/:path*',
      },
      {
        source: '/api/account-app/:path*',
        destination: '/api/proxy/nextjs-app/api/:path*',
      },
      // Main service routes
      {
        source: '/techassist-app',
        destination: '/api/proxy/tech-app',
      },
      {
        source: '/techassist-app/:path*',
        destination: '/api/proxy/tech-app/:path*',
      },
      {
        source: '/account-app',
        destination: '/api/proxy/nextjs-app',
      },
      {
        source: '/account-app/:path*',
        destination: '/api/proxy/nextjs-app/:path*',
      },
    ];
  },
};

module.exports = nextConfig; 