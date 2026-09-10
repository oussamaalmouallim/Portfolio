import { useEffect, useState } from "react";

/** Point de rupture `md` de Tailwind : en dessous, c'est le layout mobile. */
const MOBILE = "(max-width: 767.98px)";

/**
 * Vrai quand l'écran utilise le layout mobile.
 *
 * La valeur est lue dès le premier rendu : sans ça, la page s'afficherait une
 * fraction de seconde en version bureau avant de basculer.
 */
export function useMobile(query: string = MOBILE): boolean {
  const [mobile, setMobile] = useState(() =>
    typeof window === "undefined" ? false : window.matchMedia(query).matches
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const sync = () => setMobile(mql.matches);
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, [query]);

  return mobile;
}
