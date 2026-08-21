import { describe, expect, it } from "vitest";
import { verifiedOnly } from "../lib/publication";
import { articles, caseStudies, frameworks, testimonials } from "../lib/content";

describe("publication controls", () => {
  it("only publishes verified records", () => {
    expect(verifiedOnly([{ id: "a", status: "verified" as const }, { id: "b", status: "draft" as const }])).toEqual([{ id: "a", status: "verified" }]);
  });

  it("does not expose draft records through public exports", () => {
    for (const collection of [articles, caseStudies, frameworks, testimonials]) {
      expect(collection.every((item) => item.status === "verified")).toBe(true);
    }
  });

  it("publishes no unverified testimonials", () => {
    expect(testimonials).toHaveLength(0);
  });
});
