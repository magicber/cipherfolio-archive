import { describe, expect, it } from "vitest";

import { isSupportedDocumentFile } from "@/lib/document-validation";

describe("document upload file types", () => {
  it.each([
    { name: "notes.jpg", type: "image/jpeg" },
    { name: "notes.jpeg", type: "image/jpeg" },
    { name: "notes.png", type: "image/png" },
    { name: "notes.webp", type: "image/webp" },
    { name: "notes.pdf", type: "application/pdf" },
  ])("accepts $name", (file) => {
    expect(isSupportedDocumentFile(file)).toBe(true);
  });

  it("rejects unsupported extensions and mismatched file types", () => {
    expect(isSupportedDocumentFile({ name: "notes.svg", type: "image/svg+xml" })).toBe(false);
    expect(isSupportedDocumentFile({ name: "notes.pdf", type: "image/png" })).toBe(false);
  });
});