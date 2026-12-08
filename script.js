const currentPage = document.body.dataset.page;
const activeLink = document.querySelector(`[data-nav="${currentPage}"]`);

if (activeLink) activeLink.setAttribute("aria-current", "page");

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    mainNav.classList.toggle("is-open", !expanded);
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      mainNav.classList.remove("is-open");
    }
  });
}

const projectSelect = document.querySelector("#project");
const requestedInterest = new URLSearchParams(window.location.search).get("interest");

if (projectSelect && requestedInterest) {
  const matchingOption = Array.from(projectSelect.options).find(
    (option) => option.text.toLowerCase() === requestedInterest.toLowerCase()
      || option.text.toLowerCase().includes(requestedInterest.toLowerCase())
  );
  if (matchingOption) projectSelect.value = matchingOption.value || matchingOption.text;
}

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("reveal-ready");
  const revealItems = document.querySelectorAll(
    ".intro-grid, .service-card, .audience-card, .timeline-item, .values-grid article, .service-detail, .package-card, .contact-form, .contact-info, .journal-card, .blog-post, .blog-cta"
  );

  revealItems.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  });
  const observer = new IntersectionObserver((entries, revealObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((element) => observer.observe(element));
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && window.matchMedia("(min-width: 721px)").matches) {
  const visual = document.querySelector(".hero-visual");
  if (visual) {
    visual.addEventListener("pointermove", (event) => {
      const bounds = visual.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      visual.style.transform = `perspective(900px) rotateY(${x * 2}deg) rotateX(${y * -2}deg)`;
    });
    visual.addEventListener("pointerleave", () => {
      visual.style.transform = "perspective(900px) rotateY(0) rotateX(0)";
    });
  }
}
