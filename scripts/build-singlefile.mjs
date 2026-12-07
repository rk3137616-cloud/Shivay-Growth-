import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const docsDir = path.join(rootDir, "docs");

execSync("npx vite build", {
  stdio: "inherit",
  env: { ...process.env, GITHUB_ACTIONS: "true" },
});

let html = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

// Inline built stylesheet(s)
html = html.replace(
  /<link\s+rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,
  (_match, href) => {
    const relPath = href.replace(/^\.\//, "").replace(/^\//, "");
    const cssPath = path.join(distDir, relPath);
    if (!fs.existsSync(cssPath)) return _match;
    const css = fs.readFileSync(cssPath, "utf8").replace(/<\/style>/gi, "<\\/style>");
    return `<style>${css}</style>`;
  }
);

// Inline built module script(s) safely using a UTF-8 safe base64 data URI module
// so </script> or special characters inside JS never break inline HTML parsing
html = html.replace(
  /<script\s+type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g,
  (_match, src) => {
    const relPath = src.replace(/^\.\//, "").replace(/^\//, "");
    const jsPath = path.join(distDir, relPath);
    if (!fs.existsSync(jsPath)) return _match;
    const jsBuffer = fs.readFileSync(jsPath);
    const hasClosingScript = jsBuffer.toString("utf8").toLowerCase().includes("</script");
    if (!hasClosingScript) {
      return `<script type="module">${jsBuffer.toString("utf8")}</script>`;
    }
    const b64 = jsBuffer.toString("base64");
    return `<script type="module" src="data:text/javascript;base64,${b64}"></script>`;
  }
);

fs.mkdirSync(docsDir, { recursive: true });
fs.writeFileSync(path.join(docsDir, "index.html"), html, "utf8");

const sizeKb = (Buffer.byteLength(html, "utf8") / 1024).toFixed(1);
console.log(`Generated standalone single-file site: docs/index.html (${sizeKb} KB)`);
