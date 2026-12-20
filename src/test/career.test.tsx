import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CareerTimeline } from "@/components/CareerSection/CareerTimeline";

describe("Expérience Melko Energie", () => {
  it("mentionne le conseil juridique, les stacks, le RAG, le DevOps et la sécurité", () => {
    const { container } = render(<CareerTimeline />);
    expect(screen.getAllByText(/Melko Energie/).length).toBeGreaterThan(0);
    const texte = container.textContent ?? "";
    for (const mot of ["French legal data", "retrieval-augmented generation", "Next.js", "FastAPI", "VPS", "DevOps", "OWASP Top 10"]) {
      expect(texte).toContain(mot);
    }
  });
});
