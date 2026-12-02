import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry for make.fun bounty "Send X to @hammsyyh_".
// Copies POST.json (the URL of the public X post for this entry) to /output.
const root = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(root, "POST.json"), "utf8");
const data = JSON.parse(raw) as { url?: unknown };
const statusUrlPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
if (typeof data.url !== "string" || !statusUrlPattern.test(data.url)) {
  throw new Error(
    "POST.json must contain a valid X status URL like https://x.com/<handle>/status/<id>"
  );
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/POST.json", JSON.stringify(data, null, 2) + "\n");
console.log("Wrote /output/POST.json:", data.url);
