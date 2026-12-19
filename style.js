document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    });
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const search = document.getElementById("productSearch");
  const sort = document.getElementById("productSort");
  const grid = document.getElementById("productGrid");
  if (grid) {
    const cards = [...grid.querySelectorAll(".product-card")];
    const apply = () => {
      const term = (search?.value || "").toLowerCase().trim();
      cards.forEach(card => {
        card.hidden = !card.textContent.toLowerCase().includes(term);
      });
      if (sort) {
        const visible = cards.filter(card => !card.hidden);
        visible.sort((a,b) => {
          if (sort.value === "name") return a.dataset.name.localeCompare(b.dataset.name);
          return 0;
        });
        visible.forEach(card => grid.appendChild(card));
      }
    };
    search?.addEventListener("input", apply);
    sort?.addEventListener("change", apply);
  }
});
