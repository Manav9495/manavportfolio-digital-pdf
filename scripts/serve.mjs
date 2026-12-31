#!/usr/bin/env node
/**
 * Preview the Digital Portfolio PDF locally with no caching.
 *
 * The app uses root-absolute paths (/assets/...), so it must be served from
 * the project root. Responses use no-store so edits show immediately on reload.
 *
 * Usage:
 *   node scripts/serve.mjs            # http://127.0.0.1:8787
 *   node scripts/serve.mjs --port=9000
 *
 * License: PolyForm Noncommercial 1.0.0 — see LICENSES.md.
 * Required Notice: Copyright © 2026 Manav Tyagi (https://manavportfolio.in)
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".xml": "application/xml; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
};

export function createStaticServer(rootDir = ROOT) {
  return http.createServer((req, res) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    } catch {
      res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" }).end("Bad request");
      return;
    }

    let file = path.join(rootDir, pathname);
    const relative = path.relative(rootDir, file);
    if (relative.startsWith("..") || path.isAbsolute(relative)) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" }).end("Forbidden");
      return;
    }

    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      file = path.join(file, "index.html");
    }
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
      return;
    }

    const stat = fs.statSync(file);
    res.writeHead(200, {
      "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream",
      "Content-Length": stat.size,
      "Cache-Control": "no-store, must-revalidate",
      Pragma: "no-cache",
      Expires: "0",
      "X-Content-Type-Options": "nosniff",
    });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    fs.createReadStream(file).pipe(res);
  });
}

const isDirectRun =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectRun) {
  const portArg = process.argv.find((arg) => arg.startsWith("--port="));
  const PORT = Number(portArg ? portArg.slice("--port=".length) : process.env.PORT || 8787);
  const server = createStaticServer(ROOT);
  server.listen(PORT, "127.0.0.1", () => {
    console.log(`Digital Portfolio PDF preview: http://127.0.0.1:${PORT}/ (no caching)`);
  });
}
