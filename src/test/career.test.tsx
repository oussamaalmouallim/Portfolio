import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CareerTimeline } from "@/components/CareerSection/CareerTimeline";

describe("Expérience Melko Energie", () => {
  it("mentionne l'infrastructure, le RAG, le DevOps et la sécurité", () => {
    const { container } = render(<CareerTimeline />);
    expect(screen.getAllByText(/Melko Energie/).length).toBeGreaterThan(0);
    const texte = container.textContent ?? "";
    for (const mot of ["retrieval-augmented generation", "VPS", "Vercel", "Supabase with PostgreSQL", "DevOps", "cybersecurity"]) {
      expect(texte).toContain(mot);
    }
  });
});
