const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  revealObserver.observe(element);
});

const form = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = data.get("name")?.toString().trim();
  const message = data.get("message")?.toString().trim();
  const rank = data.get("rank")?.toString().trim();

  const request = [
    "Ahoj, mám zájem o koučování CS2.",
    "",
    `Jméno: ${name}`,
    `Aktuální hodnocení: ${rank || "neuvedeno"}`,
    `Co bych chtěl/a zlepšit: ${message}`,
  ].join("\n");

  try {
    await navigator.clipboard.writeText(request);
    formNote.textContent = "Poptávka je zkopírována. Vlož ji do soukromé zprávy.";
  } catch {
    formNote.textContent = "Poptávku se nepodařilo zkopírovat. Zkopíruj prosím pole formuláře ručně.";
  }
});
