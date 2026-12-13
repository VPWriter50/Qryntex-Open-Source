import fs from "node:fs";
import path from "node:path";
import { createServer } from "node:http";

const root = path.resolve("dist");
const prefix = "/ipfs/qryntex-ci-smoke/";
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

function fail(message) {
  throw new Error(`IPFS gateway-path smoke test failed: ${message}`);
}

if (!fs.existsSync(path.join(root, "index.html"))) fail("dist/index.html is missing");

const server = createServer((request, response) => {
  const url = new URL(request.url ?? "/", "http://127.0.0.1");
  if (!url.pathname.startsWith(prefix)) {
    response.writeHead(404).end("Not found");
    return;
  }

  const relative = decodeURIComponent(url.pathname.slice(prefix.length)) || "index.html";
  const file = path.resolve(root, relative);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    response.writeHead(404).end("Not found");
    return;
  }

  response.writeHead(200, {
    "content-type": mime[path.extname(file).toLowerCase()] ?? "application/octet-stream",
    "cache-control": "no-store",
  });
  fs.createReadStream(file).pipe(response);
});

await new Promise((resolve, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", resolve);
});

try {
  const address = server.address();
  const origin = `http://127.0.0.1:${address.port}`;
  const entry = new URL(prefix, origin);
  const queue = [entry];
  const visited = new Set();

  async function check(url, kind) {
    if (url.origin !== origin || !url.pathname.startsWith(prefix)) {
      fail(`${kind} escapes the CID path: ${url.href}`);
    }
    if (visited.has(url.href)) return null;
    visited.add(url.href);

    const response = await fetch(url);
    if (!response.ok) fail(`${kind} returned HTTP ${response.status}: ${url.pathname}`);
    return { url, body: await response.text() };
  }

  while (queue.length) {
    const current = queue.shift();
    const result = await check(current, "asset");
    if (!result) continue;

    const ext = path.extname(result.url.pathname).toLowerCase();
    const refs = [];

    if (ext === ".html") {
      for (const match of result.body.matchAll(/(?:src|href)="([^"]+)"/g)) refs.push(match[1]);
    } else if (ext === ".js") {
      for (const match of result.body.matchAll(/import\(["']([^"']+)["']\)/g)) refs.push(match[1]);
    } else if (ext === ".css") {
      for (const match of result.body.matchAll(/url\(["']?([^"')]+)["']?\)/g)) refs.push(match[1]);
    }

    for (const ref of refs) {
      if (/^(?:data:|https?:|\/\/|#)/i.test(ref)) continue;
      const resolved = new URL(ref, result.url);
      if (!resolved.pathname.startsWith(prefix)) fail(`relative reference escapes CID path: ${ref}`);
      queue.push(resolved);
    }
  }

  console.log(`CID-path smoke test passed: ${visited.size} local resources served under ${prefix}`);
} finally {
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
}
