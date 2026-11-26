// ===== Settings: change these two lines =====
// Where the Isibuko app is deployed (the bamboo-harbor-cloud-harbor repo), without a trailing slash.
// Leave empty and the buttons scroll to the page sections instead.
const ISIBUKO_APP_URL = "";
// Where shop enquiries go.
const CONTACT_EMAIL = "hello@fumoca.co.za";
// ============================================

(function () {
  const header = document.querySelector("header");
  const menu = document.querySelector(".menu");
  if (header && menu) {
    menu.addEventListener("click", () => {
      const open = header.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
      menu.textContent = open ? "✕" : "☰";
    });
    header.querySelectorAll("nav a").forEach((link) =>
      link.addEventListener("click", () => {
        header.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
        menu.textContent = "☰";
      }),
    );
  }

  if (ISIBUKO_APP_URL) {
    document.querySelectorAll("[data-app]").forEach((link) => {
      link.setAttribute("href", ISIBUKO_APP_URL + link.getAttribute("data-app"));
    });
  }

  document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
    link.setAttribute("href", link.getAttribute("href").replace(/mailto:[^?]+/, "mailto:" + CONTACT_EMAIL));
  });

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
