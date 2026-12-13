import { CHAIN_REGISTRY, type ChainRegistryEntry } from "../lib/chainRegistry";

function roleLabel(chain: ChainRegistryEntry): string {
  if (chain.role === "initial-execution") return "INITIAL TESTNET";
  if (chain.role === "read-only") return "READ-ONLY";
  return "RESEARCH CANDIDATE";
}

export default function NetworkRegistryPanel() {
  return (
    <section className="panel" aria-label="Qryntex network registry">
      <div className="panel-head">
        <div>
          <span className="overline">MULTICHAIN EXPANSION · CANONICAL REGISTRY</span>
          <h2>One intelligence layer. Multiple networks.</h2>
          <p>Architecture is multichain-native; Base Sepolia remains the initial execution environment. Registry inclusion does not mean every adapter or feature is integrated.</p>
        </div>
        <span className="environment-chip">BASE-FIRST</span>
      </div>
      <div className="protocol-list">
        {CHAIN_REGISTRY.map((chain) => (
          <article className="protocol-row" key={chain.caip2}>
            <span className="project-glyph">{chain.namespace === "eip155" ? "EVM" : chain.namespace}</span>
            <div>
              <b>{chain.name}</b>
              <small>{chain.caip2} · {chain.environment.toUpperCase()} · {chain.nativeCurrency.symbol}</small>
              <small>{chain.capabilities.join(" · ")}</small>
            </div>
            <strong>{roleLabel(chain)}</strong>
            <span className={chain.writesEnabled ? "source-status live" : "source-status pending"}>
              <i />{chain.writesEnabled ? "TESTNET WRITES" : "NO WRITES"}
            </span>
          </article>
        ))}
      </div>
      <p className="panel-source">Mainnet and expansion candidates are read-only/research-only. No bridge execution, cross-chain signing or mainnet transaction writes are enabled. Network support is feature-specific and must be validated independently.</p>
    </section>
  );
}
