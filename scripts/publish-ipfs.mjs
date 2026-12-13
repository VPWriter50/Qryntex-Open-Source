import { readdir, readFile, stat, mkdir, writeFile, appendFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";

export function normalizeApiEndpoint(value) {
  const url = new URL(value);
  if (url.protocol !== "https:") throw new Error("IPFS_API_URL must use HTTPS.");
  if (url.username || url.password) throw new Error("Do not put API credentials in IPFS_API_URL; use the GitHub secret.");
  if (!url.pathname.replace(/\/+$/, "").endsWith("/api/v0")) {
    throw new Error("IPFS_API_URL must point to a Kubo-compatible /api/v0 endpoint.");
  }
  url.search = "";
  url.hash = "";
  return url.toString().replace(/\/+$/, "");
}

export function isCidV1(value) {
  return typeof value === "string" && /^b[a-z2-7]{20,}$/.test(value);
}

export function buildGatewayUrl(gateway, cid) {
  const base = new URL(gateway);
  if (base.protocol !== "https:") throw new Error("IPFS_GATEWAY_URL must use HTTPS.");
  if (base.username || base.password) throw new Error("Do not put gateway credentials in the URL.");
  return new URL("/ipfs/" + cid + "/", base.origin).toString();
}

async function collectFiles(root, directory = root) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === ".DS_Store") continue;
    const absolute = join(directory, entry.name);
    if (entry.isSymbolicLink()) throw new Error("Refusing to publish a symbolic link: " + relative(root, absolute));
    if (entry.isDirectory()) files.push(...await collectFiles(root, absolute));
    else if (entry.isFile()) files.push(absolute);
  }
  return files;
}

async function main() {
  const apiBase = normalizeApiEndpoint(process.env.IPFS_API_URL || "");
  const token = process.env.IPFS_API_TOKEN || "";
  const gateway = process.env.IPFS_GATEWAY_URL || "";
  if (!token) throw new Error("Missing IPFS_API_TOKEN secret.");
  if (!gateway) throw new Error("Missing IPFS_GATEWAY_URL repository variable.");
  const root = join(process.cwd(), "dist");
  const indexPath = join(root, "index.html");
  if (!(await stat(indexPath).catch(() => null))?.isFile()) throw new Error("dist/index.html is missing. Run the IPFS build first.");
  const files = (await collectFiles(root)).sort();
  if (!files.length) throw new Error("The IPFS build contains no files.");

  const form = new FormData();
  for (const file of files) {
    const bytes = await readFile(file);
    const path = relative(root, file).split(sep).join("/");
    form.append("file", new Blob([bytes]), path);
  }

  const endpoint = new URL(apiBase + "/add");
  endpoint.searchParams.set("wrap-with-directory", "true");
  endpoint.searchParams.set("pin", "true");
  endpoint.searchParams.set("cid-version", "1");
  endpoint.searchParams.set("raw-leaves", "true");
  endpoint.searchParams.set("progress", "false");
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { authorization: "Bearer " + token },
    body: form,
    signal: AbortSignal.timeout(180_000)
  });
  const responseText = await response.text();
  if (!response.ok) throw new Error("IPFS upload failed with HTTP " + response.status + ". Check the provider endpoint, API compatibility, token permissions and quota without exposing the secret.");
  const records = responseText.trim().split(/\r?\n/).filter(Boolean).map(line => JSON.parse(line));
  const rootRecord = records.at(-1);
  const cid = rootRecord?.Hash || rootRecord?.Cid?.["/"];
  if (!isCidV1(cid)) throw new Error("The IPFS API did not return a valid CIDv1 root directory hash.");

  const gatewayUrl = buildGatewayUrl(gateway, cid);
  let gatewayStatus = "not-checked";
  try {
    const check = await fetch(gatewayUrl, { redirect: "follow", signal: AbortSignal.timeout(45_000) });
    const html = await check.text();
    if (!check.ok || !html.includes('id="root"')) throw new Error("Gateway returned HTTP " + check.status + " or did not serve the Qryntex application shell.");
    gatewayStatus = "HTTP " + check.status;
  } catch (error) {
    throw new Error("The content was uploaded and pinned as " + cid + ", but gateway verification failed: " + (error instanceof Error ? error.message : String(error)) + ". Keep the CID for recovery; do not republish blindly.");
  }

  const manifest = {
    product: "Qryntex 2.0",
    releaseType: "public-testnet-frontend",
    sourceCommit: process.env.GITHUB_SHA || "local",
    cid,
    gatewayUrl,
    gatewayStatus,
    providerApiHost: new URL(apiBase).host,
    files: files.length,
    publishedAt: new Date().toISOString(),
    networkExecution: "Base Sepolia (84532)",
    notes: "Immutable IPFS frontend publication. API services remain on the existing Cloudflare Worker. This does not deploy or modify smart contracts."
  };
  await mkdir("release", { recursive: true });
  await writeFile("release/qryntex-ipfs-release.json", JSON.stringify(manifest, null, 2) + "\n");
  if (process.env.GITHUB_STEP_SUMMARY) {
    await appendFile(process.env.GITHUB_STEP_SUMMARY,
      "## Qryntex 2.0 IPFS publication\n\n" +
      "- CID: " + cid + "\n" +
      "- Gateway: " + gatewayUrl + "\n" +
      "- Gateway check: " + gatewayStatus + "\n" +
      "- Source commit: " + manifest.sourceCommit + "\n" +
      "- Files: " + files.length + "\n" +
      "- Published: " + manifest.publishedAt + "\n\n" +
      "This publication does not deploy contracts or alter the Cloudflare Worker.\n");
  }
  if (process.env.GITHUB_OUTPUT) {
    await appendFile(process.env.GITHUB_OUTPUT, "cid=" + cid + "\ngateway_url=" + gatewayUrl + "\n");
  }
  process.stdout.write("Pinned Qryntex IPFS release: " + cid + "\nGateway: " + gatewayUrl + "\nFiles: " + files.length + "\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => {
    process.stderr.write("IPFS publication stopped: " + (error instanceof Error ? error.message : String(error)) + "\n");
    process.exitCode = 1;
  });
}
