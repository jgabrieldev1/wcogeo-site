# WCOGEO · novo site

Proposta de redesenho do site institucional da WCOGEO (geoprocessamento para prefeituras).

- `app/`: o código-fonte, em React 19 + TypeScript + Vite. O globo 3D é `app/src/components/ui/3d-globe.tsx` (three.js 0.182.0, @react-three/fiber 9.8.2, @react-three/drei 10.7.9).
- Raiz do repositório: o site já compilado, que o GitHub Pages publica (branch `main`, pasta `/`).

Páginas: `/wcogeo-site/` (o site) e `/wcogeo-site/globo/` (a demo do globo em tela cheia).

Para editar e publicar:

```bash
cd app
npm install
npm run dev      # http://localhost:5173/wcogeo-site/
npm run deploy   # typecheck + build + copia o resultado para a raiz
```

Depois, commit e push na `main`.
