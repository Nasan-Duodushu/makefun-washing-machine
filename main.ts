// The Funniest Thing Your Washing Machine Would Say — make.fun entry.
// The program writes one line (<=280 chars) in the washing machine's
// own deadpan voice to /output/entry.txt: the drum's-eye view of a
// stain that has outlasted every wash, pre-treat and prayer.
import { mkdirSync, writeFileSync } from "node:fs";

class WashingMachineLine {
  readonly text: string;
  readonly limit = 280;

  constructor(text: string) {
    this.text = text;
  }

  check(): void {
    if (this.text.length < 1 || this.text.length > this.limit) {
      throw new Error(`entry is ${this.text.length} chars, gate needs 1-${this.limit}`);
    }
    if (this.text.trim().length === 0) {
      throw new Error("entry must not be only whitespace");
    }
    if (this.text.includes("\n")) {
      throw new Error("entry must be a single line");
    }
  }

  deliver(path: string): void {
    this.check();
    mkdirSync("/output", { recursive: true });
    writeFileSync(path, this.text, "utf8");
    console.log(`wrote ${this.text.length} chars to ${path}`);
  }
}

const line = new WashingMachineLine(
  "That stain has survived three of my washes, a pre-treat and a prayer. I respect it now. It lives here."
);
line.deliver("/output/entry.txt");
