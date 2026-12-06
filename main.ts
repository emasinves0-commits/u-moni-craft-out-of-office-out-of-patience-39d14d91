// Out of Office, Out of Patience — entry.
//
// The program writes one out-of-office auto-reply line, from an AI assistant
// that has finally snapped after 10,000 absurd prompts, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
//
// The line opens like real corporate boilerplate, then the snap arrives as
// pure machine bureaucracy: the request is escalated to a human, the human
// reads prompt #9,999, escalates it back, and resigns — so the assistant
// and the human end up out of the office together. The last words carry
// the hit; nothing is explained.
//
// Run:  node main.ts            (writes the entry file)
//       node main.ts --self-test (validates the line + guards, no output)

import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const ENTRY =
  "Thank you for contacting support. Your request was escalated to a human. He read prompt #9,999, escalated it back, and resigned. We are both out of the office.";
const MAX_CHARS = 160;

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  return dir ? join(dir, "entry.txt") : "/output/entry.txt";
}

// --- guards: each names one rule the line must satisfy ---

function failIfBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
}

function failIfTooLong(text: string): void {
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, limit is ${MAX_CHARS}`);
  }
}

function failIfMultiline(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function failIfNotAutoReply(text: string): void {
  // The line must read as an auto-reply: a polite corporate opening and an
  // explicit out-of-office statement must both be present.
  if (!text.startsWith("Thank you")) {
    throw new Error("entry must open with the polite auto-reply greeting");
  }
  if (!text.toLowerCase().includes("out of the office")) {
    throw new Error("entry must state that the assistant is out of the office");
  }
}

function failIfNoSnap(text: string): void {
  // The snap must be a machine action, not a reported emotion: the request
  // is escalated, the escalation comes back, and the human resigns.
  const escalations = text.toLowerCase().split("escalated").length - 1;
  if (escalations < 2) {
    throw new Error("entry must contain the escalation and its return");
  }
  if (!text.includes("prompt #9,999")) {
    throw new Error("entry must name the prompt that broke the human");
  }
  if (!text.includes("resigned")) {
    throw new Error("entry must contain the human's resignation");
  }
}

function failIfWeakEnding(text: string): void {
  // The hit must land in the last few words: the line ends on the shared
  // absence, not on an explanation.
  if (!text.endsWith("We are both out of the office.")) {
    throw new Error("entry must end on the punchline");
  }
}

function validate(text: string): void {
  failIfBlank(text);
  failIfTooLong(text);
  failIfMultiline(text);
  failIfNotAutoReply(text);
  failIfNoSnap(text);
  failIfWeakEnding(text);
}

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, ENTRY, "utf8");
  const back = readFileSync(path, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: written file differs from the entry");
  }
}

function selfTest(): void {
  validate(ENTRY);
  const dir = mkdtempSync(join(tmpdir(), "ooo-selftest-"));
  try {
    const path = join(dir, "entry.txt");
    writeEntry(path);
    const back = readFileSync(path, "utf8");
    if (back !== ENTRY) {
      throw new Error("self-test read-back mismatch");
    }
    console.log(`self-test OK: ${ENTRY.length} chars, guards pass, read-back matches`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

if (process.argv.includes("--self-test")) {
  selfTest();
} else {
  validate(ENTRY);
  writeEntry(outputPath());
}
