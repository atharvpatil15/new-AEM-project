import { createServer } from 'node:http';
import { globSync, readFileSync } from 'node:fs';
import { extname } from 'node:path';
import metadata from './fixtures/metadata.json' with { type: 'json' };

const mime = {
  '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2',
  '.html': 'text/html; charset=utf-8', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

// Serve only fixture documents and the assets used by the actual EDS page.
export function createDemo() {
  const assets = new Map();
  for (const file of globSync(['blocks/*/*.{css,js}', 'scripts/*.js', 'styles/*.css',
    'fonts/*.woff2', 'icons/*.svg', 'docs/media/*.jpg', 'favicon.ico'])) {
    assets.set('/' + file.replaceAll('\\', '/').replace(/^docs\//, ''), file);
  }
  const head = readFileSync('head.html', 'utf8');
  const pages = new Map();
  for (const [path, [title, description]] of Object.entries(metadata)) {
    const plain = (path === '/' ? '/index' : path) + '.plain.html';
    const body = readFileSync('test/fixtures' + plain, 'utf8');
    pages.set(plain, body);
    pages.set(path, `<!doctype html><html lang="en"><head><meta charset="utf-8">
      <title>${title}</title><meta name="description" content="${description}">
      <meta name="theme" content="veyra">
      <script nonce="aem">window.SAMPLE_PAGEVIEWS_AT_RATE = 'off'</script>
      ${head}</head><body><header></header><main>${body}</main><footer></footer></body></html>`);
  }
  return createServer((req, res) => {
    const path = req.url.split('?')[0];
    const asset = assets.get(path);
    const body = asset ? readFileSync(asset) : pages.get(path);
    if (body === undefined) return res.writeHead(404).end();
    res.setHeader('Content-Type', asset ? mime[extname(path)] : mime['.html']);
    return res.end(body);
  });
}

if (import.meta.main) {
  createDemo().listen(4173, '127.0.0.1', () => {
    console.log('Local fixtures at http://127.0.0.1:4173/campaigns/diwali');
  });
}
