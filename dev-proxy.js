const http = require('node:http');

const upstreamOrigin = 'https://dev.saintpeterandpaul.org';
const style = '<style>a.calendar-popover-trigger{display:inline-flex;align-items:center;min-height:24px}</style>';

function headersFrom(upstream) {
  const headers = Object.fromEntries(upstream.headers);
  delete headers['content-encoding'];
  delete headers['content-length'];
  delete headers['transfer-encoding'];
  return headers;
}

http.createServer(async (request, response) => {
  if (request.url === '/__ready') return response.end('ready');

  try {
    const upstream = await fetch(new URL(request.url, upstreamOrigin), { redirect: 'manual' });
    const headers = headersFrom(upstream);
    const contentType = upstream.headers.get('content-type') ?? '';

    if (contentType.includes('text/html')) {
      const html = (await upstream.text()).replace('</head>', `${style}</head>`);
      response.writeHead(upstream.status, headers).end(html);
    } else {
      response.writeHead(upstream.status, headers).end(Buffer.from(await upstream.arrayBuffer()));
    }
  } catch (error) {
    response.writeHead(502, { 'content-type': 'text/plain' }).end(`Dev proxy failed: ${error.message}`);
  }
}).listen(4173, '127.0.0.1');
