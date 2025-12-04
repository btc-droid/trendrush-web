/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // izinkan semua sumber gambar eksternal
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },

  experimental: {
    serverActions: true,
  },
};

module.exports = nextConfig;