// os municípios atendidos, como estão no site atual da WCOGEO; coordenadas aproximadas da sede de cada município
export type UF = "MT" | "RO" | "BA";

export interface City {
  name: string;
  uf: UF;
  lat: number;
  lng: number;
}

export const STATES: Record<UF, string> = {
  MT: "Mato Grosso",
  RO: "Rondônia",
  BA: "Bahia",
};

export const CITIES: City[] = [
  { name: "Barra do Bugres", uf: "MT", lat: -15.07, lng: -57.18 },
  { name: "Campo Novo do Parecis", uf: "MT", lat: -13.67, lng: -57.89 },
  { name: "Colíder", uf: "MT", lat: -10.81, lng: -55.46 },
  { name: "Comodoro", uf: "MT", lat: -13.66, lng: -59.79 },
  { name: "Cotriguaçu", uf: "MT", lat: -9.86, lng: -58.42 },
  { name: "Diamantino", uf: "MT", lat: -14.41, lng: -56.45 },
  { name: "Guarantã do Norte", uf: "MT", lat: -9.79, lng: -54.91 },
  { name: "Itiquira", uf: "MT", lat: -17.21, lng: -54.15 },
  { name: "Juara", uf: "MT", lat: -11.26, lng: -57.52 },
  { name: "Juruena", uf: "MT", lat: -10.32, lng: -58.36 },
  { name: "Mirassol D’Oeste", uf: "MT", lat: -15.68, lng: -58.1 },
  { name: "Nobres", uf: "MT", lat: -14.72, lng: -56.33 },
  { name: "Nova Mutum", uf: "MT", lat: -13.83, lng: -56.08 },
  { name: "Nova Olímpia", uf: "MT", lat: -14.8, lng: -57.29 },
  { name: "Poconé", uf: "MT", lat: -16.26, lng: -56.62 },
  { name: "Pontes e Lacerda", uf: "MT", lat: -15.23, lng: -59.34 },
  { name: "Porto Esperidião", uf: "MT", lat: -15.86, lng: -58.47 },
  { name: "São José do Rio Claro", uf: "MT", lat: -13.44, lng: -56.72 },
  { name: "São José dos Quatro Marcos", uf: "MT", lat: -15.63, lng: -58.18 },
  { name: "Sapezal", uf: "MT", lat: -12.99, lng: -58.76 },
  { name: "Sorriso", uf: "MT", lat: -12.55, lng: -55.71 },
  { name: "Tangará da Serra", uf: "MT", lat: -14.62, lng: -57.49 },
  { name: "Vale de São Domingos", uf: "MT", lat: -15.29, lng: -59.07 },
  { name: "Vila Bela da Santíssima Trindade", uf: "MT", lat: -15.01, lng: -59.95 },
  { name: "Ariquemes", uf: "RO", lat: -9.91, lng: -63.04 },
  { name: "Colorado do Oeste", uf: "RO", lat: -13.12, lng: -60.54 },
  { name: "Guajará-Mirim", uf: "RO", lat: -10.78, lng: -65.34 },
  { name: "Jaru", uf: "RO", lat: -10.44, lng: -62.47 },
  { name: "Ji-Paraná", uf: "RO", lat: -10.88, lng: -61.95 },
  { name: "Nova Mamoré", uf: "RO", lat: -10.41, lng: -65.33 },
  { name: "Ouro Preto do Oeste", uf: "RO", lat: -10.72, lng: -62.26 },
  { name: "Rolim de Moura", uf: "RO", lat: -11.73, lng: -61.78 },
  { name: "Porto Seguro", uf: "BA", lat: -16.45, lng: -39.06 },
];

// os três projetos de mapeamento urbano do site atual: no globo, o marcador deles é a própria imagem aérea
export const PROJECTS = [
  { img: "city-nova-olimpia", city: "Nova Olímpia", uf: "MT", year: "2023" },
  { img: "city-rio-claro", city: "São José do Rio Claro", uf: "MT", year: "2022" },
  { img: "city-campo-novo", city: "Campo Novo do Parecis", uf: "MT", year: "2019" },
];
