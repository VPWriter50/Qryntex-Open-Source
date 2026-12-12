/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FIREBASE_API_KEY?: string;
  readonly VITE_QRYNTEX_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
