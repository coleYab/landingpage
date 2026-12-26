/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingIncludes: {
    "/api/**/*": ["./storage/**/*"],
    "/admin": ["./storage/**/*"],
    "/resources/**/*": ["./content/**/*"],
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
