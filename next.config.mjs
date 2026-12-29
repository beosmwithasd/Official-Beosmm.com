/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/blog",
        destination: "/insights",
        permanent: true,
      },
      {
        source: "/blog/:slug",
        destination: "/insights/:slug",
        permanent: true,
      },
      {
        source: "/marketing",
        destination: "/digital-marketing",
        permanent: true,
      },
      {
        source: "/ai",
        destination: "/ai-technology",
        permanent: true,
      },
      {
        source: "/career",
        destination: "/career-skills",
        permanent: true,
      },
      {
        source: "/experience",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/work",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/work/:slug",
        destination: "/case-studies",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
