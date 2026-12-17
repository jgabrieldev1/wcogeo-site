import{r as t,j as a,G as r,c as d}from"./3d-globe-C6Cn0Ttj.js";const e=o=>`https://images.unsplash.com/photo-${o}?auto=format&fit=crop&w=96&h=96&q=80`,i=[{lat:40.7128,lng:-74.006,src:e("1507003211169-0a1dd7228f2d"),label:"Nova York"},{lat:51.5074,lng:-.1278,src:e("1494790108377-be9c29b29330"),label:"Londres"},{lat:35.6762,lng:139.6503,src:e("1500648767791-00dcc994a43e"),label:"Tóquio"},{lat:-33.8688,lng:151.2093,src:e("1438761681033-6461ffad8d80"),label:"Sydney"},{lat:48.8566,lng:2.3522,src:e("1506794778202-cad84cf45f1d"),label:"Paris"},{lat:28.6139,lng:77.209,src:e("1534528741775-53994a69daeb"),label:"Nova Délhi"},{lat:55.7558,lng:37.6173,src:e("1539571696357-5a69c17a67c6"),label:"Moscou"},{lat:-22.9068,lng:-43.1729,src:e("1544005313-94ddf0286df2"),label:"Rio de Janeiro"},{lat:31.2304,lng:121.4737,src:e("1519085360753-af0119f7cbe7"),label:"Xangai"},{lat:25.2048,lng:55.2708,src:e("1517841905240-472988babdf9"),label:"Dubai"},{lat:-34.6037,lng:-58.3816,src:e("1472099645785-5658abf4ff4e"),label:"Buenos Aires"},{lat:1.3521,lng:103.8198,src:e("1524504388940-b1c1722653e1"),label:"Singapura"},{lat:37.5665,lng:126.978,src:e("1599566150163-29194dcaad36"),label:"Seul"}],c={atmosphereColor:"#4da6ff",atmosphereIntensity:20,bumpScale:5,autoRotateSpeed:.3};function g({config:o}){const[l,n]=t.useState(null);return a.jsxs("div",{className:"g3d-demo",children:[a.jsx("style",{dangerouslySetInnerHTML:{__html:m}}),a.jsx(r,{className:"g3d-demo__globe",markers:i,config:{...c,...o},onMarkerHover:n}),a.jsx("p",{className:"g3d-demo__caption","aria-live":"polite",children:l?l.label:a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"g3d-demo__hint--mouse",children:"Passe o mouse numa foto"}),a.jsx("span",{className:"g3d-demo__hint--touch",children:"Toque numa foto"})]})})]})}const m=`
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
`,s="/wcogeo-site/";d.createRoot(document.getElementById("root")).render(a.jsx(t.StrictMode,{children:a.jsx(g,{config:{textureUrl:`${s}3d-globe/terra.jpg`,bumpMapUrl:`${s}3d-globe/terra-relevo.png`}})}));
