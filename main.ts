// A late excuse with a witness problem: the audience was toiletries,
// they demanded an encore, and a performer does not walk out on that.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "Sorry I'm late: my shower playlist hit a song I had to finish performing for an audience of shampoo bottles, and they demanded an encore.";

const MAX_CHARS = 200;

function insist(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

// One sentence only, so it fits in a single breath at the door.
insist(line.length >= 40, "too short to land");
insist(line.length <= MAX_CHARS, `over ${MAX_CHARS} chars: ${line.length}`);
insist(!/[\r\n]/.test(line), "must stay on one line");
insist(line.trim() === line, "no padded edges");
insist(!line.includes("  "), "no double spaces");
insist(line.endsWith("."), "end it like you mean it");
insist(line.split(".").length === 2, "exactly one sentence");

// Plain ASCII only, so it pastes cleanly into any chat box.
insist(/^[\x20-\x7e]+$/.test(line), "plain ASCII only");

// Specific beats generic: the shower concert and its encore must appear.
insist(line.includes("shower playlist"), "name the scene of the crime");
insist(line.includes("shampoo bottles"), "name the audience");
insist(line.includes("encore"), "the encore is the delay");
insist(!line.toLowerCase().includes("traffic"), "no traffic cliche");
insist(line.startsWith("Sorry I'm late:"), "open with the apology, then the concert");

const outputDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, "entry.txt");
const payload = line + "\n";
writeFileSync(target, payload, "utf8");

const roundTrip = readFileSync(target, "utf8");
insist(roundTrip === payload, "entry.txt differs from the line");

process.stdout.write(payload);
