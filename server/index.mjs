import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const guide = await readFile(new URL('../content/guide.json', import.meta.url));
const routes = new Map([
  ['/api/health', JSON.stringify({ status: 'ok' })],
  ['/api/v1/guide', guide],
]);

const server = createServer((request, response) => {
  const path = request.url.split('?')[0];
  const content = routes.get(path);
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-cache',
  };

  if (!content) {
    response.writeHead(404, headers).end(JSON.stringify({ error: 'Không tìm thấy đường dẫn' }));
    return;
  }
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { ...headers, Allow: 'GET, HEAD' })
      .end(JSON.stringify({ error: 'Phương thức không được hỗ trợ' }));
    return;
  }

  response.writeHead(200, headers).end(request.method === 'HEAD' ? undefined : content);
});

const host = process.env.HOST ?? '0.0.0.0';
const port = Number(process.env.PORT ?? 3000);
server.listen(port, host, () => {
  console.log(`Gym API: http://${host}:${server.address().port}`);
});
