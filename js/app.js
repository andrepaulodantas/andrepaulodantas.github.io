(function () {
  const I18N = window.I18N;
  const DATA = window.PORTFOLIO;
  const state = {
    lang: localStorage.getItem("lang") === "pt" ? "pt" : "en",
    theme: localStorage.getItem("theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
    filter: "all",
    query: "",
    year: "all"
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("theme", state.theme);
    const btn = $("#theme-toggle");
    if (btn) btn.setAttribute("aria-pressed", state.theme === "dark" ? "true" : "false");
  }

  function applyI18n() {
    document.documentElement.lang = state.lang === "pt" ? "pt-BR" : "en";
    document.title = t("meta.title");
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("meta.description"));
    $$("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    $$("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    $$("[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === state.lang ? "true" : "false");
    });
    localStorage.setItem("lang", state.lang);
  }

  function linkLabel(kind) {
    if (kind === "live") return t("link.live");
    if (kind === "docs") return t("link.docs");
    if (kind === "site") return t("link.site");
    return t("link.github");
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    if (!grid) return;
    grid.innerHTML = DATA.projects.map((project) => {
      const cats = project.categories.join(" ");
      const links = project.links.map((link, index) => {
        const cls = index === 0 ? "btn btn-primary" : "btn btn-ghost";
        return `<a class="${cls}" href="${link.href}" target="_blank" rel="noopener noreferrer">${linkLabel(link.label)}</a>`;
      }).join("");
      const tags = project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");
      return `
        <article class="project-card${project.featured ? " featured" : ""}" data-categories="${cats}">
          <div class="project-top">
            <h3>${project.title[state.lang]}</h3>
            ${project.featured ? `<span class="badge">Live</span>` : ""}
          </div>
          <p>${project.summary[state.lang]}</p>
          <div class="tags">${tags}</div>
          <div class="card-actions">${links}</div>
        </article>
      `;
    }).join("");
    filterProjects();
  }

  function filterProjects() {
    const cards = $$("#projects-grid .project-card");
    let visible = 0;
    cards.forEach((card) => {
      const cats = card.getAttribute("data-categories").split(" ");
      const show = state.filter === "all" || cats.includes(state.filter);
      card.classList.toggle("hidden", !show);
      if (show) visible += 1;
    });
    const empty = $("#projects-empty");
    if (empty) empty.classList.toggle("is-visible", visible === 0);
    $$("[data-filter]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-filter") === state.filter ? "true" : "false");
    });
  }

  function publicationHaystack(pub) {
    return [pub.title, pub.authors, pub.venue, String(pub.year), pub.doi].join(" ").toLowerCase();
  }

  function renderPublications() {
    const list = $("#pub-list");
    if (!list) return;
    const yearSelect = $("#pub-year");
    if (yearSelect && yearSelect.options.length <= 1) {
      const years = [...new Set(DATA.publications.map((p) => p.year))].sort((a, b) => b - a);
      years.forEach((year) => {
        const opt = document.createElement("option");
        opt.value = String(year);
        opt.textContent = String(year);
        yearSelect.appendChild(opt);
      });
    }
    list.innerHTML = DATA.publications.map((pub) => {
      const doi = pub.doi
        ? `<a class="doi" href="https://doi.org/${pub.doi}" target="_blank" rel="noopener noreferrer">doi:${pub.doi}</a>`
        : "";
      const open = pub.url
        ? `<a class="btn btn-ghost" href="${pub.url}" target="_blank" rel="noopener noreferrer">${t("pubs.open")}</a>`
        : "";
      return `
        <article class="pub-card" data-year="${pub.year}" data-search="${publicationHaystack(pub).replace(/"/g, "&quot;")}">
          <h3>${pub.title}</h3>
          <div class="pub-meta">
            <span>${pub.year}</span>
            <span>${pub.venue}</span>
          </div>
          <p>${pub.authors}</p>
          <div class="card-actions">${doi}${open}</div>
        </article>
      `;
    }).join("");
    filterPublications();
  }

  function filterPublications() {
    const q = state.query.trim().toLowerCase();
    let visible = 0;
    $$("#pub-list .pub-card").forEach((card) => {
      const matchesQuery = !q || card.getAttribute("data-search").includes(q);
      const matchesYear = state.year === "all" || card.getAttribute("data-year") === state.year;
      const show = matchesQuery && matchesYear;
      card.classList.toggle("hidden", !show);
      if (show) visible += 1;
    });
    const empty = $("#pubs-empty");
    if (empty) empty.classList.toggle("is-visible", visible === 0);
  }

  function renderExperience() {
    const root = $("#timeline");
    if (!root) return;
    root.innerHTML = DATA.experience.map((item) => `
      <article class="timeline-card">
        <div class="when">${item.when[state.lang]}</div>
        <h3>${item.role[state.lang]}</h3>
        <p>${item.org[state.lang]}</p>
        <ul>${item.bullets[state.lang].map((b) => `<li>${b}</li>`).join("")}</ul>
      </article>
    `).join("");
  }

  function renderEducation() {
    const root = $("#edu-grid");
    if (!root) return;
    root.innerHTML = DATA.education.map((item) => `
      <article class="edu-card">
        <span class="when">${item.when}</span>
        <h3>${item.title[state.lang]}</h3>
        <p>${item.org[state.lang]}</p>
      </article>
    `).join("");
  }

  function renderSkills() {
    const root = $("#skills-grid");
    if (!root) return;
    root.innerHTML = DATA.skills.map((group) => `
      <article class="skill-card">
        <h3>${t(group.key)}</h3>
        <div class="tags">${group.items.map((item) => `<span class="tag">${item}</span>`).join("")}</div>
      </article>
    `).join("");
  }

  function renderAll() {
    applyI18n();
    renderProjects();
    renderPublications();
    renderExperience();
    renderEducation();
    renderSkills();
  }

  function bind() {
    $("#theme-toggle")?.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
    });
    $$("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.getAttribute("data-lang");
        renderAll();
      });
    });
    $$("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.getAttribute("data-filter");
        filterProjects();
      });
    });
    $("#pub-search")?.addEventListener("input", (event) => {
      state.query = event.target.value;
      filterPublications();
    });
    $("#pub-year")?.addEventListener("change", (event) => {
      state.year = event.target.value;
      filterPublications();
    });
    const menuBtn = $("#menu-toggle");
    const nav = $("#site-nav");
    menuBtn?.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("#site-nav a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuBtn?.setAttribute("aria-expanded", "false");
      });
    });
  }

  applyTheme();
  bind();
  renderAll();
})();
