import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_TEXT = "$46,213 tomorrow — BTC fails $47,954 again after the $50,445 rejection and sweeps the $46,667 low, because the Fed just hiked and promised more.";

const trimmedLength = ENTRY_TEXT.trim().length;
if (trimmedLength < 1 || trimmedLength > 160) {
  console.error(`Invalid entry length: ${trimmedLength} (must be 1-160)`);
  process.exit(1);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(path.join("/output", "entry.txt"), ENTRY_TEXT + "\n");
