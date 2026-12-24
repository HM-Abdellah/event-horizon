import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // GitHub Pages serves project sites from /<repository-name>/.
  base: process.env.GITHUB_ACTIONS ? "/event-horizon/" : "/",
  plugins: [react()],
  test: {
    environment: "jsdom",
    clearMocks: true,
  },
});
