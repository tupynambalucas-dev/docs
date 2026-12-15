import "dotenv/config";
import { spawnSync } from "child_process";

process.env.NODE_ENV = "production";

console.info("[Ecosystem Docs Build] Clearing previous build artifacts...");
spawnSync("pnpm", ["exec", "docusaurus", "clear"], {
  stdio: "inherit",
  shell: true,
});

const result = spawnSync("pnpm", ["exec", "docusaurus", "build"], {
  stdio: "inherit",
  shell: true,
});

process.exit(result.status ?? 0);
