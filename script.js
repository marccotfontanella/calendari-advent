/* =====================================================
   CONFIGURACIÓ
   BLOQUEIG_PER_DATA = false → totes les finestres obertes (per provar tu)
   BLOQUEIG_PER_DATA = true  → només s'obre la d'avui i les anteriors
   Quan ho tinguis tot fet, canvia-ho a true.
   ===================================================== */
const BLOQUEIG_PER_DATA = true;
const ANY = 2026;
const SEMILLA = 2026; // canvia el número per barrejar les finestres d'una altra manera

const $ = id => document.getElementById(id);

$("titol").textContent = TITOL_PAGINA;
$("subtitol").textContent = SUBTITOL_PAGINA;
$("peu").textContent = PEU_PAGINA;
document.title = TITOL_PAGINA;

/* ---------- Quines finestres es poden obrir ---------- */
const ara = new Date();
function obert(d) {
  if (!BLOQUEIG_PER_DATA) return true;
  if (ara.getFullYear() > ANY) return true;
  return ara.getFullYear() === ANY && ara.getMonth() === 11 && ara.getDate() >= d;
}

/* ---------- Recordar quines ja s'han vist (només en aquest navegador) ---------- */
let vistos = [];
try { vistos = JSON.parse(localStorage.getItem("advent-vistos") || "[]"); } catch (e) {}
function desa(d) {
  if (!vistos.includes(d)) vistos.push(d);
  try { localStorage.setItem("advent-vistos", JSON.stringify(vistos)); } catch (e) {}
}

/* ---------- Crear les finestres ---------- */
const grid = $("grid");
const portes = [];

for (let d = 1; d <= 24; d++) {
  const b = document.createElement("button");
  b.className = "door";
  b.textContent = d;
  b.setAttribute("aria-label", "Dia " + d);

  const render = () => {
    b.classList.toggle("locked", !obert(d));
    b.classList.toggle("ready", obert(d) && !vistos.includes(d));
    b.classList.toggle("opened", vistos.includes(d));
  };
  render();

  b.addEventListener("click", () => {
    if (!obert(d)) {
      b.animate([{ transform: "translateX(-4px)" }, { transform: "translateX(4px)" }, { transform: "none" }], { duration: 200 });
      return;
    }
    mostraDia(d);
    desa(d);
    render();
  });

  if (d === 24) b.classList.add("big");
  portes.push(b);
}

/* Barreja fixa: l'ordre és sempre el mateix cada cop que s'obre la pàgina */
let s = SEMILLA;
const rnd = () => {
  s |= 0; s = s + 0x6D2B79F5 | 0;
  let t = Math.imul(s ^ s >>> 15, 1 | s);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
for (let i = portes.length - 1; i > 0; i--) {
  const j = Math.floor(rnd() * (i + 1));
  [portes[i], portes[j]] = [portes[j], portes[i]];
}
portes.forEach(p => grid.appendChild(p));

/* ---------- Targeta del dia: títol, foto i missatge ---------- */
function mostraDia(d) {
  const dia = DIES[d] || {};
  $("cDay").textContent = "Dia " + d;
  $("cTitol").textContent = dia.titol || "";
  $("cMsg").textContent = dia.text || "";

  const img = $("cImg");
  if (dia.foto) {
    img.style.display = "block";
    img.onerror = () => { img.style.display = "none"; };
    img.alt = "Foto del dia " + d;
    img.src = dia.foto;
  } else {
    img.style.display = "none";
  }

  $("overlay").classList.add("on");
  $("close").focus();
}

function tanca() { $("overlay").classList.remove("on"); }
$("close").addEventListener("click", tanca);
$("overlay").addEventListener("click", e => { if (e.target.id === "overlay") tanca(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") tanca(); });

/* ---------- Neu que cau de fons ----------
   Va amb animacions CSS (les fa el processador gràfic), així no depèn
   del scroll ni de la barra del navegador del mòbil. */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cont = document.createElement("div");
  cont.id = "neu";
  document.body.prepend(cont);

  const n = innerWidth < 600 ? 70 : 140; // quantitat de floquets
  for (let i = 0; i < n; i++) {
    const f = document.createElement("span");
    const r = Math.random() * 2.4 + 0.8;
    f.className = "floc";
    f.style.left = Math.random() * 100 + "%";
    f.style.width = f.style.height = r * 2 + "px";
    f.style.animationDuration = 9 + Math.random() * 10 + "s";
    f.style.animationDelay = -Math.random() * 18 + "s";
    f.style.setProperty("--drift", Math.random() * 80 - 40 + "px");
    cont.appendChild(f);
  }

  // Estrella fugaç de tant en tant
  function fuga() {
    const e = document.createElement("div");
    e.className = "fugac";
    e.style.left = Math.random() * 50 + "%";
    e.style.top = 5 + Math.random() * 30 + "%";
    e.addEventListener("animationend", () => e.remove());
    cont.appendChild(e);
    setTimeout(fuga, 4000 + Math.random() * 5000);
  }
  setTimeout(fuga, 2500);
})();