// A scenario records what it observed, then asserts once at the end. A bare
// expect() stops at the first mismatch, while a lifecycle bug is explained by
// the sequence that led to it, so every check is collected and printed against
// the trace.

import type { DeviceOS } from "./os";

interface Check {
  label: string;
  pass: boolean;
  detail?: string;
}

export class Verdict {
  private readonly checks: Check[] = [];

  constructor(
    readonly id: string,
    readonly title: string,
    private readonly os: DeviceOS,
  ) {}

  // `pass` is what SHOULD be true of a correct app. A false here is a defect in
  // Airhop, not in the scenario.
  check(label: string, pass: boolean, detail?: string): void {
    this.checks.push({ label, pass, detail });
    this.os.log("verdict", pass ? "PASS" : "FAIL", label);
  }

  get failed(): Check[] {
    return this.checks.filter((c) => !c.pass);
  }

  report(): string {
    const lines: string[] = [];
    lines.push("");
    lines.push(`━━━ ${this.id}: ${this.title} ━━━`);
    lines.push("");
    lines.push("TIMELINE");
    lines.push(this.os.formatTrace());
    lines.push("");
    lines.push("CHECKS");
    for (const c of this.checks) {
      lines.push(
        `  ${c.pass ? "PASS" : "FAIL"}  ${c.label}${c.detail !== undefined ? `\n         ${c.detail}` : ""}`,
      );
    }
    if (this.os.crashed !== null) {
      lines.push("");
      lines.push(`PROCESS DIED: ${this.os.crashed}`);
    }
    lines.push("");
    return lines.join("\n");
  }

  // Throw with the full account if anything a correct app would satisfy did not.
  assert(): void {
    if (this.failed.length === 0) return;
    throw new Error(this.report());
  }
}
