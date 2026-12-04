// A tiny static file server for local previews and checks. No dependencies.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
};

export function serve(root, port = 0) {
  const base = resolve(root);
  const server = createServer(async (request, response) => {
    const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const file = normalize(join(base, path.endsWith("/") ? `${path}index.html` : path));
    // Never serve anything outside the project folder.
    if (file !== base && !file.startsWith(base + sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    try {
      const body = await readFile(file);
      response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
      response.end(body);
    } catch {
      const notFound = await readFile(join(base, "404.html")).catch(() => "Not found");
      response.writeHead(404, { "content-type": TYPES[".html"] });
      response.end(notFound);
    }
  });
  return new Promise((resolveServer) => {
    server.listen(port, "127.0.0.1", () => {
      resolveServer({ url: `http://127.0.0.1:${server.address().port}/`, close: () => server.close() });
    });
  });
}
