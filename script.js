const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("[data-nav-links]");
const infoToggle = document.querySelector(".info-toggle");
const extraInfo = document.querySelector("#extra-info");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

if (infoToggle && extraInfo) {
  infoToggle.addEventListener("click", () => {
    const isHidden = extraInfo.hasAttribute("hidden");

    if (isHidden) {
      extraInfo.removeAttribute("hidden");
      infoToggle.textContent = "Nascondi dettagli";
      infoToggle.setAttribute("aria-expanded", "true");
      return;
    }

    extraInfo.setAttribute("hidden", "");
    infoToggle.textContent = "Mostra dettagli";
    infoToggle.setAttribute("aria-expanded", "false");
  });
}
