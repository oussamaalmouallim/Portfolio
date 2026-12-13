import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import SkillCategory from "@/components/EducationSection/SkillCategory";

describe("Technical Skills", () => {
  it("couvre l'hébergement, le DevOps, le RAG et la sécurité", () => {
    const { container } = render(<SkillCategory />);
    expect(screen.getByText("Hosting & Platforms")).toBeInTheDocument();
    expect(screen.getByText("Security")).toBeInTheDocument();
    const texte = container.textContent ?? "";
    for (const mot of ["Docker", "Kubernetes", "OWASP Top 10", "RAG", "pgvector", "FastAPI", "PostgreSQL", "CI/CD pipelines", "Nginx"]) {
      expect(texte).toContain(mot);
    }
  });
});
