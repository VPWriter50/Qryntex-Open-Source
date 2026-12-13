import { readdir, readFile, stat, mkdir, writeFile, appendFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";

export function normalizeGatewayUrl(value) {
  const url = new URL(value);
  if (url.protocol !== "https:") throw new Error("IPFS_GATEWAY_URL must use HTTPS.");
  if (url.username || url.password) throw new Error("Do not put gateway credentials in the URL.");
  if (url.pathname !== "/" || url.search || url.hash) throw new Error("IPFS_GATEWAY_URL must be a stable gateway origin without a path, query or fragment.");
  return url.origin;
}

export function isCidV1(value) {
  return typeof value === "string" && /^b[a-z2-7]{20,}$/.test(value);
}

export function buildGatewayUrl(gateway, cid) {
  return normalizeGatewayUrl(gateway) + "/ipfs/" + cid + "/";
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
  const token = process.env.PINATA_JWT || "";
  const gateway = process.env.IPFS_GATEWAY_URL || "";
  if (!token) throw new Error("Missing PINATA_JWT GitHub Actions environment secret.");
  if (!gateway) throw new Error("Missing IPFS_GATEWAY_URL GitHub Actions variable.");
  const gatewayOrigin = normalizeGatewayUrl(gateway);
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
  form.append("pinataMetadata", JSON.stringify({
    name: "Qryntex 2.0 public testnet frontend",
    keyvalues: {
      product: "Qryntex 2.0",
      releaseType: "public-testnet-frontend",
      sourceCommit: process.env.GITHUB_SHA || "local"
    }
  }));
  form.append("pinataOptions", JSON.stringify({ cidVersion: 1 }));

  const response = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
    method: "POST",
    headers: { authorization: "Bearer " + token },
    body: form,
    signal: AbortSignal.timeout(180_000)
  });
  if (!response.ok) throw new Error("Pinata upload failed with HTTP " + response.status + ". Check API-key permissions, account quota and folder-upload support without exposing the secret.");
  const result = await response.json();
  const cid = result?.IpfsHash;
  if (!isCidV1(cid)) throw new Error("Pinata did not return a valid CIDv1 directory hash.");

  const gatewayUrl = buildGatewayUrl(gatewayOrigin, cid);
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
    provider: "Pinata",
    sourceCommit: process.env.GITHUB_SHA || "local",
    cid,
    gatewayUrl,
    gatewayOrigin,
    gatewayStatus,
    pinSizeBytes: Number.isFinite(result.PinSize) ? result.PinSize : null,
    files: files.length,
    publishedAt: result.Timestamp || new Date().toISOString(),
    networkExecution: "Base Sepolia (84532)",
    notes: "Immutable IPFS frontend publication. The existing Cloudflare Worker remains the API service layer. This does not deploy or modify smart contracts."
  };
  await mkdir("release", { recursive: true });
  await writeFile("release/qryntex-ipfs-release.json", JSON.stringify(manifest, null, 2) + "\n");
  if (process.env.GITHUB_STEP_SUMMARY) {
    await appendFile(process.env.GITHUB_STEP_SUMMARY,
      "## Qryntex 2.0 IPFS publication\n\n" +
      "- Provider: Pinata\n" +
      "- CID: " + cid + "\n" +
      "- Gateway: " + gatewayUrl + "\n" +
      "- Gateway check: " + gatewayStatus + "\n" +
      "- Source commit: " + manifest.sourceCommit + "\n" +
      "- Files: " + files.length + "\n" +
      "- Pin size: " + (manifest.pinSizeBytes ?? "not reported") + " bytes\n" +
      "- Published: " + manifest.publishedAt + "\n\n" +
      "This publication does not deploy contracts or alter the Cloudflare Worker.\n");
  }
  if (process.env.GITHUB_OUTPUT) {
    await appendFile(process.env.GITHUB_OUTPUT, "cid=" + cid + "\ngateway_url=" + gatewayUrl + "\n");
  }
  process.stdout.write("Pinned Qryntex IPFS release with Pinata: " + cid + "\nGateway: " + gatewayUrl + "\nFiles: " + files.length + "\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => {
    process.stderr.write("IPFS publication stopped: " + (error instanceof Error ? error.message : String(error)) + "\n");
    process.exitCode = 1;
  });
}
