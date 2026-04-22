const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3456;
const INFERNO_HOST = 'localhost';
const INFERNO_PORT = 80;

const server = http.createServer((req, res) => {
  // Serve index.html for root
  if (req.url === '/' || req.url === '/index.html') {
    const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);
    return;
  }

  // Proxy /api/* requests to Inferno
  if (req.url.startsWith('/api')) {
    const options = {
      hostname: INFERNO_HOST,
      port: INFERNO_PORT,
      path: req.url,
      method: req.method,
      headers: { ...req.headers, host: `${INFERNO_HOST}:${INFERNO_PORT}` }
    };

    const proxyReq = http.request(options, (proxyRes) => {
      res.writeHead(proxyRes.statusCode, {
        ...proxyRes.headers,
        'Access-Control-Allow-Origin': '*'
      });
      proxyRes.pipe(res);
    });

    proxyReq.on('error', (err) => {
      console.error('Proxy error:', err.message);
      res.writeHead(502, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Proxy error: ' + err.message }));
    });

    req.pipe(proxyReq);
    return;
  }

  // 404 for everything else
  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`🔥 Inferno Dashboard running at http://localhost:${PORT}`);
  console.log(`   Proxying /api/* → http://${INFERNO_HOST}:${INFERNO_PORT}/api/*`);
});
