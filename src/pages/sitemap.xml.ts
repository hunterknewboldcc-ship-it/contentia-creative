import { getCollection } from "astro:content";

const site = "https://contentiacreative.com";
const pageSize = 2;

function urlEntry(loc: string, lastmod?: string) {
  return `  <url>
    <loc>${loc}</loc>
    ${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}
  </url>`;
}

export async function GET() {
  const blogPosts = (await getCollection("blog")).filter((entry) => !entry.data.draft);
  const services = await getCollection("services");
  const caseStudies = await getCollection("case-studies");

  const blogPageCount = Math.max(1, Math.ceil(blogPosts.length / pageSize));

  const urls = [
    urlEntry(`${site}/`),
    urlEntry(`${site}/about/`),
    urlEntry(`${site}/contact/`),
    urlEntry(`${site}/services/`),
    urlEntry(`${site}/work/`),
    urlEntry(`${site}/blog/`),
    ...Array.from({ length: Math.max(0, blogPageCount - 1) }, (_, index) => urlEntry(`${site}/blog/page/${index + 2}/`)),
    ...services.map((service) => urlEntry(`${site}/services/${service.slug}/`)),
    ...caseStudies.map((caseStudy) => urlEntry(`${site}/work/${caseStudy.slug}/`)),
    ...blogPosts.map((post) => urlEntry(`${site}/blog/${post.slug}/`)),
  ];

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
      },
    },
  );
}
