/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.logamdigital.com",
      },
    ],
  },
};

module.exports = nextConfig;
