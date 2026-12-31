#!/usr/bin/env node
/**
 * Build the downloadable 8-page A4 portfolio PDF by printing index.html
 * through local headless Google Chrome / Chromium:
 *   assets/pdf/Manav_Tyagi_Portfolio.pdf
 *
 * Zero npm dependencies. Serves the project from the bundled local static
 * server so root-absolute /assets/... paths resolve identically to production.
 * Leaves the reference root Manav_Tyagi_Portfolio.pdf untouched.
 *
 * Usage:
 *   node scripts/build-pdf.mjs
 *   CHROME_BIN="/path/to/chrome" node scripts/build-pdf.mjs
 *
 * License: PolyForm Noncommercial 1.0.0 — see LICENSES.md.
 * Required Notice: Copyright © 2026 Manav Tyagi (https://manavportfolio.in)
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createStaticServer } from "./serve.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const CHROME_CANDIDATES = [
  process.env.CHROME_BIN,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

function findChrome() {
  for (const candidate of CHROME_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error(
    "Google Chrome or Chromium not found. Set CHROME_BIN to a valid executable and retry."
  );
}

function loadPortfolioMeta() {
  const sandbox = {};
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  for (const rel of ["assets/js/portfolio-data.js", "assets/js/portfolio-render.js"]) {
    const code = fs.readFileSync(path.join(ROOT, rel), "utf8");
    vm.runInContext(code, sandbox, { filename: rel });
  }
  if (!sandbox.MANAV_PORTFOLIO || !sandbox.PortfolioRender) {
    throw new Error("Could not load portfolio-data.js / portfolio-render.js.");
  }
  return sandbox.MANAV_PORTFOLIO.meta;
}

function startServer() {
  return new Promise((resolve, reject) => {
    const server = createStaticServer(ROOT);
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

function printPdf({ chrome, url, outFile }) {
  return new Promise((resolve, reject) => {
    const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "manav-pdf-chrome-"));
    const args = [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-background-networking",
      "--disable-component-update",
      "--disable-extensions",
      "--hide-scrollbars",
      "--no-pdf-header-footer",
      "--virtual-time-budget=6000",
      `--user-data-dir=${profileDir}`,
      `--print-to-pdf=${outFile}`,
      url,
    ];
    const child = spawn(chrome, args, { stdio: ["ignore", "pipe", "pipe"] });
    let stderr = "";
    child.stderr.on("data", (chunk) => {
      stderr = (stderr + chunk.toString()).slice(-4000);
    });
    const timer = setTimeout(() => child.kill("SIGKILL"), 90_000);
    child.on("error", (err) => {
      clearTimeout(timer);
      fs.rmSync(profileDir, { recursive: true, force: true });
      reject(err);
    });
    child.on("close", (code, signal) => {
      clearTimeout(timer);
      try {
        if (code !== 0) {
          throw new Error(`Chrome exited with ${signal || "status " + code}.\n${stderr.slice(-1200)}`);
        }
        if (!fs.existsSync(outFile) || fs.statSync(outFile).size < 20_000) {
          throw new Error(`Chrome did not write a valid PDF to ${outFile}.\n${stderr.slice(-1200)}`);
        }
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        fs.rmSync(profileDir, { recursive: true, force: true });
      }
    });
  });
}

async function main() {
  const meta = loadPortfolioMeta();
  const outPdf = path.join(ROOT, meta.pdf.replace(/^\.?\//, ""));
  fs.mkdirSync(path.dirname(outPdf), { recursive: true });

  let chrome;
  try {
    chrome = findChrome();
  } catch (error) {
    if (fs.existsSync(outPdf) && fs.statSync(outPdf).size >= 20_000) {
      console.warn(`! Chrome not found — keeping existing ${meta.pdfName} (rebuild skipped).`);
      console.warn(`  ${error.message}`);
      return;
    }
    throw error;
  }

  const server = await startServer();
  const { port } = server.address();
  const url = `http://127.0.0.1:${port}/index.html`;

  try {
    await printPdf({ chrome, url, outFile: outPdf });
    const sizeKb = (fs.statSync(outPdf).size / 1024).toFixed(1);
    console.log(`✓ ${path.relative(ROOT, outPdf)} (${sizeKb} KB)`);
  } finally {
    server.close();
  }
}

main().catch((error) => {
  console.error(`Build failed: ${error.message}`);
  process.exitCode = 1;
});
