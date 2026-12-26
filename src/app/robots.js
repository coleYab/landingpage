export default function robots() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://axonovaconsulting.co.uk";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin", "/shop/success", "/book/success", "/newsletter/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
