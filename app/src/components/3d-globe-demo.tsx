"use client";
import { useState } from "react";
import { Globe3D, type Globe3DConfig, type GlobeMarker } from "./ui/3d-globe";

/**
 * A Terra na tela inteira, num fundo quase preto: treze pessoas do time em treze cidades. Passe o mouse numa foto (ou
 * toque nela, no celular) para ver a cidade; arraste para girar. A config que chega por prop vai por cima da da demo
 * (o endereço das texturas, num site com basePath, por exemplo).
 */

const portrait = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=96&h=96&q=80`;

export const sampleMarkers: GlobeMarker[] = [
  { lat: 40.7128, lng: -74.006, src: portrait("1507003211169-0a1dd7228f2d"), label: "Nova York" },
  { lat: 51.5074, lng: -0.1278, src: portrait("1494790108377-be9c29b29330"), label: "Londres" },
  { lat: 35.6762, lng: 139.6503, src: portrait("1500648767791-00dcc994a43e"), label: "Tóquio" },
  { lat: -33.8688, lng: 151.2093, src: portrait("1438761681033-6461ffad8d80"), label: "Sydney" },
  { lat: 48.8566, lng: 2.3522, src: portrait("1506794778202-cad84cf45f1d"), label: "Paris" },
  { lat: 28.6139, lng: 77.209, src: portrait("1534528741775-53994a69daeb"), label: "Nova Délhi" },
  { lat: 55.7558, lng: 37.6173, src: portrait("1539571696357-5a69c17a67c6"), label: "Moscou" },
  { lat: -22.9068, lng: -43.1729, src: portrait("1544005313-94ddf0286df2"), label: "Rio de Janeiro" },
  { lat: 31.2304, lng: 121.4737, src: portrait("1519085360753-af0119f7cbe7"), label: "Xangai" },
  { lat: 25.2048, lng: 55.2708, src: portrait("1517841905240-472988babdf9"), label: "Dubai" },
  { lat: -34.6037, lng: -58.3816, src: portrait("1472099645785-5658abf4ff4e"), label: "Buenos Aires" },
  { lat: 1.3521, lng: 103.8198, src: portrait("1524504388940-b1c1722653e1"), label: "Singapura" },
  { lat: 37.5665, lng: 126.978, src: portrait("1599566150163-29194dcaad36"), label: "Seul" },
];

export const sampleConfig: Globe3DConfig = {
  atmosphereColor: "#4da6ff",
  atmosphereIntensity: 20,
  bumpScale: 5,
  autoRotateSpeed: 0.3,
};

export default function Globe3DDemo({ config }: { config?: Globe3DConfig }) {
  const [hovered, setHovered] = useState<GlobeMarker | null>(null);

  return (
    <div className="g3d-demo">
      <style dangerouslySetInnerHTML={{ __html: DEMO_CSS }} />
      <Globe3D
        className="g3d-demo__globe"
        markers={sampleMarkers}
        config={{ ...sampleConfig, ...config }}
        onMarkerHover={setHovered}
      />
      <p className="g3d-demo__caption" aria-live="polite">
        {hovered ? (
          hovered.label
        ) : (
          <>
            <span className="g3d-demo__hint--mouse">Passe o mouse numa foto</span>
            <span className="g3d-demo__hint--touch">Toque numa foto</span>
          </>
        )}
      </p>
    </div>
  );
}

const DEMO_CSS = `
.g3d-demo {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100svh;
  overflow: hidden;
  background: #0a0a0a;
}
.g3d-demo .g3d-demo__globe { width: 100%; height: 100%; }
.g3d-demo__caption {
  position: absolute;
  left: 50%;
  bottom: 32px;
  translate: -50% 0;
  margin: 0;
  padding: 6px 14px;
  border: 1px solid rgb(255 255 255 / 0.1);
  border-radius: 9999px;
  background: rgb(255 255 255 / 0.04);
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  line-height: 20px;
  color: #a3a3a3;
  white-space: nowrap;
  pointer-events: none;
}
.g3d-demo__hint--touch { display: none; }
@media (hover: none) {
  .g3d-demo__hint--mouse { display: none; }
  .g3d-demo__hint--touch { display: inline; }
}
`;
