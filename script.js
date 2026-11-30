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

/* ---------- Neu que cau de fons ---------- */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas");
  c.id = "neu";
  document.body.prepend(c);
  const x = c.getContext("2d");
  let w, h;
  // Al mòbil, quan fas scroll la barra del navegador s'amaga i innerHeight canvia.
  // Per això fem el llenç prou alt perquè no calgui redimensionar-lo mai
  // i només el recalculem si canvia l'amplada (per exemple, en girar el mòbil).
  let amplada = 0;
  const mida = () => {
    amplada = innerWidth;
    w = c.width = innerWidth;
    h = c.height = Math.max(innerHeight, screen.height);
    c.style.width = w + "px";
    c.style.height = h + "px";
  };
  mida();
  addEventListener("resize", () => { if (innerWidth !== amplada) mida(); });

  const n = innerWidth < 600 ? 100 : 180; // quantitat de floquets
  const flocs = Array.from({ length: n }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 2.4 + 0.8,
    v: Math.random() * 0.8 + 0.3,
    d: Math.random() * Math.PI * 2
  }));

  const fugaces = [];

  function pinta() {
    x.clearRect(0, 0, w, h);
    x.fillStyle = "rgba(255,255,255,.8)";
    for (const f of flocs) {
      f.y += f.v;
      f.d += 0.01;
      f.x += Math.sin(f.d) * 0.4;
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
      x.beginPath();
      x.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      x.fill();
    }
    // Estrella fugaç de tant en tant (puja el 0.004 per veure'n més)
    if (Math.random() < 0.004 && fugaces.length < 2) {
      fugaces.push({ x: Math.random() * w * 0.8, y: Math.random() * h * 0.4, vx: 7 + Math.random() * 4, vy: 3 + Math.random() * 2, l: 0 });
    }
    for (let i = fugaces.length - 1; i >= 0; i--) {
      const e = fugaces[i];
      e.x += e.vx; e.y += e.vy; e.l += 0.016;
      const a = Math.max(0, 1 - e.l);
      const cua = x.createLinearGradient(e.x, e.y, e.x - e.vx * 9, e.y - e.vy * 9);
      cua.addColorStop(0, "rgba(255,230,160," + a + ")");
      cua.addColorStop(1, "rgba(255,230,160,0)");
      x.strokeStyle = cua;
      x.lineWidth = 2;
      x.beginPath();
      x.moveTo(e.x, e.y);
      x.lineTo(e.x - e.vx * 9, e.y - e.vy * 9);
      x.stroke();
      if (e.l >= 1) fugaces.splice(i, 1);
    }
    requestAnimationFrame(pinta);
  }
  pinta();
})();