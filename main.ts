import fs from "fs";
import path from "path";

process.umask(0o022);

const line =
  "I asked my AI assistant to remind me to relax; since Tuesday it pings me hourly: 'Relaxation overdue. Shall I schedule a breakdown?'";

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n", { mode: 0o644 });
