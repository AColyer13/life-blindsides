(function () {
  const main = document.getElementById("main");
  const searchInput = document.getElementById("q");
  const menuBtn = document.querySelector(".menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  let wiki = null;

  const KIND_LABEL = {
    synthesis: "Synthesis",
    concept: "Concept",
    source: "Source",
    entity: "Entity",
    catalog: "Catalog",
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseHash() {
    const raw = (location.hash || "#/").replace(/^#/, "");
    const cleaned = raw.startsWith("/") ? raw : "/" + raw;
    const [pathPart, queryPart] = cleaned.split("?");
    const path = pathPart.replace(/\/+$/, "") || "/";
    const params = new URLSearchParams(queryPart || "");
    return { path, params };
  }

  function setNav(name) {
    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.getAttribute("data-nav") === name) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function badge(status) {
    const label = status === "contested" ? "Contested" : status === "superseded" ? "Superseded" : "Kept";
    return `<span class="badge ${escapeHtml(status)}">${label}</span>`;
  }

  function excerpt(text, limit) {
    const value = String(text || "").replace(/\s+/g, " ").trim();
    if (value.length <= limit) return value;
    return value.slice(0, limit).replace(/\s+\S*$/, "") + "…";
  }

  function chips(page) {
    const topic = (page.topics || []).map((id) => {
      const found = wiki.topics.find((t) => t.id === id);
      return found ? `<span class="chip">${escapeHtml(found.label)}</span>` : "";
    }).join("");
    return `<div class="meta-row">${badge(page.severity)}<span class="badge kind">${escapeHtml(KIND_LABEL[page.kind] || page.kind)}</span>${topic}</div>`;
  }

  function pageBySlug(slug) {
    return wiki.pages.find((page) => page.slug === slug);
  }

  function matchesQuery(page, query) {
    if (!query) return true;
    const hay = `${page.title} ${page.summary} ${page.searchText} ${page.slug}`.toLowerCase();
    return query.toLowerCase().split(/\s+/).filter(Boolean).every((part) => hay.includes(part));
  }

  function filterPages(params) {
    const q = params.get("q") || "";
    const topic = params.get("topic") || "";
    const kind = params.get("kind") || "";
    const severity = params.get("severity") || "";
    const stage = params.get("stage") || "";
    return wiki.pages.filter((page) => {
      if (page.kind === "catalog") return false;
      if (kind && page.kind !== kind) return false;
      if (severity && page.severity !== severity) return false;
      if (topic && !(page.topics || []).includes(topic)) return false;
      if (stage && !(page.lifeStages || []).includes(stage)) return false;
      return matchesQuery(page, q);
    });
  }

  function renderHome() {
    setNav("home");
    const events = wiki.topics.map((topic) => {
      const page = pageBySlug(topic.synthesis);
      return `<a class="card" href="#/${escapeHtml(topic.synthesis)}">
        ${chips(page)}
        <h3>${escapeHtml(topic.label)}</h3>
        <p>${escapeHtml(excerpt(page.summary, 220))}</p>
      </a>`;
    }).join("");
    main.innerHTML = `
      <section class="hero">
        <div>
          <p class="kicker">A research wiki, published</p>
          <h1>Which adverse events can blindside a life, and what are the published chances?</h1>
          <p class="lede">Most people never picture the years after a spouse dies. The same missing picture surrounds divorce, the death of a parent or a child, a lost job, a serious diagnosis, disability, injury, debt, eviction, crime, and disaster. This site publishes the wiki’s gated figures, each tied to a year, a population, and a source.</p>
        </div>
        <aside class="hero-card">
          <h2>Before a number feels personal</h2>
          <ul class="checklist" id="home-checklist">
            <li><input type="checkbox" id="c1"><label for="c1">Name the year and the population the table actually prints.</label></li>
            <li><input type="checkbox" id="c2"><label for="c2">Keep a current stock, a yearly rate, and a lifetime risk apart.</label></li>
            <li><input type="checkbox" id="c3"><label for="c3">Treat a group rate as a group rate, mixed with age, cohort, and who is still counted.</label></li>
            <li><input type="checkbox" id="c4"><label for="c4">If two opened sources disagree, leave both figures standing.</label></li>
          </ul>
        </aside>
      </section>
      <div class="section-head">
        <h2>Events under study</h2>
        <a href="#/events">See all event pages</a>
      </div>
      <div class="grid">${events}</div>
    `;
    restoreChecklist("home-checklist");
  }

  function renderEvents() {
    setNav("events");
    const cards = wiki.topics.map((topic) => {
      const synthesis = pageBySlug(topic.synthesis);
      const concept = topic.concept ? pageBySlug(topic.concept) : null;
      return `<article class="panel" style="margin-bottom:1rem">
        ${chips(synthesis)}
        <h2><a href="#/${escapeHtml(synthesis.slug)}">${escapeHtml(topic.label)}</a></h2>
        <p>${escapeHtml(excerpt(synthesis.summary, 280))}</p>
        <p class="muted">${escapeHtml(topic.question)}</p>
        <p>${concept ? `<a href="#/${escapeHtml(concept.slug)}">Concept: ${escapeHtml(concept.title)}</a> · ` : ""}<a href="#/browse?topic=${encodeURIComponent(topic.id)}">Related pages</a></p>
      </article>`;
    }).join("");
    main.innerHTML = `<p class="kicker">Nine topics</p><h1>Events under study</h1><p class="lede">Each synthesis answers one research question, or the disaster item that sits beside those questions. Open the synthesis for the gated figures, then follow the source pages for locators.</p>${cards}`;
  }

  function optionList(name, items, selected) {
    return items.map((item) => {
      const checked = selected === item.id ? "checked" : "";
      return `<label><input type="radio" name="${name}" value="${escapeHtml(item.id)}" ${checked}> ${escapeHtml(item.label)}</label>`;
    }).join("");
  }

  function renderBrowse(params, forcedKind) {
    setNav(forcedKind === "source" ? "sources" : "browse");
    if (forcedKind && !params.get("kind")) params.set("kind", forcedKind);
    const results = filterPages(params);
    const q = params.get("q") || "";
    if (searchInput && document.activeElement !== searchInput) searchInput.value = q;
    const kinds = [
      { id: "", label: "All kinds" },
      { id: "synthesis", label: "Syntheses" },
      { id: "concept", label: "Concepts" },
      { id: "source", label: "Sources" },
      { id: "entity", label: "Entities" },
    ];
    const severities = [
      { id: "", label: "All evidence" },
      { id: "kept", label: "Kept" },
      { id: "contested", label: "Contested" },
      { id: "superseded", label: "Superseded" },
    ];
    main.innerHTML = `
      <p class="kicker">Catalog</p>
      <h1>${forcedKind === "source" ? "Opened sources" : "Browse the wiki"}</h1>
      <p class="lede">Search titles and body text, then narrow by topic, page kind, evidence status, and life stage. Filters live in the address so a view can be shared.</p>
      <div class="layout-browse">
        <form class="filters" id="filters">
          <h2>Filters</h2>
          <fieldset>
            <legend>Search</legend>
            <input id="filter-q" type="search" name="q" value="${escapeHtml(q)}" placeholder="widowhood, SEER, Farber">
          </fieldset>
          <fieldset>
            <legend>Category</legend>
            <label><input type="radio" name="topic" value="" ${params.get("topic") ? "" : "checked"}> All topics</label>
            ${optionList("topic", wiki.topics, params.get("topic") || "")}
          </fieldset>
          <fieldset>
            <legend>Kind</legend>
            ${optionList("kind", kinds, params.get("kind") || "")}
          </fieldset>
          <fieldset>
            <legend>Severity</legend>
            ${optionList("severity", severities, params.get("severity") || "")}
          </fieldset>
          <fieldset>
            <legend>Life stage</legend>
            <label><input type="radio" name="stage" value="" ${params.get("stage") ? "" : "checked"}> All stages</label>
            ${optionList("stage", wiki.lifeStages, params.get("stage") || "")}
          </fieldset>
        </form>
        <div>
          <p class="results-count">${results.length} page${results.length === 1 ? "" : "s"}</p>
          <div class="result-list">
            ${results.map((page) => `<a class="result" href="#/${escapeHtml(page.slug)}">${chips(page)}<h3>${escapeHtml(page.title)}</h3><p>${escapeHtml(excerpt(page.summary, 240))}</p></a>`).join("") || "<p>No pages match those filters.</p>"}
          </div>
        </div>
      </div>
    `;
    const form = document.getElementById("filters");
    form.addEventListener("input", () => {
      const next = new URLSearchParams();
      ["q", "topic", "kind", "severity", "stage"].forEach((key) => {
        const field = form.elements[key];
        const value = field && field.value ? field.value : "";
        if (value) next.set(key, value);
      });
      const base = forcedKind === "source" ? "/sources" : "/browse";
      const query = next.toString();
      location.hash = `#${base}${query ? "?" + query : ""}`;
    });
  }

  function renderAbout() {
    setNav("about");
    main.innerHTML = `
      <p class="kicker">Reading notes</p>
      <h1>How to read a figure</h1>
      <div class="article">
        <p>This site is a reading edition of the Life Blindsides research wiki. It does not invent rates. A number appears here only because a wiki page already recorded it from an opened source, with the year and the population the source printed.</p>
        <h2>Four distinctions the pages keep</h2>
        <ul>
          <li>A current stock, such as the share of people who are widowed now, is not a lifetime chance of becoming widowed.</li>
          <li>A crude rate per 1,000 people is not the share of marriages that end in divorce.</li>
          <li>A filing, a notice, and a completed eviction are different events.</li>
          <li>A cohort study is not a national life table, even when both print a lifetime risk.</li>
        </ul>
        <h2>Evidence words</h2>
        <ul>
          <li><strong>Kept</strong> means the wiki treats the claim as supported by an opened source.</li>
          <li><strong>Contested</strong> means two high-grade opened sources disagree, and both sides stay on the page.</li>
          <li><strong>Superseded</strong> means a newer opened source replaced a claim as the latest level, while the older text remains.</li>
        </ul>
        <h2>What this site leaves out</h2>
        <p>Internal research logs, lab scripts, and provenance ledgers stay in the repository. They are not part of the public reading edition.</p>
        <div class="quickref">
          <h2>Quick reference</h2>
          <ul class="checklist" id="about-checklist">
            <li><input type="checkbox" id="a1"><label for="a1">Open the synthesis for the question you care about.</label></li>
            <li><input type="checkbox" id="a2"><label for="a2">Follow each source link to the table, page, or section locator.</label></li>
            <li><input type="checkbox" id="a3"><label for="a3">Read the “what this does not say” and drop notes before repeating a figure.</label></li>
          </ul>
        </div>
      </div>
    `;
    restoreChecklist("about-checklist");
  }

  function headingId(text) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function renderArticle(slug) {
    const page = pageBySlug(slug);
    if (!page) {
      setNav("");
      main.innerHTML = `<h1>Page not found</h1><p>No wiki page uses the slug <code>${escapeHtml(slug)}</code>.</p><p><a href="#/browse">Browse the catalog</a></p>`;
      return;
    }
    setNav(page.kind === "source" ? "sources" : page.kind === "synthesis" ? "events" : "browse");
    const toc = (page.headings || []).filter((h) => h.level === 2).map((h) => `<a href="#/${escapeHtml(page.slug)}?h=${encodeURIComponent(h.id)}">${escapeHtml(h.text)}</a>`).join("");
    const related = (page.links || []).slice(0, 12).map((link) => {
      const target = pageBySlug(link);
      return target ? `<li><a href="#/${escapeHtml(target.slug)}">${escapeHtml(target.title)}</a></li>` : "";
    }).join("");
    const quick = page.kind === "synthesis" ? `
      <aside class="quickref">
        <h2>Quick reference</h2>
        <p>${escapeHtml(page.summary)}</p>
        <ul class="checklist" id="article-checklist">
          <li><input type="checkbox" id="q1"><label for="q1">I can name the year and population for the figure I am using.</label></li>
          <li><input type="checkbox" id="q2"><label for="q2">I am not mixing a stock, a rate, and a lifetime risk.</label></li>
          <li><input type="checkbox" id="q3"><label for="q3">I have read what this page says the figure is not.</label></li>
        </ul>
      </aside>` : "";
    main.innerHTML = `
      <div class="article-layout">
        <article class="article">
          ${chips(page)}
          ${page.html}
          ${quick}
          ${related ? `<div class="related"><h2>Linked pages</h2><ul>${related}</ul></div>` : ""}
        </article>
        <aside class="toc">
          <h2>On this page</h2>
          ${toc || "<p class='muted'>No subsections.</p>"}
          <p><a href="#/browse?topic=${encodeURIComponent((page.topics || [])[0] || "")}">More in this topic</a></p>
        </aside>
      </div>
    `;
    restoreChecklist("article-checklist");
    const target = parseHash().params.get("h");
    if (target) {
      const el = document.getElementById(target);
      if (el) el.scrollIntoView();
    }
  }

  function restoreChecklist(id) {
    const root = document.getElementById(id);
    if (!root) return;
    root.querySelectorAll("input[type=checkbox]").forEach((box) => {
      const key = "lb:" + id + ":" + box.id;
      box.checked = localStorage.getItem(key) === "1";
      box.addEventListener("change", () => localStorage.setItem(key, box.checked ? "1" : "0"));
    });
  }

  function pageTitle(path, slug) {
    if (path === "/" || path === "") return "Life Blindsides";
    if (path === "/events") return "Events · Life Blindsides";
    if (path === "/browse") return "Browse · Life Blindsides";
    if (path === "/sources") return "Sources · Life Blindsides";
    if (path === "/about") return "How to read · Life Blindsides";
    const page = pageBySlug(slug);
    return page ? page.title + " · Life Blindsides" : "Life Blindsides";
  }

  function render() {
    if (!wiki) return;
    const active = document.activeElement;
    const activeId = active && active.id;
    const selStart = active && typeof active.selectionStart === "number" ? active.selectionStart : null;
    const selEnd = active && typeof active.selectionEnd === "number" ? active.selectionEnd : null;
    const { path, params } = parseHash();
    if (path === "/" || path === "") renderHome();
    else if (path === "/events") renderEvents();
    else if (path === "/browse") renderBrowse(params);
    else if (path === "/sources") renderBrowse(params, "source");
    else if (path === "/about") renderAbout();
    else renderArticle(path.replace(/^\//, ""));
    document.title = pageTitle(path, path.replace(/^\//, ""));
    if (searchInput && path !== "/browse" && path !== "/sources" && document.activeElement !== searchInput) {
      searchInput.value = "";
    } else if (searchInput && (path === "/browse" || path === "/sources") && document.activeElement !== searchInput) {
      searchInput.value = params.get("q") || "";
    }
    if (activeId) {
      const restored = document.getElementById(activeId);
      if (restored) {
        restored.focus();
        if (selStart != null && restored.setSelectionRange) restored.setSelectionRange(selStart, selEnd);
      }
    }
    if (mobileNav) mobileNav.hidden = true;
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  }

  document.getElementById("skip").addEventListener("click", (event) => {
    event.preventDefault();
    main.focus();
  });
  document.querySelector(".search").addEventListener("submit", (event) => {
    event.preventDefault();
    const q = searchInput.value.trim();
    location.hash = q ? `#/browse?q=${encodeURIComponent(q)}` : "#/browse";
  });
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim();
    const { path } = parseHash();
    if (path === "/browse" || path === "/sources" || q.length > 1) {
      location.hash = q ? `#/browse?q=${encodeURIComponent(q)}` : "#/browse";
    }
  });
  menuBtn.addEventListener("click", () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  window.addEventListener("hashchange", render);
  window.addEventListener("keydown", (event) => {
    if (event.key === "/" && document.activeElement !== searchInput && document.activeElement.tagName !== "INPUT") {
      event.preventDefault();
      searchInput.focus();
    }
  });

  fetch("./data/wiki.json")
    .then((response) => {
      if (!response.ok) throw new Error("Could not load wiki data");
      return response.json();
    })
    .then((data) => {
      wiki = data;
      if (!location.hash) location.hash = "#/";
      else render();
    })
    .catch((error) => {
      main.innerHTML = `<p>The research wiki could not be loaded. ${escapeHtml(error.message)}</p>`;
    });
})();
