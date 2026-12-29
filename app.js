// Cada botón de WhatsApp abre el chat directo con el número de config.js, sin texto para compartir.
(() => {
  const numero = (window.PROWEB?.whatsapp || "").replace(/\D/g, "");
  if (!numero) return;
  document.querySelectorAll("[data-whatsapp]").forEach((a) => { a.href = `https://wa.me/${numero}`; });
})();

// Centra en la pantalla el apartado al que lleva cada enlace; si no cabe entero, parte desde su título.
(() => {
  const suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const centrar = (s, behavior) => {
    const r = s.getBoundingClientRect(), libre = innerHeight - r.height;
    scrollTo({ top: scrollY + r.top - Math.max(0, libre / 2), behavior });
  };
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const s = document.querySelector(a.hash);
    if (!s || !s.matches(".ap")) return;
    a.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      history.pushState(null, "", a.hash);
      centrar(s, suave ? "smooth" : "auto");
      s.tabIndex = -1;
      s.focus({ preventScroll: true });
    });
  });
  addEventListener("load", () => {
    const s = location.hash && document.getElementById(location.hash.slice(1));
    if (s && s.matches(".ap")) centrar(s, "auto");
  });
})();
