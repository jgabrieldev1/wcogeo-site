import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import HeroGlobe from "./HeroGlobe";
import { initSite } from "./site";

initSite();

createRoot(document.getElementById("globe-root")!).render(
  <StrictMode>
    <HeroGlobe />
  </StrictMode>,
);
