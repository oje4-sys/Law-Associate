import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Tauri expects a fixed port and does not tolerate the dev server picking a
// different one, so we fail loudly instead of silently reassigning.
const host = process.env.TAURI_DEV_HOST;

export default defineConfig({
  plugins: [react()],
  // Prevent Vite from obscuring Rust errors during `tauri dev`.
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
    host: host || false,
    hmr: host
      ? {
          protocol: "ws",
          host,
          port: 1421,
        }
      : undefined,
    watch: {
      // Tauri sources are watched by the Rust toolchain, not Vite.
      ignored: ["**/src-tauri/**"],
    },
  },
  // Produce a build compatible with the Tauri webview target.
  build: {
    target: "es2021",
    minify: "esbuild",
    sourcemap: false,
  },
});
