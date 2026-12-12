import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

afterEach(() => cleanup());

// jsdom n'a pas ces API que framer-motion et les composants Lightswind utilisent.
class ObservateurFactice {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal("IntersectionObserver", ObservateurFactice);
vi.stubGlobal("ResizeObserver", ObservateurFactice);
Element.prototype.scrollIntoView = vi.fn();
