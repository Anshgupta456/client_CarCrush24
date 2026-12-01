/**
 * XML Sitemap Generator (/sitemap.xml)
 *
 * Requirements:
 * 1. Base URL: https://carcrush24.com (strictly non-www, https).
 * 2. Static pages included: /, /about, /how-it-works, /scrapping-process, /quote, /contact, /privacy, /terms.
 *    (Home page has trailing slash: https://carcrush24.com/, inner pages without trailing slash).
 *    Do NOT include /sitemap, /admin, /test-pin, /api or error pages.
 * 3. Static page lastmod: Fixed dates from git commit history (git log -1 --format=%cI -- <file>).
 *    Update these constants when modifying the respective source pages.
 * 4. Blog posts: Dynamic URLs (https://carcrush24.com/blogs/<slug>) fetched from the database / API.
 *    Only published, non-draft, indexed, non-deleted posts are included.
 *    lastmod is each post's real updatedAt (falling back to publishedAt or createdAt).
 * 5. /blogs index page: lastmod equals the newest blog post's lastmod.
 * 6. Output only <loc> and <lastmod>. No changefreq, no priority.
 * 7. Freshness: revalidate every 3600 seconds (ISR).
 * 8. Error handling: Throws error if backend/database is unreachable to prevent dropping blog posts.
 */

export const revalidate = 3600;

const BASE_URL = 'https://carcrush24.com';

/**
 * Static public routes to include in the XML sitemap.
 *
 * NOTE: The lastModified dates below reflect the last git commit timestamp for each
 * page's source file (`git log -1 --format=%cI -- <file>`). Update these timestamps
 * whenever page source content is modified.
 *
 * Entries can be added or removed here (e.g. removing /quote if needed).
 * Do NOT include /sitemap, /admin, /test-pin, /api, or error routes.
 */
export const STATIC_ROUTES = [
  {
    path: '/',
    // git log -1 --format=%cI -- client/src/app/page.js
    lastModified: '2026-09-15T23:28:19+05:30',
  },
  {
    path: '/about',
    // git log -1 --format=%cI -- client/src/app/about/page.js
    lastModified: '2026-10-02T21:22:08+05:30',
  },
  {
    path: '/how-it-works',
    // git log -1 --format=%cI -- client/src/app/how-it-works/page.js
    lastModified: '2026-10-02T21:22:08+05:30',
  },
  {
    path: '/scrapping-process',
    // git log -1 --format=%cI -- client/src/app/scrapping-process/page.js
    lastModified: '2026-10-02T21:22:08+05:30',
  },
  {
    path: '/quote',
    // git log -1 --format=%cI -- client/src/app/quote/page.js
    lastModified: '2026-10-02T21:22:08+05:30',
  },
  {
    path: '/contact',
    // git log -1 --format=%cI -- client/src/app/contact/page.js
    lastModified: '2026-10-02T21:22:08+05:30',
  },
  {
    path: '/privacy',
    // git log -1 --format=%cI -- client/src/app/privacy/page.js
    lastModified: '2026-10-01T13:16:21+05:30',
  },
  {
    path: '/terms',
    // git log -1 --format=%cI -- client/src/app/terms/page.js
    lastModified: '2026-10-01T13:16:21+05:30',
  },
];

/**
 * Extracts and formats the lastmod ISO timestamp for a blog post.
 */
function getBlogLastMod(blog) {
  const rawDate = blog.updatedAt || blog.publishedAt || blog.createdAt || blog.date;
  if (!rawDate) {
    throw new Error(`Blog post "${blog.slug || blog.title}" is missing date/timestamp fields.`);
  }
  const parsed = new Date(rawDate);
  if (isNaN(parsed.getTime())) {
    throw new Error(`Invalid date format for blog post "${blog.slug || blog.title}": ${rawDate}`);
  }
  return parsed.toISOString();
}

export default async function sitemap() {
  const apiBase = (
    process.env.BACKEND_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://127.0.0.1:5000'
  ).replace(/\/$/, '');

  let blogs = [];
  try {
    const res = await fetch(`${apiBase}/api/blogs`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch blogs from ${apiBase}/api/blogs (HTTP ${res.status})`);
    }

    const json = await res.json();
    if (!json || !Array.isArray(json.data)) {
      throw new Error(`Invalid response structure from ${apiBase}/api/blogs: expected json.data array`);
    }

    blogs = json.data;
  } catch (err) {
    if (err.digest === 'DYNAMIC_SERVER_USAGE' || err.message?.includes('Dynamic server usage')) {
      throw err;
    }
    // REQUIREMENT 8: If the database/API is unreachable, do not return a degraded sitemap
    // containing only static pages. Throw an error so Next.js fails or serves the last good cached version.
    console.error('[sitemap.xml] Error fetching published blogs:', err.message);
    throw new Error(`[sitemap.xml] Refusing to generate partial sitemap without blog posts: ${err.message}`);
  }

  // Filter for published posts: exclude drafts, unpublished, deleted, or noindex posts
  const publishedBlogs = blogs.filter((b) => {
    if (!b || !b.slug) return false;
    if (b.draft === true) return false;
    if (b.status && (b.status === 'draft' || b.status === 'unpublished' || b.status === 'deleted')) return false;
    if (b.published === false || b.isPublished === false) return false;
    if (b.deleted === true) return false;
    if (b.noindex === true) return false;
    return true;
  });

  if (publishedBlogs.length === 0) {
    throw new Error('[sitemap.xml] Zero published blogs found. Refusing to generate sitemap with missing blog posts.');
  }

  // Sort published blogs descending by lastmod to determine the newest post for /blogs index
  publishedBlogs.sort((a, b) => {
    const timeA = new Date(getBlogLastMod(a)).getTime();
    const timeB = new Date(getBlogLastMod(b)).getTime();
    return timeB - timeA;
  });

  const newestBlogLastMod = getBlogLastMod(publishedBlogs[0]);

  // Static route entries (home page with trailing slash, inner pages without)
  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: route.path === '/' ? `${BASE_URL}/` : `${BASE_URL}${route.path}`,
    lastModified: new Date(route.lastModified).toISOString(),
  }));

  // /blogs index entry with the newest post's lastmod
  const blogsIndexEntry = {
    url: `${BASE_URL}/blogs`,
    lastModified: newestBlogLastMod,
  };

  // Individual blog post entries
  const blogEntries = publishedBlogs.map((b) => ({
    url: `${BASE_URL}/blogs/${b.slug}`,
    lastModified: getBlogLastMod(b),
  }));

  return [...staticEntries, blogsIndexEntry, ...blogEntries];
}
