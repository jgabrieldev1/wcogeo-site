import { CITIES, PROJECTS, STATES, type UF } from "./data";

const base = import.meta.env.BASE_URL;
const WA =
  "https://wa.me/556530273950?text=" +
  encodeURIComponent("Olá, gostaria de fazer um orçamento!");

const $ = (id: string) => document.getElementById(id) as HTMLElement;

const I: Record<string, string> = {
  city: '<path d="M3 21h18M5 21V8l6-3v16M11 21V3l8 4v14M8 10h0M8 14h0M15 10h0M15 14h0M15 18h0"/>',
  tag: '<path d="M20 12 12 20 3 11V4h7l10 8Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  doc: '<path d="M14 3H6v18h12V7l-4-4Z"/><path d="M14 3v4h4M9 13l2 2 4-4"/>',
  edu: '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
  health: '<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11Z"/><path d="M9 11h6M12 8v6"/>',
  social: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 14.5c3 0 5.5 2 5.5 5"/>',
  web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
};
const ic = (k: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;

type Product = [icon: string, name: string, text: string, wide?: boolean];
const GROUPS: [string, Product[]][] = [
  ["Gestão urbana e tributária", [
    ["city", "Geocid", "Planejamento e administração urbana com todas as informações da mancha urbana do município: cada componente construtivo e arquitetônico, uma “radiografia” da cidade em tempo real que melhora a arrecadação e apoia a justiça fiscal."],
    ["tag", "Geo PGV", "A Planta Genérica de Valores em GIS, com parâmetros de valorização e memorial de cálculo dos valores venais. Permite simulações e revisões em tempo real, explicadas de forma clara à população."],
    ["doc", "Geo Fundiária", "Regularização fundiária de imóveis urbanos com toda a documentação e peças técnicas no mapa. Prefeitura e cidadão acompanham em que etapa está cada processo."],
  ]],
  ["Políticas públicas no mapa", [
    ["edu", "Geo Educação", "Dados de matrículas, ampliação de rede, desempenho de alunos e escolas e efetividade das políticas, cruzados com a base geográfica para decidir onde investir."],
    ["health", "Geo Saúde", "Integra os levantamentos dos Agentes Comunitários de Saúde e de Endemias em mapas temáticos e gráficos: onde vivem idosos, mulheres chefes de família e outros públicos prioritários."],
    ["social", "Geo Ação Social", "Reúne as ações da área social ligadas à saúde e à educação, consolidando os serviços das secretarias em relatórios e mapas temáticos."],
  ]],
  ["Plataforma", [
    ["web", "GeoWeb", "Todos os produtos na versão web, com acesso seguro, filtros e níveis de permissão que garantem a integridade das informações e do banco de dados.", true],
  ]],
];

const STEPS = [
  ["Diagnóstico", "Entendemos as demandas de cada secretaria e o que o município já tem."],
  ["Mapeamento urbano", "Levantamento e geoprocessamento da cidade, lote a lote."],
  ["Sistema sob medida", "Configuramos os produtos certos sobre a mesma base geográfica."],
  ["GeoWeb e suporte", "Acesso seguro pela web e apoio constante da nossa equipe."],
];

const norm = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function initSite() {
  document.querySelectorAll<HTMLAnchorElement>(".wa-link").forEach((a) => {
    a.href = WA;
    a.target = "_blank";
    a.rel = "noopener";
  });
  $("yr").textContent = String(new Date().getFullYear());

  const menu = $("menu");
  const links = $("links");
  menu.onclick = () => {
    const open = links.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  };
  links.onclick = (e) => {
    if ((e.target as HTMLElement).tagName === "A") {
      links.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
    }
  };

  $("groups").innerHTML = GROUPS.map(
    ([t, cs]) =>
      `<div class="group"><h3>${t}</h3><div class="cards">${cs
        .map(
          ([k, n, d, w]) =>
            `<article class="card${w ? " wide" : ""}"><div class="ic">${ic(k)}</div><h4>${n}</h4><p>${d}</p>${
              w ? '<a href="https://geoweb.wcogeo.com/login">Acessar o GeoWeb →</a>' : ""
            }</article>`,
        )
        .join("")}</div></div>`,
  ).join("");

  $("steps").innerHTML = STEPS.map(
    ([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`,
  ).join("");

  const ufs = Object.keys(STATES) as UF[];
  const count = (u: UF) => CITIES.filter((c) => c.uf === u).length;
  const max = Math.max(...ufs.map(count));

  $("figs").innerHTML = [
    ["2003", "ano de fundação"],
    [String(CITIES.length), "prefeituras atendidas"],
    ["7", "sistemas GIS integrados"],
    ["3", "estados: MT, RO e BA"],
  ]
    .map(([b, s]) => `<div class="fig"><b>${b}</b><span>${s}</span></div>`)
    .join("");

  $("bars").innerHTML = ufs
    .map(
      (u) =>
        `<div><div class="h">${STATES[u]}<span>${count(u)}</span></div><div class="t"><i style="width:${Math.max(
          4,
          (count(u) / max) * 100,
        )}%"></i></div></div>`,
    )
    .join("");

  let uf = "";
  const q = $("q") as HTMLInputElement;
  const chips = $("chips");
  const ufb = $("uf");
  ufb.innerHTML = [["", "Todos"], ...ufs.map((u) => [u, u])]
    .map(
      ([v, t]) =>
        `<button type="button" data-u="${v}" aria-pressed="${v === ""}">${t}</button>`,
    )
    .join("");
  const draw = () => {
    const f = CITIES.filter(
      (c) => (!uf || c.uf === uf) && norm(c.name).includes(norm(q.value)),
    ).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    chips.innerHTML = f.length
      ? f.map((c) => `<span>${c.name}<small>${c.uf}</small></span>`).join("")
      : `<p class="none">Sua cidade ainda não está aqui. <a href="${WA}" target="_blank" rel="noopener">Fale com a gente.</a></p>`;
  };
  ufb.onclick = (e) => {
    const b = (e.target as HTMLElement).closest("button");
    if (!b) return;
    uf = b.dataset.u ?? "";
    ufb
      .querySelectorAll("button")
      .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    draw();
  };
  q.oninput = draw;
  draw();

  $("projs").innerHTML = PROJECTS.map(
    (p) =>
      `<article class="proj"><img src="${base}img/${p.img}.jpg" alt="Imagem aérea de ${p.city}" width="1200" height="900"><div><h3>${p.city} · ${p.uf}</h3><dl><dt>Serviço</dt><dd>Mapeamento urbano e geoprocessamento</dd><dt>Cliente</dt><dd>Prefeitura Municipal</dd><dt>Ano</dt><dd>${p.year}</dd><dt>Imagem</dt><dd>Completa</dd></dl></div></article>`,
  ).join("");
}
