// Cloudflare Pages Middleware: Markdown for Agents (Accept: text/markdown)
// Serves clean Markdown representations for AI agents across /, /read, and /book-club
// while preserving full HTML for browsers.

const LINK_HEADER =
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json", ' +
  '</llms.txt>; rel="describedby"; type="text/markdown", ' +
  '</.well-known/agent-skills/index.json>; rel="https://agentskills.io/rel/index"; type="application/json", ' +
  '</sitemap.xml>; rel="sitemap"; type="application/xml"';

const MD_ROUTES = {
  '/': '/assets/md/index.md',
  '/index.html': '/assets/md/index.md',
  '/read': '/assets/md/read.md',
  '/read.html': '/assets/md/read.md',
  '/book-club': '/assets/md/book-club.md',
  '/book-club.html': '/assets/md/book-club.md',
};

function prefersMarkdown(acceptHeader) {
  if (!acceptHeader) return false;
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes('text/markdown')) return false;
  if (/text\/markdown\s*;\s*q=0(?:\.0+)?(?:\s*,|$)/.test(lower)) return false;
  return true;
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const mdPath = MD_ROUTES[url.pathname];

  if (mdPath && (request.method === 'GET' || request.method === 'HEAD') && prefersMarkdown(request.headers.get('Accept'))) {
    const mdUrl = new URL(mdPath, url.origin);
    const mdRes = await env.ASSETS.fetch(new Request(mdUrl.toString(), { method: 'GET' }));
    if (mdRes.ok) {
      const text = await mdRes.text();
      const approxTokens = Math.max(1, Math.ceil(text.length / 4));
      return new Response(request.method === 'HEAD' ? null : text, {
        status: 200,
        headers: {
          'Content-Type': 'text/markdown; charset=utf-8',
          'Vary': 'Accept',
          'X-Markdown-Tokens': String(approxTokens),
          'Content-Signal': 'ai-train=yes, search=yes, ai-input=yes',
          'Link': LINK_HEADER,
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }
  }

  const response = await context.next();
  if (mdPath) {
    const headers = new Headers(response.headers);
    headers.set('Vary', 'Accept');
    headers.set('Link', LINK_HEADER);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
  return response;
}
