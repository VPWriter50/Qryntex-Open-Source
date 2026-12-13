import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // GitHub Pages needs the repository subpath. IPFS gateways resolve
  // relative assets from the published directory/CID.
  base: mode === "ipfs" ? "./" : "/Qryntex-Open-Source/",
}));
