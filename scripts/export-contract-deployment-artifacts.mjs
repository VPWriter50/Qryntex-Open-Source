import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const outputDir = resolve(root, "public/contracts");
const contracts = [
  { source: "QryntexTestToken.sol", name: "QryntexTestToken", output: "qryntex-test-token.json" },
  { source: "QryntexSettlementEscrow.sol", name: "QryntexSettlementEscrow", output: "qryntex-settlement-escrow.json" },
  { source: "EvidenceAnchor.sol", name: "EvidenceAnchor", output: "evidence-anchor.json" },
];

await mkdir(outputDir, { recursive: true });
for (const item of contracts) {
  const artifact = JSON.parse(await readFile(resolve(root, "out", item.source, item.name + ".json"), "utf8"));
  const bytecode = artifact.bytecode?.object;
  if (typeof bytecode !== "string" || !bytecode.startsWith("0x") || bytecode.length < 4) throw new Error("Missing creation bytecode for " + item.name);
  if (!Array.isArray(artifact.abi)) throw new Error("Missing ABI for " + item.name);
  await writeFile(resolve(outputDir, item.output), JSON.stringify({ contractName: item.name, compiler: "solc 0.8.24", abi: artifact.abi, bytecode }));
  console.log("Prepared browser deployment artifact:", item.output);
}
