document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector("#menuToggle");
  const nav = document.querySelector("#mainNav");
  const mobileMenu = window.matchMedia("(max-width: 760px)");

  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    nav.inert = mobileMenu.matches && !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.classList.toggle("menu-open", open);
    if (open) nav.querySelector("a").focus();
  };

  nav.inert = mobileMenu.matches;
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  mobileMenu.addEventListener("change", (event) => {
    if (!event.matches) setMenu(false);
    else nav.inert = true;
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
  }, { passive: true });

  document.querySelectorAll("details").forEach((item) => {
    const summary = item.querySelector("summary");
    const syncFaqState = () => summary.setAttribute("aria-expanded", item.open ? "true" : "false");
    syncFaqState();
    item.addEventListener("toggle", syncFaqState);
  });

  const form = document.querySelector("#contactForm");
  const submit = document.querySelector("#contactSubmit");
  const status = document.querySelector("#contactStatus");
  submit.disabled = false;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const project = document.querySelector("#proyecto").value.trim();
    const zone = document.querySelector("#zona").value.trim();
    if (!project || !zone || project.length > 180 || zone.length > 100) return;

    const message = "Hola, quiero consultar por un trabajo de pintura. Necesito pintar: " + project + ". Estoy en: " + zone + ". Quisiera solicitar un presupuesto sin cargo.";
    const destination = new URL("https://wa.me/5493757526119");
    destination.searchParams.set("text", message);
    status.textContent = "Se abrió WhatsApp con el mensaje preparado. Revisalo antes de enviarlo.";
    window.open(destination.href, "_blank", "noopener,noreferrer");
  });
});

