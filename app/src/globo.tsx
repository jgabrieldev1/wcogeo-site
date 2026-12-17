import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Globe3DDemo from "./components/3d-globe-demo";

const base = import.meta.env.BASE_URL;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Globe3DDemo
      config={{
        textureUrl: `${base}3d-globe/terra.jpg`,
        bumpMapUrl: `${base}3d-globe/terra-relevo.png`,
      }}
    />
  </StrictMode>,
);
