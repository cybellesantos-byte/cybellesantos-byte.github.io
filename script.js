/* =====================================================
   PORTFÓLIO · CYBELLE MARTINS
   Interações em JavaScript puro
   ===================================================== */

const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
const $$ = (seletor, raiz = document) => [...raiz.querySelectorAll(seletor)];

const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Armazenamento seguro (pode falhar em modo privado) ----------
const guardar = (chave, valor) => { try { localStorage.setItem(chave, valor); } catch (_) {} };
const ler = (chave) => { try { return localStorage.getItem(chave); } catch (_) { return null; } };

// ========== 1. TEMA ==========
// O portfólio tem um único tema: o céu estrelado (escuro).
document.documentElement.setAttribute("data-tema", "escuro");

// ========== 2. MENU MOBILE ==========
const btnMenu = $("#btn-menu");
const menu = $("#menu");

function fecharMenu() {
  menu.classList.remove("aberto");
  btnMenu.setAttribute("aria-expanded", "false");
}

btnMenu.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  btnMenu.setAttribute("aria-expanded", String(aberto));
});
$$("a", menu).forEach((link) => link.addEventListener("click", fecharMenu));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharMenu(); });

// ========== 3. BARRA DE PROGRESSO ==========
const barra = $("#progresso");
function atualizarProgresso() {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  barra.style.width = total > 0 ? `${(window.scrollY / total) * 100}%` : "0";
}
window.addEventListener("scroll", atualizarProgresso, { passive: true });
atualizarProgresso();

// ========== 4. LINK ATIVO NO MENU ==========
const linksMenu = $$(".menu a[href^='#']:not(.menu-cta)");
const secoes = linksMenu.map((l) => $(l.getAttribute("href"))).filter(Boolean);

const observadorMenu = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      linksMenu.forEach((l) => l.classList.toggle("ativo", l.getAttribute("href") === `#${entrada.target.id}`));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
secoes.forEach((s) => observadorMenu.observe(s));

// ========== 5. ANIMAÇÃO AO ROLAR ==========
const observadorReveal = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visivel");
      observadorReveal.unobserve(entrada.target);
    }
  });
}, { threshold: 0.08 });
$$(".reveal").forEach((el) => observadorReveal.observe(el));

// ========== 7. CONTADORES ANIMADOS ==========
const contadores = $$("[data-count]");
const observadorNumeros = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (!entrada.isIntersecting) return;
    const el = entrada.target;
    const fim = Number(el.dataset.count);
    const sufixo = el.dataset.sufixo || "";
    observadorNumeros.unobserve(el);

    if (reduzirMovimento) { el.textContent = fim + sufixo; return; }

    const duracao = 1400;
    const inicio = performance.now();
    (function passo(agora) {
      const t = Math.min((agora - inicio) / duracao, 1);
      const suave = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(fim * suave) + sufixo;
      if (t < 1) requestAnimationFrame(passo);
    })(inicio);
  });
}, { threshold: 0.6 });
contadores.forEach((c) => observadorNumeros.observe(c));

// ========== 8. ABAS DE TECNOLOGIAS ==========
const abas = $$(".aba");
const paineis = $$(".painel");

abas.forEach((aba) => {
  aba.addEventListener("click", () => {
    abas.forEach((a) => { a.classList.remove("ativa"); a.setAttribute("aria-selected", "false"); });
    paineis.forEach((p) => p.classList.remove("ativo"));
    aba.classList.add("ativa");
    aba.setAttribute("aria-selected", "true");
    $(`.painel[data-painel="${aba.dataset.aba}"]`).classList.add("ativo");
  });
});

// ========== 9. INCLINAÇÃO 3D NOS CARDS DE PROJETO ==========
if (!reduzirMovimento && window.matchMedia("(pointer: fine)").matches) {
  $$("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(1100px) rotateY(${x * 3}deg) rotateX(${-y * 3}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

// ========== 10. COPIAR E-MAIL ==========
const toast = $("#toast");
let temporizador;
function avisar(texto) {
  toast.textContent = texto;
  toast.classList.add("mostrar");
  clearTimeout(temporizador);
  temporizador = setTimeout(() => toast.classList.remove("mostrar"), 2200);
}

$("#copiar-email").addEventListener("click", async (e) => {
  const email = e.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    avisar("E-mail copiado!");
  } catch (_) {
    avisar(email);
  }
});

// ========== 11. ANO NO RODAPÉ ==========
$("#ano").textContent = new Date().getFullYear();

// ========== 12. CÉU ESTRELADO ==========
(() => {
  const fundo = $(".fundo");
  if (!fundo) return;
  const ceu = document.createElement("div");
  ceu.className = "estrelas";
  ceu.setAttribute("aria-hidden", "true");
  const cores = ["#f472b6", "#facc15", "#22d3ee", "#a78bfa", "#34d399", "#fb923c"];
  for (let i = 0; i < 90; i++) {
    const e = document.createElement("i");
    const colorida = i % 4 === 0;
    const t = colorida ? 3 + Math.random() * 3 : 1 + Math.random() * 1.4;
    const cor = colorida ? cores[i % cores.length] : "#e2e8f0";
    e.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;` +
      `width:${t.toFixed(1)}px;height:${t.toFixed(1)}px;background:${cor};` +
      (colorida ? `box-shadow:0 0 ${(t * 2).toFixed(0)}px ${cor};` : "") +
      `animation-delay:${(Math.random() * 6).toFixed(2)}s;animation-duration:${(3 + Math.random() * 4).toFixed(2)}s`;
    ceu.appendChild(e);
  }
  fundo.appendChild(ceu);
  // várias estrelas cadentes, cada uma num lugar e num ritmo diferente
  for (let i = 0; i < 6; i++) {
    const cadente = document.createElement("span");
    cadente.className = "cadente";
    const dur = 7 + Math.random() * 7;
    cadente.style.cssText = `top:${(Math.random() * 55).toFixed(0)}%;left:${(Math.random() * 85).toFixed(0)}%;` +
      `animation-duration:${dur.toFixed(1)}s;animation-delay:${(Math.random() * dur).toFixed(1)}s`;
    fundo.appendChild(cadente);
  }
})();

// ========== 13. ESTRELA CADENTE NO MOUSE ==========
(() => {
  const semMouse = !matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (semMouse || reduz) return;
  const camada = document.createElement("div");
  camada.className = "rastro";
  camada.setAttribute("aria-hidden", "true");
  document.body.appendChild(camada);
  const cores = ["#f472b6", "#facc15", "#22d3ee", "#a78bfa", "#34d399", "#fb923c"];
  let ultimo = 0, n = 0;
  window.addEventListener("mousemove", (ev) => {
    const agora = performance.now();
    if (agora - ultimo < 45) return;
    ultimo = agora;
    const e = document.createElement("i");
    const cor = cores[n++ % cores.length];
    const t = 8 + Math.random() * 8;
    e.textContent = "✦";
    e.style.cssText = `left:${ev.clientX}px;top:${ev.clientY}px;font-size:${t.toFixed(0)}px;color:${cor};` +
      `text-shadow:0 0 8px ${cor};--dx:${(10 + Math.random() * 22).toFixed(0)}px;--dy:${(18 + Math.random() * 26).toFixed(0)}px`;
    camada.appendChild(e);
    e.addEventListener("animationend", () => e.remove());
  }, { passive: true });
})();
