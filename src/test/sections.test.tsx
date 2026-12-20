import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ComingSoonSection } from "@/components/ComingSoonSection/ComingSoonSection";
import { BusinessSection } from "@/components/BusinessSection/BusinessSection";
import { InfrastructureSection } from "@/components/InfrastructureSection/InfrastructureSection";

const PRODUITS = ["MySalary", "Job-Get", "TeachMe", "LucidNews", "ShopSnap", "PaperclipIT", "StackLLM Skills"];

describe("Coming Soon", () => {
  it("affiche les sept produits en trois groupes", () => {
    render(<ComingSoonSection />);
    for (const nom of PRODUITS) {
      expect(screen.getByRole("heading", { name: nom })).toBeInTheDocument();
    }
    expect(screen.getByRole("heading", { name: "In development" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Operational · hosting next" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Available" })).toBeInTheDocument();
  });

  it("ne contient aucun lien vers les dépôts privés", () => {
    const { container } = render(<ComingSoonSection />);
    expect(container.querySelectorAll("a[href]")).toHaveLength(0);
  });

  it("donne un statut honnête, sans pourcentage ni date", () => {
    const { container } = render(<ComingSoonSection />);
    expect(screen.getAllByText("Operational · not hosted yet")).toHaveLength(3);
    container.querySelectorAll("style").forEach((style) => style.remove());
    expect(container.textContent).not.toMatch(/\d+\s?%|20\d\d/);
  });

  it("propose une démo sur chaque carte", () => {
    render(<ComingSoonSection />);
    expect(screen.getAllByRole("button", { name: /request a demo/i })).toHaveLength(PRODUITS.length);
  });
});

describe("Parcours demande de démo", () => {
  it("le clic sur une carte prépare le message de contact", async () => {
    render(
      <>
        <ComingSoonSection />
        <section id="contact">
          <textarea id="contact-message" />
        </section>
      </>,
    );
    const carte = screen.getByRole("heading", { name: "ShopSnap" }).closest("div.relative") as HTMLElement;
    await userEvent.click(within(carte.parentElement as HTMLElement).getByRole("button", { name: /request a demo/i }));
    expect((document.getElementById("contact-message") as HTMLTextAreaElement).value).toBe(
      "Hi, I'd like to see a demo of ShopSnap.",
    );
  });
});

describe("StackLLM : sites clients", () => {
  it("cite les deux sites sans lien, avec l'état de l'hébergement", () => {
    const { container } = render(<BusinessSection />);
    expect(screen.getByRole("heading", { name: "H MODE" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Linda Pet Services" })).toBeInTheDocument();
    expect(screen.getAllByText(/Hosting in progress/)).toHaveLength(2);
    const liens = [...container.querySelectorAll("a[href]")].map((a) => a.getAttribute("href"));
    expect(liens).toEqual(["https://github.com/StackLLM"]);
  });
});

describe("Infrastructure", () => {
  it("présente les six domaines", () => {
    render(<InfrastructureSection />);
    for (const titre of [
      "VPS hosting",
      "Platforms (PaaS)",
      "Backend-as-a-service & Postgres",
      "LLMs with RAG",
      "DevOps, end to end",
      "Security foundations",
    ]) {
      expect(screen.getByRole("heading", { name: titre })).toBeInTheDocument();
    }
  });
});
