(function () {
  function $(selector) {
    return document.querySelector(selector);
  }

  function getPageName() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path.toLowerCase();
  }

  function setActiveNav() {
    const page = getPageName();
    document.querySelectorAll("[data-nav]").forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === page) {
        link.classList.add("active");
      }
    });
  }

  function t(key) {
    return (window.TCM_I18N && window.TCM_I18N.t(key)) || key;
  }

  function getData() {
    return window.TCM_DATA || { people: [], knowledge: [], categories: [] };
  }

  function personCard(person) {
    return `
      <a class="person-card" href="detail.html?id=${person.id}">
        <h3>${person.name}</h3>
        <p>${person.dynasty} · ${person.title}</p>
        <div class="pill-list">
          ${person.tags.map((tag) => `<span class="pill">${tag}</span>`).join("")}
        </div>
      </a>
    `;
  }

  function renderPeople(limit) {
    const container = $("#peopleGrid");
    if (!container) return;
    const data = getData();
    const people = typeof limit === "number" ? data.people.slice(0, limit) : data.people;
    container.innerHTML = people.map(personCard).join("");
  }

  function renderKnowledge() {
    const container = $("#knowledgeGrid");
    if (!container) return;
    const data = getData();
    container.innerHTML = data.knowledge.map((item) => `
      <a class="knowledge-card" href="knowledge-detail.html?id=${item.id}">
        <span class="eyebrow">${item.subtitle}</span>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <div class="pill-list">
          ${item.points.slice(0, 3).map((point) => `<span class="pill">${point}</span>`).join("")}
        </div>
      </a>
    `).join("");
  }

  function renderCategories() {
    const container = $("#categoryGrid");
    if (!container) return;
    const data = getData();
    container.innerHTML = data.categories.map((item) => `
      <a class="category-card" href="category-detail.html?id=${item.id}">
        <span class="eyebrow">${item.related.slice(0, 2).join(" / ")}</span>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <div class="pill-list">
          ${item.related.map((tag) => `<span class="pill">${tag}</span>`).join("")}
        </div>
      </a>
    `).join("");
  }

  function getQueryId() {
    return new URLSearchParams(window.location.search).get("id") || "zhang-zhongjing";
  }

  function renderDetail() {
    const container = $("#detailContent");
    if (!container) return;

    const data = getData();
    const id = getQueryId();
    const person = data.people.find((item) => item.id === id) || data.people[0];

    document.title = `${person.name}${t("title.suffixMaster")}`;

    const metaRows = [
      [t("detail.field.name"), person.name],
      [t("detail.field.alias"), person.alias],
      [t("detail.field.era"), person.dynasty],
      [t("detail.field.life"), person.years],
      [t("detail.field.origin"), person.origin],
      [t("detail.field.role"), person.title],
      [t("detail.field.works"), person.works.join(", ")]
    ].filter((row) => row[1]);

    const storiesText = (person.stories && typeof person.stories === "string")
      ? person.stories
      : ((person.stories || []).map((story) => `${story.title}: ${story.text}`).join(" ") || "");

    const metaText = metaRows.map((row) => `${row[0]}: ${row[1]}`).join("; ");
    const contributionsText = person.contributions.join("; ");
    const relatedText = person.relatedKnowledge.join(", ");
    const learningText = (person.learningPath || []).join(" ");

    container.innerHTML = `
      <aside class="portrait-panel">
        <h1 style="font-size:42px;margin:0 0 10px;">${person.name}</h1>
        <p class="section-lead">${person.dynasty} · ${person.title}</p>
        <div class="pill-list">
          ${person.tags.map((tag) => `<span class="pill">${tag}</span>`).join("")}
        </div>
      </aside>
      <div>
        <section class="module">
          <p>${metaText}.</p>
          <p>${person.summary} ${person.life}</p>
          <p>${storiesText}</p>
          <p>${t("detail.label.works")}: ${person.works.join(", ")}. ${t("detail.label.contributions")}: ${contributionsText}.</p>
          <p>${person.influence}</p>
          <p>${t("detail.label.related")}: ${relatedText}. ${learningText ? t("detail.label.path") + ": " + learningText : ""}</p>
          <p style="color:var(--muted);font-size:13px;">${t("detail.disclaimer.short")}</p>
        </section>
      </div>
    `;
  }

  function renderKnowledgeDetail() {
    const container = $("#knowledgeDetailContent");
    if (!container) return;

    const data = getData();
    const id = getQueryId();
    const item = data.knowledge.find((entry) => entry.id === id) || data.knowledge[0];
    const peopleMap = new Map(data.people.map((person) => [person.name, person]));

    document.title = `${item.title}${t("title.suffixKnowledge")}`;

    const sectionsText = item.sections.map((section) => `${section.title}: ${section.text}`).join(" ");
    const pointsText = item.points.join("; ");

    container.innerHTML = `
      <aside class="portrait-panel">
        <h1 style="font-size:42px;margin:0 0 10px;">${item.title}</h1>
        <p class="section-lead">${item.subtitle}</p>
        <div class="pill-list">
          ${item.relatedCategories.map((tag) => `<span class="pill">${tag}</span>`).join("")}
        </div>
      </aside>
      <div>
        <section class="module">
          <p>${item.detail}</p>
          <p>${sectionsText}</p>
          <p>${t("detail.label.keypoints")}: ${pointsText}.</p>
          <p>${t("detail.label.relatedMasters")}: ${item.relatedPeople.map((name) => {
            const person = peopleMap.get(name);
            return person
              ? `<a class="pill" href="detail.html?id=${person.id}">${name}</a>`
              : `<span class="pill">${name}</span>`;
          }).join("")}</p>
          <p style="color:var(--muted);font-size:13px;">${t("detail.disclaimer.long")}</p>
        </section>
      </div>
    `;
  }

  function renderCategoryDetail() {
    const container = $("#categoryDetailContent");
    if (!container) return;

    const data = getData();
    const id = getQueryId();
    const item = data.categories.find((entry) => entry.id === id) || data.categories[0];
    const knowledgeMap = new Map(data.knowledge.map((entry) => [entry.id, entry]));
    const peopleMap = new Map(data.people.map((person) => [person.name, person]));

    document.title = `${item.title}${t("title.suffixCategory")}`;

    const catSectionsText = item.sections.map((section) => `${section.title}: ${section.text}`).join(" ");
    const knowledgeLinks = item.relatedKnowledge.map((knowledgeId) => {
      const knowledge = knowledgeMap.get(knowledgeId);
      return knowledge
        ? `<a class="pill" href="knowledge-detail.html?id=${knowledge.id}">${knowledge.title}</a>`
        : `<span class="pill">${knowledgeId}</span>`;
    }).join("");
    const peopleLinks = item.relatedPeople.map((name) => {
      const person = peopleMap.get(name);
      return person
        ? `<a class="pill" href="detail.html?id=${person.id}">${name}</a>`
        : `<span class="pill">${name}</span>`;
    }).join("");

    container.innerHTML = `
      <aside class="portrait-panel">
        <h1 style="font-size:42px;margin:0 0 10px;">${item.title}</h1>
        <p class="section-lead">${t("categoryDetail.subhead")}</p>
        <div class="pill-list">
          ${item.related.map((tag) => `<span class="pill">${tag}</span>`).join("")}
        </div>
      </aside>
      <div>
        <section class="module">
          <p>${item.detail}</p>
          <p>${catSectionsText}</p>
          <p>${t("detail.label.related")}: ${knowledgeLinks}</p>
          <p>${t("detail.label.relatedMasters")}: ${peopleLinks}</p>
          <p style="color:var(--muted);font-size:13px;">${t("detail.disclaimer.long")}</p>
        </section>
      </div>
    `;
  }

  function refresh() {
    setActiveNav();
    renderPeople();
    renderKnowledge();
    renderCategories();
    renderDetail();
    renderKnowledgeDetail();
    renderCategoryDetail();
  }

  window.TCM_RENDER = { refresh: refresh };
  refresh();
})();
