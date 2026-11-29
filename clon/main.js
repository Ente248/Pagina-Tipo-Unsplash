const STORAGE_SAVED_KEY = "caleidoscopio_saved_ids_v1";

function createSvgDataUri(title, accentHex, darkHex, bgHex, shapeType) {
  let shapes = "";
  if (shapeType === "mountain") {
    shapes = `
      <polygon points="40,260 175,95 310,260" fill="${accentHex}" />
      <polygon points="165,260 275,130 380,260" fill="${darkHex}" opacity="0.88" />
      <circle cx="310" cy="78" r="26" fill="${darkHex}" />
    `;
  } else if (shapeType === "arch") {
    shapes = `
      <rect x="95" y="72" width="88" height="175" rx="44" fill="${darkHex}" />
      <rect x="215" y="96" width="88" height="151" rx="44" fill="${accentHex}" />
      <line x1="50" y1="247" x2="350" y2="247" stroke="${darkHex}" stroke-width="4" />
    `;
  } else if (shapeType === "prism") {
    shapes = `
      <polygon points="200,52 315,248 85,248" fill="${darkHex}" />
      <polygon points="200,82 272,248 128,248" fill="${accentHex}" />
      <circle cx="200" cy="202" r="24" fill="${bgHex}" />
    `;
  } else if (shapeType === "blocks") {
    shapes = `
      <rect x="75" y="120" width="82" height="130" rx="6" fill="${accentHex}" />
      <rect x="172" y="76" width="96" height="174" rx="6" fill="${darkHex}" />
      <rect x="282" y="142" width="56" height="108" rx="6" fill="${accentHex}" opacity="0.82" />
      <rect x="196" y="102" width="18" height="18" fill="${bgHex}" />
      <rect x="226" y="102" width="18" height="18" fill="${bgHex}" />
    `;
  } else if (shapeType === "rings") {
    shapes = `
      <circle cx="165" cy="155" r="76" fill="none" stroke="${darkHex}" stroke-width="18" />
      <circle cx="235" cy="155" r="58" fill="none" stroke="${accentHex}" stroke-width="16" />
      <circle cx="200" cy="155" r="18" fill="${darkHex}" />
    `;
  } else {
    shapes = `
      <rect x="80" y="76" width="240" height="156" rx="14" fill="none" stroke="${darkHex}" stroke-width="10" />
      <polygon points="110,212 200,104 290,212" fill="${accentHex}" opacity="0.9" />
      <circle cx="264" cy="112" r="16" fill="${darkHex}" />
    `;
  }

  const safeLabel = title.replace(/[<>&"]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="${safeLabel}">
    <rect width="400" height="300" fill="${bgHex}" />
    ${shapes}
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const CATEGORIES = [
  { slug: "naturaleza", name: "Naturaleza", desc: "Horizontes, cumbres y luz orgánica" },
  { slug: "arquitectura", name: "Arquitectura", desc: "Volúmenes, sombras y líneas geométricas" },
  { slug: "minimalismo", name: "Minimalismo", desc: "Formas esenciales y alto contraste" },
  { slug: "urbano", name: "Urbano", desc: "Ritmo de ciudad y estructura modular" },
  { slug: "abstracto", name: "Abstracto", desc: "Simetría, giros y equilibrio visual" }
];

const WORKS = [
  {
    id: 1,
    title: "Cumbre Esmeralda al Alba",
    author: "Valeria Mendoza",
    handle: "@valeriamendoza",
    category: "naturaleza",
    categoryName: "Naturaleza",
    orientation: "cuadrada",
    dimensions: "1600 × 1600 px",
    license: "Uso libre Caleidoscopio",
    description: "Composición geométrica inspirada en cordilleras al amanecer con contraste entre verde esmeralda y grafito.",
    tags: ["montaña", "alba", "esmeralda", "geometría"],
    image: createSvgDataUri("Cumbre Esmeralda al Alba", "#0f7648", "#18221c", "#eaf3ee", "mountain")
  },
  {
    id: 2,
    title: "Arcos de Concreto y Sombra",
    author: "Mateo Rivas",
    handle: "@mateorivas",
    category: "arquitectura",
    categoryName: "Arquitectura",
    orientation: "cuadrada",
    dimensions: "1800 × 1800 px",
    license: "Uso libre Caleidoscopio",
    description: "Estudio de volúmenes curvos y línea de horizonte limpia pensada para lectura espacial rápida.",
    tags: ["arcos", "concreto", "sombra", "fachada"],
    image: createSvgDataUri("Arcos de Concreto y Sombra", "#0f7648", "#0f1713", "#f3f7f5", "arch")
  },
  {
    id: 3,
    title: "Prisma Central",
    author: "Camila Duarte",
    handle: "@camiladuarte",
    category: "minimalismo",
    categoryName: "Minimalismo",
    orientation: "vertical",
    dimensions: "1200 × 1600 px",
    license: "Uso libre Caleidoscopio",
    description: "Pieza minimalista centrada en el eje vertical con núcleo abierto y bordes definidos.",
    tags: ["prisma", "minimal", "eje", "contraste"],
    image: createSvgDataUri("Prisma Central", "#149259", "#0f1713", "#e8f2ec", "prism")
  },
  {
    id: 4,
    title: "Bloques de Ciudad",
    author: "Diego Salgado",
    handle: "@diegosalgado",
    category: "urbano",
    categoryName: "Urbano",
    orientation: "horizontal",
    dimensions: "1920 × 1280 px",
    license: "Uso libre Caleidoscopio",
    description: "Síntesis modular de edificios y ventanas que resume el ritmo cotidiano de una manzana urbana.",
    tags: ["ciudad", "edificios", "módulos", "urbano"],
    image: createSvgDataUri("Bloques de Ciudad", "#0f7648", "#16211b", "#eef4f0", "blocks")
  },
  {
    id: 5,
    title: "Giros del Caleidoscopio",
    author: "Sofía Quintero",
    handle: "@sofiaquintero",
    category: "abstracto",
    categoryName: "Abstracto",
    orientation: "cuadrada",
    dimensions: "1500 × 1500 px",
    license: "Uso libre Caleidoscopio",
    description: "Circunferencias concéntricas desplazadas que evocan el efecto óptico que da nombre al proyecto.",
    tags: ["círculos", "óptica", "abstracto", "simetría"],
    image: createSvgDataUri("Giros del Caleidoscopio", "#0f7648", "#0f1713", "#f4f8f6", "rings")
  },
  {
    id: 6,
    title: "Horizonte en Marco Verde",
    author: "Andrés Villalobos",
    handle: "@andresvillalobos",
    category: "naturaleza",
    categoryName: "Naturaleza",
    orientation: "horizontal",
    dimensions: "1920 × 1080 px",
    license: "Uso libre Caleidoscopio",
    description: "Encuadre panorámico con marco limpio, pico central en verde intenso y sol geométrico superior.",
    tags: ["horizonte", "panorámica", "bosque", "luz"],
    image: createSvgDataUri("Horizonte en Marco Verde", "#0f7648", "#0f1713", "#edf5f0", "frame")
  }
];

function getSavedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_SAVED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(Number) : [];
  } catch {
    return [];
  }
}

function setSavedIds(ids) {
  try {
    localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(ids));
  } catch {
    // Ignorar errores de almacenamiento privado
  }
}

function toggleSavedId(id) {
  const numericId = Number(id);
  const current = getSavedIds();
  const exists = current.includes(numericId);
  const next = exists ? current.filter((item) => item !== numericId) : [...current, numericId];
  setSavedIds(next);
  updateSavedBadge();
  return !exists;
}

function updateSavedBadge() {
  const badge = document.getElementById("savedCountBadge");
  if (!badge) return;
  badge.textContent = String(getSavedIds().length);
}

function buildWorkCard(work, extraQuery = "") {
  const saved = getSavedIds().includes(work.id);
  const detailHref = `detalle.html?id=${work.id}${extraQuery}`;

  const article = document.createElement("article");
  article.className = "work-card";
  article.innerHTML = `
    <a class="work-thumb-link" href="${detailHref}" aria-label="Ver detalle de ${work.title}">
      <img src="${work.image}" alt="${work.title} por ${work.author}" loading="lazy" />
    </a>
    <div class="work-body">
      <div class="work-top-meta">
        <span class="work-category">${work.categoryName}</span>
        <span>${work.orientation}</span>
      </div>
      <h3 class="work-title">
        <a href="${detailHref}">${work.title}</a>
      </h3>
      <p class="work-author">${work.author} · <span class="muted">${work.handle}</span></p>
      <div class="work-actions">
        <a href="${detailHref}" class="btn btn-ghost btn-sm">Ver detalle</a>
        <button
          type="button"
          class="btn btn-ghost btn-sm save-toggle-btn ${saved ? "is-saved" : ""}"
          data-work-id="${work.id}"
          aria-pressed="${saved}"
        >
          ${saved ? "Guardado" : "Guardar"}
        </button>
      </div>
    </div>
  `;
  return article;
}

function bindSaveButtons(container, onToggleCallback) {
  container.querySelectorAll(".save-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const workId = Number(btn.getAttribute("data-work-id"));
      const nowSaved = toggleSavedId(workId);
      btn.classList.toggle("is-saved", nowSaved);
      btn.setAttribute("aria-pressed", String(nowSaved));
      btn.textContent = nowSaved ? "Guardado" : "Guardar";
      if (typeof onToggleCallback === "function") {
        onToggleCallback();
      }
    });
  });
}

function initIndexPage() {
  const totalStat = document.getElementById("totalWorksStat");
  if (totalStat) {
    totalStat.textContent = String(WORKS.length);
  }

  const categoriesGrid = document.getElementById("homeCategoriesGrid");
  if (categoriesGrid) {
    CATEGORIES.forEach((cat) => {
      const count = WORKS.filter((w) => w.category === cat.slug).length;
      const card = document.createElement("a");
      card.className = "category-card";
      card.href = `listado.html?categoria=${encodeURIComponent(cat.slug)}`;
      card.innerHTML = `
        <div>
          <div class="category-title">${cat.name}</div>
          <div class="category-meta">${cat.desc}</div>
        </div>
        <span class="badge">${count}</span>
      `;
      categoriesGrid.appendChild(card);
    });
  }

  const featuredGrid = document.getElementById("featuredWorksGrid");
  if (featuredGrid) {
    WORKS.slice(0, 3).forEach((work) => {
      featuredGrid.appendChild(buildWorkCard(work, "&from=index"));
    });
    bindSaveButtons(featuredGrid);
  }
}

function initListadoPage() {
  const params = new URLSearchParams(window.location.search);
  let queryText = (params.get("q") || "").trim();
  let selectedCategory = (params.get("categoria") || "todas").trim();
  let selectedOrientation = (params.get("orientacion") || "todas").trim();
  let onlySaved = params.get("guardados") === "1";

  const searchInput = document.getElementById("catalogSearchInput");
  const orientationSelect = document.getElementById("orientationSelect");
  const chipsContainer = document.getElementById("categoryChips");
  const catalogGrid = document.getElementById("catalogGrid");
  const emptyState = document.getElementById("emptyState");
  const resultsSummary = document.getElementById("resultsSummary");
  const clearBtn = document.getElementById("clearFiltersBtn");
  const resetEmptyBtn = document.getElementById("resetEmptyBtn");

  if (searchInput) searchInput.value = queryText;
  if (orientationSelect) orientationSelect.value = selectedOrientation;

  function renderChips() {
    if (!chipsContainer) return;
    chipsContainer.innerHTML = "";

    const allChip = document.createElement("button");
    allChip.type = "button";
    allChip.className = `chip ${!onlySaved && selectedCategory === "todas" ? "is-active" : ""}`;
    allChip.textContent = "Todas";
    allChip.addEventListener("click", () => {
      onlySaved = false;
      selectedCategory = "todas";
      renderCatalog();
    });
    chipsContainer.appendChild(allChip);

    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chip ${!onlySaved && selectedCategory === cat.slug ? "is-active" : ""}`;
      btn.textContent = cat.name;
      btn.addEventListener("click", () => {
        onlySaved = false;
        selectedCategory = cat.slug;
        renderCatalog();
      });
      chipsContainer.appendChild(btn);
    });

    const savedChip = document.createElement("button");
    savedChip.type = "button";
    savedChip.className = `chip ${onlySaved ? "is-active" : ""}`;
    savedChip.textContent = `Guardados (${getSavedIds().length})`;
    savedChip.addEventListener("click", () => {
      onlySaved = !onlySaved;
      renderCatalog();
    });
    chipsContainer.appendChild(savedChip);
  }

  function renderCatalog() {
    renderChips();
    const savedIds = getSavedIds();
    const normalizedQ = queryText.toLowerCase();

    const filtered = WORKS.filter((work) => {
      if (onlySaved && !savedIds.includes(work.id)) return false;
      if (!onlySaved && selectedCategory !== "todas" && work.category !== selectedCategory) return false;
      if (selectedOrientation !== "todas" && work.orientation !== selectedOrientation) return false;
      if (normalizedQ) {
        const haystack = [
          work.title,
          work.author,
          work.handle,
          work.categoryName,
          work.description,
          ...work.tags
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalizedQ)) return false;
      }
      return true;
    });

    if (resultsSummary) {
      resultsSummary.textContent = `Mostrando ${filtered.length} de ${WORKS.length} obras`;
    }

    if (!catalogGrid || !emptyState) return;
    catalogGrid.innerHTML = "";

    if (filtered.length === 0) {
      catalogGrid.classList.add("hidden");
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    catalogGrid.classList.remove("hidden");
    filtered.forEach((work) => {
      catalogGrid.appendChild(buildWorkCard(work, "&from=listado"));
    });
    bindSaveButtons(catalogGrid, renderCatalog);
  }

  function resetFilters() {
    queryText = "";
    selectedCategory = "todas";
    selectedOrientation = "todas";
    onlySaved = false;
    if (searchInput) searchInput.value = "";
    if (orientationSelect) orientationSelect.value = "todas";
    renderCatalog();
  }

  searchInput?.addEventListener("input", (e) => {
    queryText = e.target.value.trim();
    renderCatalog();
  });

  orientationSelect?.addEventListener("change", (e) => {
    selectedOrientation = e.target.value;
    renderCatalog();
  });

  clearBtn?.addEventListener("click", resetFilters);
  resetEmptyBtn?.addEventListener("click", resetFilters);

  renderCatalog();
}

function initDetallePage() {
  const params = new URLSearchParams(window.location.search);
  const requestedId = Number(params.get("id"));
  const fromPage = params.get("from");
  const currentWork = WORKS.find((w) => w.id === requestedId) || WORKS[0];

  const backLink = document.getElementById("backToListLink");
  if (backLink && fromPage === "index") {
    backLink.href = "index.html";
    backLink.textContent = "← Volver al inicio";
  }

  const currentIndex = WORKS.findIndex((w) => w.id === currentWork.id);
  const prevWork = WORKS[(currentIndex - 1 + WORKS.length) % WORKS.length];
  const nextWork = WORKS[(currentIndex + 1) % WORKS.length];

  const prevLink = document.getElementById("prevWorkLink");
  const nextLink = document.getElementById("nextWorkLink");
  if (prevLink) prevLink.href = `detalle.html?id=${prevWork.id}`;
  if (nextLink) nextLink.href = `detalle.html?id=${nextWork.id}`;

  const detailContainer = document.getElementById("detailContainer");
  if (detailContainer) {
    const isSaved = getSavedIds().includes(currentWork.id);
    const tagsHtml = currentWork.tags
      .map((tag) => `<span class="tag-pill">#${tag}</span>`)
      .join("");

    detailContainer.innerHTML = `
      <div class="detail-media">
        <img src="${currentWork.image}" alt="${currentWork.title} por ${currentWork.author}" />
      </div>
      <div class="detail-info">
        <span class="work-category">${currentWork.categoryName}</span>
        <h1>${currentWork.title}</h1>
        <p class="detail-desc">${currentWork.description}</p>

        <ul class="meta-list">
          <li class="meta-item">
            <span class="meta-key">Autoría</span>
            <span class="meta-val">${currentWork.author} (${currentWork.handle})</span>
          </li>
          <li class="meta-item">
            <span class="meta-key">Orientación</span>
            <span class="meta-val">${currentWork.orientation}</span>
          </li>
          <li class="meta-item">
            <span class="meta-key">Dimensiones</span>
            <span class="meta-val">${currentWork.dimensions}</span>
          </li>
          <li class="meta-item">
            <span class="meta-key">Licencia</span>
            <span class="meta-val">${currentWork.license}</span>
          </li>
        </ul>

        <div class="tags-list" aria-label="Etiquetas de la obra">${tagsHtml}</div>

        <div class="detail-cta-row">
          <button
            type="button"
            id="detailSaveBtn"
            class="btn btn-primary ${isSaved ? "is-saved" : ""}"
            aria-pressed="${isSaved}"
          >
            ${isSaved ? "Guardada en colección" : "Guardar en colección"}
          </button>
          <a
            id="downloadAssetBtn"
            href="${currentWork.image}"
            download="caleidoscopio-${currentWork.id}-${currentWork.category}.svg"
            class="btn btn-secondary"
          >
            Descargar composición
          </a>
          <a href="listado.html?categoria=${encodeURIComponent(currentWork.category)}" class="btn btn-ghost">
            Más de ${currentWork.categoryName}
          </a>
        </div>
      </div>
    `;

    const saveBtn = document.getElementById("detailSaveBtn");
    saveBtn?.addEventListener("click", () => {
      const savedNow = toggleSavedId(currentWork.id);
      saveBtn.classList.toggle("is-saved", savedNow);
      saveBtn.setAttribute("aria-pressed", String(savedNow));
      saveBtn.textContent = savedNow ? "Guardada en colección" : "Guardar en colección";
    });
  }

  const relatedCategoryLink = document.getElementById("relatedCategoryLink");
  if (relatedCategoryLink) {
    relatedCategoryLink.href = `listado.html?categoria=${encodeURIComponent(currentWork.category)}`;
    relatedCategoryLink.textContent = `Ver más en ${currentWork.categoryName} →`;
  }

  const relatedGrid = document.getElementById("relatedWorksGrid");
  if (relatedGrid) {
    const sameCategory = WORKS.filter((w) => w.id !== currentWork.id && w.category === currentWork.category);
    const fallbackOthers = WORKS.filter((w) => w.id !== currentWork.id && w.category !== currentWork.category);
    const relatedList = [...sameCategory, ...fallbackOthers].slice(0, 3);

    relatedList.forEach((work) => {
      relatedGrid.appendChild(buildWorkCard(work));
    });
    bindSaveButtons(relatedGrid);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateSavedBadge();
  const page = document.body.dataset.page;
  if (page === "index") {
    initIndexPage();
  } else if (page === "listado") {
    initListadoPage();
  } else if (page === "detalle") {
    initDetallePage();
  }
});
