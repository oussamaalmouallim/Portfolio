/**
 * Les dépôts des produits StackLLM sont privés : plutôt qu'un lien, chaque carte
 * propose une démo. Le bouton mène au formulaire de contact et y prépare le message,
 * sans écraser ce que le visiteur a déjà commencé à écrire.
 */
export const requestDemo = (produit: string) => {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });

  const champ = document.getElementById("contact-message") as HTMLTextAreaElement | null;
  if (champ && !champ.value.trim()) {
    champ.value = `Hi, I'd like to see a demo of ${produit}.`;
  }
};
