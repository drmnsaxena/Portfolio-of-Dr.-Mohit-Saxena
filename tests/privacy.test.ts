import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const content = readFileSync(resolve(process.cwd(), "lib/content.ts"), "utf8");
const publicPages = ["app/page.tsx", "app/about/page.tsx", "app/experience/page.tsx", "app/impact/page.tsx", "app/ai-rd/page.tsx"].map((path) => readFileSync(resolve(process.cwd(), path), "utf8")).join("\n");

describe("privacy guardrails", () => {
  it("does not contain the private phone number", () => expect(`${content}\n${publicPages}`).not.toMatch(/9717\s*408\s*933/));
  it("does not contain currency or financial-value claims", () => expect(`${content}\n${publicPages}`).not.toMatch(/\b(?:USD|GBP|INR)\b|\$\s*\d|£\s*\d|₹\s*\d/i));
  it("does not name the anonymized end client", () => expect(`${content}\n${publicPages}`).not.toMatch(/Haleon/i));
});
