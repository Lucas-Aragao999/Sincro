// Executa a suíte integrada e a demonstração nos dois tamanhos de tela.
import process from "node:process";
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  workers: 1,
  timeout: 45_000,
  reporter: "list",
  use: {
    baseURL: process.env.SINCRO_E2E_URL || "http://127.0.0.1:34785",
    timezoneId: "America/Sao_Paulo",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 1080 } } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
  webServer: {
    command: "npm run preview -- --mode vercel --host 127.0.0.1 --port 34784 --strictPort",
    url: "http://127.0.0.1:34784",
  },
});
