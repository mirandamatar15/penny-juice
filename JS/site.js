document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
    });
  }

  const searchToggle = document.querySelector(".search-toggle");
  const searchPanel = document.querySelector(".search-panel");
  const searchInput = document.querySelector("#site-search");
  if (searchToggle && searchPanel) {
    searchToggle.addEventListener("click", () => {
      const open = searchPanel.classList.toggle("open");
      searchToggle.setAttribute("aria-expanded", String(open));
      if (open && searchInput) searchInput.focus();
    });
  }
  if (searchPanel) {
    searchPanel.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = (searchInput?.value || "").trim().toLowerCase();
      if (!query) { searchInput?.focus(); return; }
      const pages = [
        ["Home", "index.html", "home sunshine popular"],
        ["About", "about.html", "about story community people"],
        ["Flavors", "flavors.html", "flavors tropical berry leafy green lemon mango"],
        ["Ingredients", "ingredients.html", "ingredients natural sweeteners vitamin water real fruit questions"],
        ["Register", "register.html", "register member contact join"]
      ];
      const match = pages.find(p => (p[0] + " " + p[2]).toLowerCase().includes(query));
      if (match) window.location.href = match[1];
      else {
        const status = document.querySelector("#search-status");
        if (status) status.textContent = "No matching page found. Try Home, About, Flavors, Ingredients, or Register.";
      }
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const flavorCards = document.querySelectorAll(".flavor-card");
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
      let visible = 0;
      flavorCards.forEach(card => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visible++;
      });
      const empty = document.querySelector(".empty-state");
      if (empty) empty.style.display = visible ? "none" : "block";
    });
  });

  const form = document.querySelector("#member-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const status = document.querySelector("#form-status");
      if (status) {
        status.textContent = "Thank you for your interest! This demonstration form is working in your browser, but it is not connected to a mailing list or server. Please use the contact email to send your information.";
        status.classList.add("show");
        status.setAttribute("role", "status");
      }
      form.reset();
    });
  }
});
