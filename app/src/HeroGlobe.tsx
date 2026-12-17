import { useMemo, useState } from "react";
import { Globe3D, type Globe3DConfig, type GlobeMarker } from "./components/ui/3d-globe";
import { CITIES, PROJECTS } from "./data";

const base = import.meta.env.BASE_URL;

// o globo começa virado para o centro-oeste do Brasil (lat -13, lng -55); depois gira devagar sozinho
const config: Globe3DConfig = {
  textureUrl: `${base}3d-globe/terra.jpg`,
  bumpMapUrl: `${base}3d-globe/terra-relevo.png`,
  initialRotation: { x: -0.23, y: -0.61 },
  bumpScale: 5,
  autoRotateSpeed: 0.3,
  showAtmosphere: true,
  atmosphereColor: "#64b99a",
  atmosphereIntensity: 0.4,
  atmosphereBlur: 3.5,
  markerSize: 0.03,
  ambientIntensity: 0.7,
};

interface CityMarker extends GlobeMarker {
  uf: string;
  project?: string;
}

export default function HeroGlobe() {
  const [hovered, setHovered] = useState<CityMarker | null>(null);

  const markers = useMemo<CityMarker[]>(
    () =>
      CITIES.map((c) => {
        const p = PROJECTS.find((x) => x.city === c.name);
        return {
          lat: c.lat,
          lng: c.lng,
          uf: c.uf,
          label: c.name,
          src: p ? `${base}img/pins/${p.img}.jpg` : `${base}img/pins/pin.png`,
          size: p ? 0.05 : undefined,
          project: p ? `Mapeamento urbano · ${p.year}` : undefined,
        };
      }),
    [],
  );

  return (
    <>
      <Globe3D
        className="hero-globe"
        markers={markers}
        config={config}
        onMarkerHover={(m) => setHovered(m as CityMarker | null)}
        onMarkerClick={() => document.getElementById("clientes")?.scrollIntoView()}
      />
      <p className="globe-cap" aria-live="polite">
        {hovered ? (
          <>
            <b>Prefeitura de {hovered.label}</b> · {hovered.uf}
            {hovered.project && <span> · {hovered.project}</span>}
          </>
        ) : (
          <>
            <span className="hint-mouse">33 prefeituras no mapa · passe o mouse ou arraste o globo</span>
            <span className="hint-touch">Toque num ponto · arraste para girar</span>
          </>
        )}
      </p>
    </>
  );
}
