import fs from "node:fs";
import path from "node:path";

const root = path.resolve("dist");
const indexPath = path.join(root, "index.html");

function fail(message) {
  console.error(`IPFS build verification failed: ${message}`);
  process.exit(1);
}

if (!fs.existsSync(indexPath)) fail("dist/index.html is missing");

const html = fs.readFileSync(indexPath, "utf8");
const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
if (refs.length === 0) fail("no script or stylesheet references found");

for (const ref of refs) {
  if (/^https?:\\/\\//i.test(ref)) continue;
  if (ref.startsWith("/")) fail(`root-relative HTML asset is not IPFS-safe: ${ref}`);
  const resolved = path.resolve(root, ref);
  if (!resolved.startsWith(root + path.sep)) fail(`asset path escapes dist: ${ref}`);
  if (!fs.existsSync(resolved)) fail(`HTML asset does not exist: ${ref}`);
}

const jsFiles = refs
  .filter((ref) => ref.endsWith(".js"))
  .map((ref) => path.resolve(root, ref));
for (const jsPath of jsFiles) {
  const source = fs.readFileSync(jsPath, "utf8");
  for (const match of source.matchAll(/import\(["']([^"']+)["']\)/g)) {
    const specifier = match[1];
    if (/^(https?:)?\/\//i.test(specifier) || specifier.startsWith("/")) {
      fail(`non-relative dynamic import in ${path.relative(root, jsPath)}: ${specifier}`);
    }
    const resolved = path.resolve(path.dirname(jsPath), specifier);
    if (!resolved.startsWith(root + path.sep)) fail(`dynamic import escapes dist: ${specifier}`);
    if (!fs.existsSync(resolved)) fail(`dynamic import target missing: ${specifier}`);
  }
}

console.log(`IPFS build verified: ${refs.length} HTML asset references; ${jsFiles.length} JavaScript entry files; relative dynamic imports resolve.`);
