import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const ROOT = process.cwd();
const API_DIR = path.join(ROOT, "src", "app", "api");
const TEMP_API_DIR = path.join(ROOT, ".api-backup-mobile-build");

function restoreApi() {
  if (fs.existsSync(TEMP_API_DIR) && !fs.existsSync(API_DIR)) {
    fs.renameSync(TEMP_API_DIR, API_DIR);
  }
}

try {
  // Temporarily move server-only API routes aside for static Capacitor export
  if (fs.existsSync(API_DIR)) {
    if (fs.existsSync(TEMP_API_DIR)) {
      fs.rmSync(TEMP_API_DIR, { recursive: true, force: true });
    }
    fs.renameSync(API_DIR, TEMP_API_DIR);
  }

  console.log("Building static mobile bundle (out/) for iOS & Android...");
  execSync("npx next build", {
    stdio: "inherit",
    env: {
      ...process.env,
      CAPACITOR_BUILD: "1",
      NEXT_PUBLIC_IS_NATIVE_BUILD: "1",
      NEXT_PUBLIC_API_BASE_URL:
        process.env.NEXT_PUBLIC_API_BASE_URL ||
        "https://trust-your-local.vercel.app",
    },
  });
  console.log("Mobile static export ready in out/!");
} finally {
  restoreApi();
}
