/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingIncludes: {
    "/api/**/*": ["./storage/**/*"],
    "/admin": ["./storage/**/*"],
    "/resources/**/*": ["./content/**/*"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/assesment",
        destination: "/ai-readiness-assessment",
        permanent: true,
      },
      {
        source: "/ai-maturity-assessment",
        destination: "/ai-readiness-assessment",
        permanent: true,
      },
      {
        source: "/service/ai-training",
        destination: "/academy",
        permanent: true,
      },
      {
        source: "/services/:service",
        destination: "/service/:service",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
