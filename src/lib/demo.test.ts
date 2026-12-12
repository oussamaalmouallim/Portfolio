import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { requestDemo } from "./demo";

describe("requestDemo", () => {
  beforeEach(() => {
    document.body.innerHTML = `<section id="contact"><textarea id="contact-message"></textarea></section>`;
  });
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("fait défiler jusqu'au contact et prépare le message", () => {
    requestDemo("MySalary");
    expect(document.getElementById("contact")?.scrollIntoView).toHaveBeenCalled();
    expect((document.getElementById("contact-message") as HTMLTextAreaElement).value).toBe(
      "Hi, I'd like to see a demo of MySalary.",
    );
  });

  it("n'écrase pas un message déjà commencé", () => {
    const champ = document.getElementById("contact-message") as HTMLTextAreaElement;
    champ.value = "Bonjour, j'ai une autre question";
    requestDemo("LucidNews");
    expect(champ.value).toBe("Bonjour, j'ai une autre question");
  });

  it("ne plante pas si le formulaire est absent", () => {
    document.body.innerHTML = "";
    expect(() => requestDemo("ShopSnap")).not.toThrow();
  });
});
