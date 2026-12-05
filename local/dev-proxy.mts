import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { readFileSync } from 'node:fs';

const upstreamOrigin = 'https://dev.saintpeterandpaul.org';
const candidateStyles = new URL('./styles/candidate.css', import.meta.url);

function headersFrom(upstream: Response): Record<string, string> {
  const headers = Object.fromEntries(upstream.headers);
  delete headers['content-encoding'];
  delete headers['content-length'];
  delete headers['transfer-encoding'];
  return headers;
}

function styleTag(): string {
  return `<style>${readFileSync(candidateStyles, 'utf8')}</style>`;
}

function localTitle(html: string): string {
  return html.replace(/<title>(.*?)<\/title>/i, '<title>LOCAL: $1</title>');
}

createServer(async (request: IncomingMessage, response: ServerResponse) => {
  if (request.url === '/__ready') return response.end('ready');

  try {
    const upstream = await fetch(new URL(request.url, upstreamOrigin), { redirect: 'manual' });
    const headers = headersFrom(upstream);
    const contentType = upstream.headers.get('content-type') ?? '';

    if (contentType.includes('text/html')) {
      const html = localTitle(await upstream.text()).replace('</head>', `${styleTag()}</head>`);
      response.writeHead(upstream.status, headers).end(html);
    } else {
      response.writeHead(upstream.status, headers).end(Buffer.from(await upstream.arrayBuffer()));
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    response.writeHead(502, { 'content-type': 'text/plain' }).end(`Dev proxy failed: ${message}`);
  }
}).listen(4173, '127.0.0.1');
