// =====================================================================
// app.js : les "pages" de l'appli et la navigation entre elles
// Chaque page est une fonction qui remplit <main id="view">.
// =====================================================================

const view = document.getElementById("view");
const titleEl = document.getElementById("page-title");
const backBtn = document.getElementById("btn-back");
const settingsBtn = document.getElementById("btn-settings");

// Jour affiché sur l'accueil (par défaut aujourd'hui ; flèches pour changer)
let currentDay = Util.todayKey();

// ---------------------------------------------------------------------
// Navigation : l'adresse se termine par #accueil, #reglages, #pas...
// Le bouton "Précédent" du navigateur fonctionne donc naturellement.
// ---------------------------------------------------------------------
const routes = {
  accueil: renderHome,
  reglages: renderSettings,
  pas: renderSteps,
  sommeil: renderSleep,
  aliment: renderMealChoice,          // #aliment            : choix du repas
  repas: renderMeal,                  // #repas/midi         : 4 propositions + recherche
  quantite: renderFoodQty,            // #quantite/midi/id   : quantité d'un aliment
  nouveau: renderNewFood,             // #nouveau/midi       : créer un aliment ou un repas type
  boisson: renderDrinks,              // #boisson            : choix de la boisson
  contenance: renderDrinkSize,        // #contenance/id      : choix de la contenance
  "nouvelle-boisson": renderNewDrink, // #nouvelle-boisson   : créer une boisson
  bilan: renderReport,                // #bilan/jour ou #bilan/semaine
  export: renderExport,               // #export             : CSV entre deux dates
};

function go(page) {
  location.hash = page;
}

// Petit message temporaire en bas de l'écran
let toastTimer;
function toast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
}

function router() {
  // "#quantite/midi/banane" -> page "quantite", paramètres ["midi", "banane"]
  const [page, ...params] = (location.hash.slice(1) || "accueil").split("/").map(decodeURIComponent);
  const render = routes[page] ? () => routes[page](...params) : renderHome;
  backBtn.hidden = page === "accueil";
  settingsBtn.hidden = page !== "accueil";
  view.scrollTop = 0;
  window.scrollTo(0, 0);
  render();
}

backBtn.addEventListener("click", () => history.length > 1 ? history.back() : go("accueil"));
settingsBtn.addEventListener("click", () => go("reglages"));
window.addEventListener("hashchange", router);

// ---------------------------------------------------------------------
// Barre de progression : "Il reste X" ou "Dépassé de X"
// ---------------------------------------------------------------------
function progressBar(label, value, goal, unit, kind) {
  const pct = goal > 0 ? Math.min(100, (value / goal) * 100) : 0;
  const rest = goal - value;
  const over = rest < 0;
  const restText = over
    ? `Dépassé de <b>${Util.fmt(-rest)} ${unit}</b>`
    : `Il reste <b>${Util.fmt(rest)} ${unit}</b>`;
  return `
    <div class="progress ${kind} ${over ? "over" : ""}">
      <div class="progress-head">
        <span class="progress-label">${label}</span>
        <span class="progress-values">${Util.fmt(value)} / ${Util.fmt(goal)} ${unit}</span>
      </div>
      <div class="bar"><div class="bar-fill" style="width:${pct}%"></div></div>
      <div class="progress-rest">${restText}</div>
    </div>`;
}

// ---------------------------------------------------------------------
// PAGE 1 : Accueil
// ---------------------------------------------------------------------
function renderHome() {
  const isToday = currentDay === Util.todayKey();
  titleEl.textContent = isToday ? "Aujourd'hui" : "Journée";

  const g = Store.getGoals();
  const t = Store.totalsFor(currentDay);
  const steps = Store.getSteps(currentDay);
  const sleep = Store.getSleep(currentDay);
  const entries = Store.entriesFor(currentDay);

  view.innerHTML = `
    <div class="day-nav">
      <button class="icon-btn" id="prev-day" aria-label="Jour précédent">‹</button>
      <span class="day-label">${Util.formatDate(currentDay)}</span>
      <button class="icon-btn" id="next-day" aria-label="Jour suivant" ${isToday ? "disabled" : ""}>›</button>
    </div>

    <section class="card">
      <div class="hero ${t.kcal > g.kcal ? "over" : ""}">
        <div class="hero-number">${Util.fmt(Math.abs(g.kcal - t.kcal))}</div>
        <div class="hero-label">${t.kcal > g.kcal ? "kcal au-dessus de l'objectif" : "kcal restantes aujourd'hui"}</div>
      </div>
      ${progressBar("Calories", t.kcal, g.kcal, "kcal", "kcal")}
      ${progressBar("Protéines", t.protein, g.protein, "g", "protein")}
      ${progressBar("Boissons", t.water, g.water, "ml", "water")}
      <div class="macros">Glucides ${Util.fmt(t.carbs)} g · Lipides ${Util.fmt(t.fat)} g</div>
    </section>

    <div class="big-buttons">
      <button class="big-btn food" data-go="aliment">🍽️<span>Aliment</span></button>
      <button class="big-btn drink" data-go="boisson">💧<span>Boisson</span></button>
    </div>

    <section class="card list">
      <button class="row" data-go="pas">
        <span>👟 Pas du jour</span>
        <span class="row-value">${steps != null ? Util.fmt(steps) : "À saisir"} ›</span>
      </button>
      <button class="row" data-go="sommeil">
        <span>😴 Sommeil</span>
        <span class="row-value">${sleep != null ? formatSleep(sleep) : "À saisir"} ›</span>
      </button>
      <button class="row" data-go="bilan">
        <span>📊 Bilan jour / semaine</span><span class="row-value">›</span>
      </button>
      <button class="row" data-go="export">
        <span>📤 Exporter en CSV</span><span class="row-value">›</span>
      </button>
    </section>

    <section class="card">
      <h2>Saisies du jour</h2>
      ${entries.length === 0
        ? `<p class="muted">Rien d'encodé pour l'instant.</p>`
        : entries.map(entryRow).join("")}
    </section>
  `;

  // Les boutons qui mènent à une autre page
  view.querySelectorAll("[data-go]").forEach((b) =>
    b.addEventListener("click", () => go(b.dataset.go)));

  // Changer de jour
  view.querySelector("#prev-day").addEventListener("click", () => {
    currentDay = Util.addDays(currentDay, -1);
    renderHome();
  });
  view.querySelector("#next-day").addEventListener("click", () => {
    if (!isToday) { currentDay = Util.addDays(currentDay, 1); renderHome(); }
  });

  // Supprimer une saisie
  view.querySelectorAll("[data-del]").forEach((b) =>
    b.addEventListener("click", () => {
      if (confirm("Supprimer cette saisie ?")) {
        Store.deleteEntry(b.dataset.del);
        toast("Saisie supprimée");
        renderHome();
      }
    }));
}

function entryRow(e) {
  const icon = e.kind === "drink" ? "💧" : "🍽️";
  const unit = e.unit === "portion" ? (e.qty > 1 ? "portions" : "portion") : (e.unit || "");
  const qty = e.qty ? ` · ${Util.fmt(e.qty, 1)} ${unit}` : "";
  const meal = e.kind === "food" && e.meal ? ` · ${mealLabel(e.meal)}` : "";
  return `
    <div class="entry">
      <div>
        <div class="entry-name">${icon} ${Util.esc(e.name)}</div>
        <div class="muted small">${e.time}${meal}${qty} · ${Util.fmt(e.kcal)} kcal · ${Util.fmt(e.protein, 1)} g prot.</div>
      </div>
      <button class="icon-btn del" data-del="${e.id}" aria-label="Supprimer">✕</button>
    </div>`;
}

function formatSleep(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h} h ${String(m).padStart(2, "0")}`;
}

// ---------------------------------------------------------------------
// Réglages : objectifs quotidiens
// ---------------------------------------------------------------------
function renderSettings() {
  titleEl.textContent = "Objectifs";
  const g = Store.getGoals();
  view.innerHTML = `
    <form class="card form" id="goals-form">
      <label>Calories par jour (kcal)
        <input type="number" name="kcal" inputmode="numeric" min="0" step="10" value="${g.kcal}" required>
      </label>
      <label>Protéines par jour (g)
        <input type="number" name="protein" inputmode="numeric" min="0" step="1" value="${g.protein}" required>
      </label>
      <label>Boissons par jour (ml)
        <input type="number" name="water" inputmode="numeric" min="0" step="50" value="${g.water}" required>
      </label>
      <button class="primary" type="submit">Enregistrer</button>
    </form>

    <h2 class="section-title">Sauvegarde</h2>
    <section class="card">
      <p class="muted small">Vos données sont uniquement sur cet appareil. Si vous supprimez l'appli
        de l'écran d'accueil, elles sont effacées. Faites une sauvegarde de temps en temps.</p>
      <button class="secondary" id="backup">💾 Sauvegarder toutes mes données</button>
      <label class="secondary as-btn">📂 Restaurer une sauvegarde
        <input type="file" id="restore" accept=".json,application/json" hidden>
      </label>
    </section>
  `;
  view.querySelector("#backup").addEventListener("click", () =>
    shareFile(`suividiete_sauvegarde_${Util.todayKey()}.json`, JSON.stringify(Store.data, null, 1), "application/json"));
  view.querySelector("#restore").addEventListener("change", async (ev) => {
    const file = ev.target.files[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data.entries) || !data.goals) throw new Error("format");
      if (!confirm(`Remplacer les données actuelles par cette sauvegarde (${data.entries.length} saisies) ?`)) return;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      Store.load();
      toast("Sauvegarde restaurée ✓");
      go("accueil");
    } catch (e) {
      toast("Ce fichier n'est pas une sauvegarde valide");
    }
  });
  view.querySelector("#goals-form").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = new FormData(ev.target);
    Store.setGoals({
      kcal: Number(f.get("kcal")),
      protein: Number(f.get("protein")),
      water: Number(f.get("water")),
    });
    toast("Objectifs enregistrés ✓");
    go("accueil");
  });
}

// ---------------------------------------------------------------------
// Champ date commun (pas, sommeil) : on peut choisir un jour passé
// ---------------------------------------------------------------------
function dateField(value) {
  return `
    <label>Jour
      <input type="date" name="date" value="${value}" max="${Util.todayKey()}" required>
    </label>`;
}

// ---------------------------------------------------------------------
// Pas du jour
// ---------------------------------------------------------------------
function renderSteps() {
  titleEl.textContent = "Pas";
  view.innerHTML = `
    <form class="card form" id="steps-form">
      ${dateField(currentDay)}
      <label>Nombre de pas
        <input type="number" name="steps" inputmode="numeric" min="0" step="1"
               placeholder="ex. 8500" required>
      </label>
      <button class="primary" type="submit">Enregistrer</button>
    </form>
  `;
  const form = view.querySelector("#steps-form");
  // Quand on change de jour, on affiche ce qui était déjà encodé ce jour-là
  const fill = () => { form.steps.value = Store.getSteps(form.date.value) ?? ""; };
  form.date.addEventListener("change", fill);
  fill();
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    Store.setSteps(form.date.value, Number(form.steps.value));
    currentDay = form.date.value;
    toast("Pas enregistrés ✓");
    go("accueil");
  });
}

// ---------------------------------------------------------------------
// Sommeil (heures + minutes) : la nuit qui précède le jour choisi
// ---------------------------------------------------------------------
function renderSleep() {
  titleEl.textContent = "Sommeil";
  view.innerHTML = `
    <form class="card form" id="sleep-form">
      ${dateField(currentDay)}
      <p class="muted small hint">La nuit qui précède ce jour (nuit du dimanche au lundi = lundi).</p>
      <div class="inline">
        <label>Heures
          <input type="number" name="h" inputmode="numeric" min="0" max="24" placeholder="7" required>
        </label>
        <label>Minutes
          <input type="number" name="m" inputmode="numeric" min="0" max="59" placeholder="30">
        </label>
      </div>
      <button class="primary" type="submit">Enregistrer</button>
    </form>
  `;
  const form = view.querySelector("#sleep-form");
  const fill = () => {
    const v = Store.getSleep(form.date.value);
    form.h.value = v != null ? Math.floor(v / 60) : "";
    form.m.value = v != null ? v % 60 : "";
  };
  form.date.addEventListener("change", fill);
  fill();
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    Store.setSleep(form.date.value, Number(form.h.value) * 60 + Number(form.m.value || 0));
    currentDay = form.date.value;
    toast("Sommeil enregistré ✓");
    go("accueil");
  });
}

// =====================================================================
// ALIMENTS
// =====================================================================

// Bandeau rappelant le jour, si on encode pour un jour passé
function dayBanner() {
  if (currentDay === Util.todayKey()) return "";
  return `<div class="banner">Saisie pour le <b>${Util.formatDate(currentDay)}</b></div>`;
}

// Repas le plus probable selon l'heure
function mealForNow() {
  const h = new Date().getHours();
  if (h < 10) return "petit-dej";
  if (h < 12) return "collation";
  if (h < 15) return "midi";
  if (h < 18) return "collation";
  if (h < 21.5) return "soir";
  return "collation-soir";
}

function mealLabel(id) {
  return (MEALS.find((m) => m.id === id) || {}).label || id;
}

// Recherche sans tenir compte des accents ni des majuscules
function norm(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/gi, "oe").toLowerCase();
}

// Valeurs nutritionnelles pour une quantité donnée
function nutrition(item, qty) {
  // Aliment "pour 100 g" ou boisson "pour 100 ml" : règle de trois
  // Repas type "par portion" : multiplié par le nombre de portions
  const factor = item.per === "portion" ? qty : qty / 100;
  return {
    kcal: Math.round((item.kcal || 0) * factor),
    protein: Math.round((item.protein || 0) * factor * 10) / 10,
    carbs: Math.round((item.carbs || 0) * factor * 10) / 10,
    fat: Math.round((item.fat || 0) * factor * 10) / 10,
  };
}

// Petite tuile cliquable (pour les 4 propositions)
function tile(item, href, sub) {
  return `
    <button class="tile" data-href="${href}">
      <span class="tile-name">${Util.esc(item.name)}</span>
      <span class="tile-sub">${sub}</span>
    </button>`;
}

function foodSub(f) {
  return f.per === "portion"
    ? `${Util.fmt(f.kcal)} kcal · repas type`
    : `${Util.fmt(f.kcal)} kcal / 100 g`;
}

function bindHrefs() {
  view.querySelectorAll("[data-href]").forEach((b) =>
    b.addEventListener("click", () => go(b.dataset.href)));
}

// ---------- Choix du repas ----------
function renderMealChoice() {
  titleEl.textContent = "Quel repas ?";
  const suggested = mealForNow();
  const entries = Store.entriesFor(currentDay);
  view.innerHTML = `
    ${dayBanner()}
    <div class="meal-list">
      ${MEALS.map((m) => {
        const kcal = entries.filter((e) => e.meal === m.id).reduce((t, e) => t + (e.kcal || 0), 0);
        return `
          <button class="meal-btn ${m.id === suggested && currentDay === Util.todayKey() ? "suggested" : ""}" data-href="repas/${m.id}">
            <span>${m.label}</span>
            <span class="meal-kcal">${kcal ? Util.fmt(kcal) + " kcal" : ""} ›</span>
          </button>`;
      }).join("")}
    </div>
  `;
  bindHrefs();
}

// ---------- Un repas : 4 propositions, recherche, création ----------
function renderMeal(meal) {
  titleEl.textContent = mealLabel(meal);
  const top = Store.topFoods(meal);
  const already = Store.entriesFor(currentDay).filter((e) => e.kind === "food" && e.meal === meal);

  view.innerHTML = `
    ${dayBanner()}
    <h2 class="section-title">Raccourcis</h2>
    <div class="tiles">
      ${top.map((f) => tile(f, `quantite/${meal}/${f.id}`, foodSub(f))).join("")}
    </div>

    <div class="search">
      <input type="search" id="q" placeholder="🔍 Rechercher un aliment" autocomplete="off">
    </div>
    <div class="card list results" id="results" hidden></div>

    <button class="secondary" data-href="nouveau/${meal}">＋ Nouvel aliment ou repas type</button>

    ${already.length ? `
      <section class="card">
        <h2>Déjà encodé pour ce repas</h2>
        ${already.map(entryRow).join("")}
        <button class="link-btn" id="save-template">⭐ Enregistrer ce repas comme repas type</button>
      </section>` : ""}
  `;
  bindHrefs();

  // Recherche en direct
  const q = view.querySelector("#q");
  const results = view.querySelector("#results");
  q.addEventListener("input", () => {
    const term = norm(q.value.trim());
    if (term.length < 2) { results.hidden = true; return; }
    const words = term.split(/\s+/);
    const found = Store.allFoods()
      .filter((f) => words.every((w) => norm(f.name).includes(w)))
      .slice(0, 30);
    results.hidden = false;
    results.innerHTML = found.length
      ? found.map((f) => `
          <button class="row" data-href="quantite/${meal}/${f.id}">
            <span>${Util.esc(f.name)}</span>
            <span class="row-value">${foodSub(f)}</span>
          </button>`).join("")
      : `<p class="muted">Aucun résultat. Créez-le avec le bouton ci-dessous.</p>`;
    results.querySelectorAll("[data-href]").forEach((b) =>
      b.addEventListener("click", () => go(b.dataset.href)));
  });

  // Supprimer une saisie de ce repas
  view.querySelectorAll("[data-del]").forEach((b) =>
    b.addEventListener("click", () => {
      if (confirm("Supprimer cette saisie ?")) {
        Store.deleteEntry(b.dataset.del);
        toast("Saisie supprimée");
        renderMeal(meal);
      }
    }));

  // Transformer ce qui a été mangé en "repas type" réutilisable
  const saveTpl = view.querySelector("#save-template");
  if (saveTpl) saveTpl.addEventListener("click", () => {
    const suggestion = already.map((e) => e.name).join(" + ");
    const name = prompt("Nom du repas type :", suggestion);
    if (!name) return;
    const sum = (k) => Math.round(already.reduce((t, e) => t + (e[k] || 0), 0) * 10) / 10;
    const tpl = Store.addCustomFood({
      name, per: "portion",
      kcal: sum("kcal"), protein: sum("protein"), carbs: sum("carbs"), fat: sum("fat"),
    });
    Store.toggleFavFood(meal, tpl.id);
    toast("Repas type enregistré ⭐");
    renderMeal(meal);
  });
}

// ---------- Quantité d'un aliment ----------
function renderFoodQty(meal, id) {
  const f = Store.food(id);
  if (!f) return go("repas/" + meal);
  titleEl.textContent = mealLabel(meal);
  const isPortion = f.per === "portion";
  const unit = isPortion ? "portion(s)" : "g";
  const start = isPortion ? 1 : (f.portion ? f.portion.g : 100);
  const chips = isPortion
    ? [0.5, 1, 1.5, 2].map((n) => ({ label: `${n} portion${n > 1 ? "s" : ""}`, qty: n }))
    : [
        ...(f.portion ? [
          { label: `${f.portion.label} (${f.portion.g} g)`, qty: f.portion.g },
          { label: `× 2 (${f.portion.g * 2} g)`, qty: f.portion.g * 2 },
        ] : []),
        { label: "100 g", qty: 100 },
        { label: "200 g", qty: 200 },
      ];

  view.innerHTML = `
    ${dayBanner()}
    <section class="card">
      <div class="food-head">
        <h2>${Util.esc(f.name)}</h2>
        <button class="icon-btn star ${Store.isFavFood(meal, f.id) ? "on" : ""}" id="star"
                aria-label="Favori">${Store.isFavFood(meal, f.id) ? "★" : "☆"}</button>
      </div>
      <p class="muted small">${isPortion ? "Repas type, valeurs pour 1 portion" : "Valeurs pour 100 g"} :
        ${Util.fmt(f.kcal)} kcal · P ${Util.fmt(f.protein, 1)} · G ${Util.fmt(f.carbs, 1)} · L ${Util.fmt(f.fat, 1)}</p>

      <div class="chips">
        ${chips.map((c) => `<button class="chip" data-qty="${c.qty}">${c.label}</button>`).join("")}
      </div>

      <form class="form" id="qty-form">
        <label>Quantité (${unit})
          <input type="number" name="qty" inputmode="decimal" min="0" step="${isPortion ? 0.5 : 1}" value="${start}" required>
        </label>
        <div class="preview" id="preview"></div>
        <button class="primary" type="submit">Ajouter</button>
      </form>
    </section>
  `;

  const form = view.querySelector("#qty-form");
  const preview = view.querySelector("#preview");
  const update = () => {
    const n = nutrition(f, Number(form.qty.value) || 0);
    preview.innerHTML = `
      <div><b>${Util.fmt(n.kcal)}</b><span>kcal</span></div>
      <div><b>${Util.fmt(n.protein, 1)}</b><span>prot. g</span></div>
      <div><b>${Util.fmt(n.carbs, 1)}</b><span>gluc. g</span></div>
      <div><b>${Util.fmt(n.fat, 1)}</b><span>lip. g</span></div>`;
    view.querySelectorAll(".chip").forEach((c) =>
      c.classList.toggle("on", Number(c.dataset.qty) === Number(form.qty.value)));
  };
  form.qty.addEventListener("input", update);
  view.querySelectorAll(".chip").forEach((c) =>
    c.addEventListener("click", () => { form.qty.value = c.dataset.qty; update(); }));
  update();

  view.querySelector("#star").addEventListener("click", () => {
    Store.toggleFavFood(meal, f.id);
    toast(Store.isFavFood(meal, f.id) ? "Ajouté aux favoris ⭐" : "Retiré des favoris");
    renderFoodQty(meal, id);
  });

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const qty = Number(form.qty.value);
    Store.addEntry({
      date: currentDay, kind: "food", meal, refId: f.id, name: f.name,
      qty, unit: isPortion ? "portion" : "g", ...nutrition(f, qty),
    });
    toast(`${f.name} ajouté ✓`);
    go("accueil");
  });
}

// ---------- Créer un aliment (pour 100 g) ou un repas type (total) ----------
function renderNewFood(meal) {
  titleEl.textContent = "Nouveau";
  view.innerHTML = `
    ${dayBanner()}
    <form class="card form" id="new-form">
      <div class="segmented">
        <label><input type="radio" name="per" value="100g" checked><span>Aliment (pour 100 g)</span></label>
        <label><input type="radio" name="per" value="portion"><span>Repas (total)</span></label>
      </div>
      <label>Nom
        <input type="text" name="name" required placeholder="ex. Granola maison">
      </label>
      <p class="muted small hint" id="per-hint">Valeurs indiquées pour 100 g (voir l'étiquette).</p>
      <div class="inline">
        <label>Calories (kcal)<input type="number" name="kcal" inputmode="decimal" min="0" step="any" required></label>
        <label>Protéines (g)<input type="number" name="protein" inputmode="decimal" min="0" step="any" required></label>
        <label>Glucides (g)<input type="number" name="carbs" inputmode="decimal" min="0" step="any" value="0"></label>
        <label>Lipides (g)<input type="number" name="fat" inputmode="decimal" min="0" step="any" value="0"></label>
      </div>
      <label id="portion-field">Portion habituelle (g, facultatif)
        <input type="number" name="portion" inputmode="numeric" min="0" placeholder="ex. 40">
      </label>
      <button class="primary" type="submit">Enregistrer et continuer</button>
    </form>
  `;
  const form = view.querySelector("#new-form");
  const hint = view.querySelector("#per-hint");
  const portionField = view.querySelector("#portion-field");
  form.querySelectorAll("[name=per]").forEach((r) => r.addEventListener("change", () => {
    const isPortion = form.per.value === "portion";
    hint.textContent = isPortion
      ? "Valeurs totales pour le repas entier (ex. 2 œufs + 1 yaourt)."
      : "Valeurs indiquées pour 100 g (voir l'étiquette).";
    portionField.hidden = isPortion;
  }));

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const num = (k) => Number(form[k].value) || 0;
    const food = {
      name: form.name.value.trim(), per: form.per.value,
      kcal: num("kcal"), protein: num("protein"), carbs: num("carbs"), fat: num("fat"),
    };
    if (food.per === "100g" && num("portion") > 0) food.portion = { label: "1 portion", g: num("portion") };
    const f = Store.addCustomFood(food);
    Store.toggleFavFood(meal, f.id);   // une création arrive directement dans les raccourcis
    history.replaceState(null, "", "#repas/" + meal);  // "retour" ramène au repas, pas au formulaire
    go(`quantite/${meal}/${f.id}`);
  });
}

// =====================================================================
// BOISSONS
// =====================================================================
function drinkSub(d) {
  return d.kcal ? `${Util.fmt(d.kcal)} kcal / 100 ml` : "0 kcal";
}

function renderDrinks() {
  titleEl.textContent = "Boisson";
  const top = Store.topDrinks();
  const topIds = top.map((d) => d.id);
  const others = Store.allDrinks().filter((d) => !topIds.includes(d.id));
  view.innerHTML = `
    ${dayBanner()}
    <h2 class="section-title">Raccourcis</h2>
    <div class="tiles drinks">
      ${top.map((d) => tile(d, `contenance/${d.id}`, drinkSub(d))).join("")}
    </div>
    <section class="card list">
      ${others.map((d) => `
        <button class="row" data-href="contenance/${d.id}">
          <span>${Util.esc(d.name)}</span><span class="row-value">${drinkSub(d)} ›</span>
        </button>`).join("")}
    </section>
    <button class="secondary" data-href="nouvelle-boisson">＋ Nouvelle boisson</button>
  `;
  bindHrefs();
}

function renderDrinkSize(id) {
  const d = Store.drink(id);
  if (!d) return go("boisson");
  titleEl.textContent = d.name;
  const sizes = Store.topSizes(id);
  view.innerHTML = `
    ${dayBanner()}
    <div class="food-head">
      <h2 class="section-title">Quelle quantité ?</h2>
      <button class="icon-btn star ${Store.isFavDrink(id) ? "on" : ""}" id="star" aria-label="Favori">${Store.isFavDrink(id) ? "★" : "☆"}</button>
    </div>
    <div class="tiles drinks">
      ${sizes.map((ml) => `
        <button class="tile size" data-ml="${ml}">
          <span class="tile-name">${ml} ml</span>
          <span class="tile-sub">${d.kcal ? Util.fmt(nutrition(d, ml).kcal) + " kcal" : "&nbsp;"}</span>
        </button>`).join("")}
    </div>
    <form class="card form" id="ml-form">
      <label>Autre quantité (ml)
        <input type="number" name="ml" inputmode="numeric" min="1" step="1" placeholder="ex. 750" required>
      </label>
      <button class="primary" type="submit">Ajouter</button>
    </form>
  `;
  const add = (ml) => {
    Store.addEntry({
      date: currentDay, kind: "drink", refId: d.id, name: d.name,
      qty: ml, unit: "ml", ...nutrition(d, ml),
    });
    toast(`${d.name} ${ml} ml ajouté ✓`);
    go("accueil");
  };
  view.querySelectorAll("[data-ml]").forEach((b) =>
    b.addEventListener("click", () => add(Number(b.dataset.ml))));
  view.querySelector("#ml-form").addEventListener("submit", (ev) => {
    ev.preventDefault();
    add(Number(ev.target.ml.value));
  });
  view.querySelector("#star").addEventListener("click", () => {
    Store.toggleFavDrink(id);
    toast(Store.isFavDrink(id) ? "Ajouté aux favoris ⭐" : "Retiré des favoris");
    renderDrinkSize(id);
  });
}

function renderNewDrink() {
  titleEl.textContent = "Nouvelle boisson";
  view.innerHTML = `
    ${dayBanner()}
    <form class="card form" id="new-drink">
      <label>Nom
        <input type="text" name="name" required placeholder="ex. Kombucha">
      </label>
      <p class="muted small hint">Valeurs pour 100 ml (0 pour une boisson sans calories).</p>
      <div class="inline">
        <label>Calories (kcal)<input type="number" name="kcal" inputmode="decimal" min="0" step="any" value="0"></label>
        <label>Protéines (g)<input type="number" name="protein" inputmode="decimal" min="0" step="any" value="0"></label>
        <label>Glucides (g)<input type="number" name="carbs" inputmode="decimal" min="0" step="any" value="0"></label>
        <label>Lipides (g)<input type="number" name="fat" inputmode="decimal" min="0" step="any" value="0"></label>
      </div>
      <button class="primary" type="submit">Enregistrer et continuer</button>
    </form>
  `;
  view.querySelector("#new-drink").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = ev.target;
    const d = Store.addCustomDrink({
      name: f.name.value.trim(),
      kcal: Number(f.kcal.value) || 0, protein: Number(f.protein.value) || 0,
      carbs: Number(f.carbs.value) || 0, fat: Number(f.fat.value) || 0,
      sizes: [250, 330, 500, 150],
    });
    Store.toggleFavDrink(d.id);
    history.replaceState(null, "", "#boisson");
    go("contenance/" + d.id);
  });
}

// =====================================================================
// BILAN : jour / semaine
// =====================================================================
function renderReport(mode = "jour") {
  titleEl.textContent = "Bilan";
  view.innerHTML = `
    <div class="segmented tabs">
      <button class="${mode === "jour" ? "on" : ""}" data-mode="jour">Jour</button>
      <button class="${mode === "semaine" ? "on" : ""}" data-mode="semaine">7 jours</button>
    </div>
    <div class="day-nav">
      <button class="icon-btn" id="prev" aria-label="Précédent">‹</button>
      <span class="day-label" id="period"></span>
      <button class="icon-btn" id="next" aria-label="Suivant">›</button>
    </div>
    <div id="report"></div>
  `;
  view.querySelectorAll("[data-mode]").forEach((b) =>
    b.addEventListener("click", () => {
      history.replaceState(null, "", "#bilan/" + b.dataset.mode);
      renderReport(b.dataset.mode);
    }));

  const step = mode === "jour" ? 1 : 7;
  const draw = () => {
    const isToday = currentDay === Util.todayKey();
    view.querySelector("#next").disabled = isToday;
    if (mode === "jour") drawDayReport(); else drawWeekReport();
  };
  view.querySelector("#prev").addEventListener("click", () => { currentDay = Util.addDays(currentDay, -step); draw(); });
  view.querySelector("#next").addEventListener("click", () => {
    const next = Util.addDays(currentDay, step);
    currentDay = next > Util.todayKey() ? Util.todayKey() : next;
    draw();
  });
  draw();
}

// Comparaison avec l'objectif : "92 %" en vert / orange / rouge
function goalPct(value, goal) {
  if (!goal) return "";
  const pct = Math.round((value / goal) * 100);
  const cls = pct > 105 ? "bad" : pct >= 90 ? "good" : "mid";
  return `<span class="pct ${cls}">${pct} %</span>`;
}

function drawDayReport() {
  view.querySelector("#period").textContent = Util.formatDate(currentDay);
  const g = Store.getGoals();
  const t = Store.totalsFor(currentDay);
  const entries = Store.entriesFor(currentDay);
  const steps = Store.getSteps(currentDay);
  const sleep = Store.getSleep(currentDay);

  const mealBlocks = MEALS.map((m) => {
    const list = entries.filter((e) => e.kind === "food" && e.meal === m.id);
    if (!list.length) return "";
    const kcal = list.reduce((s, e) => s + (e.kcal || 0), 0);
    const prot = list.reduce((s, e) => s + (e.protein || 0), 0);
    return `
      <div class="report-meal">
        <div class="report-meal-head"><b>${m.label}</b><span>${Util.fmt(kcal)} kcal · ${Util.fmt(prot, 1)} g prot.</span></div>
        ${list.map((e) => `<div class="report-line"><span>${Util.esc(e.name)}</span><span>${Util.fmt(e.qty, 1)} ${e.unit === "portion" ? "port." : e.unit} · ${Util.fmt(e.kcal)} kcal</span></div>`).join("")}
      </div>`;
  }).join("");
  const drinks = entries.filter((e) => e.kind === "drink");

  view.querySelector("#report").innerHTML = `
    <section class="card stats">
      <div class="stat"><span>Calories</span><b>${Util.fmt(t.kcal)}</b><small>/ ${Util.fmt(g.kcal)} kcal ${goalPct(t.kcal, g.kcal)}</small></div>
      <div class="stat"><span>Protéines</span><b>${Util.fmt(t.protein, 1)}</b><small>/ ${Util.fmt(g.protein)} g ${goalPct(t.protein, g.protein)}</small></div>
      <div class="stat"><span>Boissons</span><b>${Util.fmt(t.water)}</b><small>/ ${Util.fmt(g.water)} ml ${goalPct(t.water, g.water)}</small></div>
      <div class="stat"><span>Glucides · Lipides</span><b>${Util.fmt(t.carbs)} · ${Util.fmt(t.fat)}</b><small>g</small></div>
      <div class="stat"><span>Pas</span><b>${steps != null ? Util.fmt(steps) : "–"}</b><small>&nbsp;</small></div>
      <div class="stat"><span>Sommeil</span><b>${sleep != null ? formatSleep(sleep) : "–"}</b><small>&nbsp;</small></div>
    </section>
    <section class="card">
      <h2>Repas</h2>
      ${mealBlocks || `<p class="muted">Aucun aliment encodé.</p>`}
      ${drinks.length ? `
        <div class="report-meal">
          <div class="report-meal-head"><b>Boissons</b><span>${Util.fmt(t.water)} ml</span></div>
          ${drinks.map((e) => `<div class="report-line"><span>${e.time} ${Util.esc(e.name)}</span><span>${Util.fmt(e.qty)} ml${e.kcal ? " · " + Util.fmt(e.kcal) + " kcal" : ""}</span></div>`).join("")}
        </div>` : ""}
    </section>
  `;
}

function drawWeekReport() {
  const days = [];
  for (let i = 6; i >= 0; i--) days.push(Util.addDays(currentDay, -i));
  const short = (k) => Util.parseKey(k).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric" });
  view.querySelector("#period").textContent =
    `${Util.parseKey(days[0]).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })} – ${Util.parseKey(days[6]).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}`;

  const g = Store.getGoals();
  const rows = days.map((d) => ({
    d, ...Store.totalsFor(d),
    n: Store.entriesFor(d).length,
    steps: Store.getSteps(d), sleep: Store.getSleep(d),
  }));
  const filled = rows.filter((r) => r.n > 0);
  const avg = (k) => filled.length ? filled.reduce((s, r) => s + r[k], 0) / filled.length : 0;
  const withVal = (k) => rows.filter((r) => r[k] != null);
  const avgOf = (k) => withVal(k).length ? withVal(k).reduce((s, r) => s + r[k], 0) / withVal(k).length : null;

  // Graphique en barres : kcal par jour, ligne pointillée = objectif
  const max = Math.max(g.kcal * 1.2, ...rows.map((r) => r.kcal));
  const goalPos = (g.kcal / max) * 100;
  const chart = `
    <div class="chart">
      <div class="chart-goal" style="bottom:${goalPos}%"><span>${Util.fmt(g.kcal)}</span></div>
      ${rows.map((r) => `
        <div class="chart-col">
          <div class="chart-bar ${r.kcal > g.kcal * 1.05 ? "over" : ""}" style="height:${(r.kcal / max) * 100}%"
               title="${Util.fmt(r.kcal)} kcal"></div>
        </div>`).join("")}
    </div>
    <div class="chart-labels">${rows.map((r) => `<span>${short(r.d)}</span>`).join("")}</div>`;

  view.querySelector("#report").innerHTML = `
    <section class="card">
      <h2>Calories par jour</h2>
      ${chart}
    </section>
    <section class="card stats">
      <div class="stat"><span>Moy. calories</span><b>${Util.fmt(avg("kcal"))}</b><small>kcal ${goalPct(avg("kcal"), g.kcal)}</small></div>
      <div class="stat"><span>Moy. protéines</span><b>${Util.fmt(avg("protein"))}</b><small>g ${goalPct(avg("protein"), g.protein)}</small></div>
      <div class="stat"><span>Moy. boissons</span><b>${Util.fmt(avg("water"))}</b><small>ml ${goalPct(avg("water"), g.water)}</small></div>
      <div class="stat"><span>Moy. pas</span><b>${avgOf("steps") != null ? Util.fmt(avgOf("steps")) : "–"}</b><small>&nbsp;</small></div>
      <div class="stat"><span>Moy. sommeil</span><b>${avgOf("sleep") != null ? formatSleep(Math.round(avgOf("sleep"))) : "–"}</b><small>&nbsp;</small></div>
      <div class="stat"><span>Jours encodés</span><b>${filled.length} / 7</b><small>&nbsp;</small></div>
    </section>
    <section class="card table-card">
      <table class="week">
        <thead><tr><th></th><th>kcal</th><th>prot.</th><th>ml</th><th>pas</th><th>som.</th></tr></thead>
        <tbody>
          ${rows.map((r) => `
            <tr data-day="${r.d}">
              <td>${short(r.d)}</td>
              <td>${r.n ? Util.fmt(r.kcal) : "–"}</td>
              <td>${r.n ? Util.fmt(r.protein) : "–"}</td>
              <td>${r.water ? Util.fmt(r.water) : "–"}</td>
              <td>${r.steps != null ? Util.fmt(r.steps) : "–"}</td>
              <td>${r.sleep != null ? formatSleep(r.sleep) : "–"}</td>
            </tr>`).join("")}
        </tbody>
      </table>
      <p class="muted small">Moyennes calculées sur les jours encodés. Touchez un jour pour son détail.</p>
    </section>
  `;
  view.querySelectorAll("tr[data-day]").forEach((tr) =>
    tr.addEventListener("click", () => {
      currentDay = tr.dataset.day;
      history.replaceState(null, "", "#bilan/jour");
      renderReport("jour");
    }));
}

// =====================================================================
// EXPORT CSV (pour le diététicien ou une IA)
// =====================================================================
function renderExport() {
  titleEl.textContent = "Exporter";
  const today = Util.todayKey();
  view.innerHTML = `
    <form class="card form" id="export-form">
      <div class="inline">
        <label>Du<input type="date" name="from" value="${Util.addDays(today, -6)}" max="${today}" required></label>
        <label>Au<input type="date" name="to" value="${today}" max="${today}" required></label>
      </div>
      <div class="chips">
        <button type="button" class="chip" data-days="7">7 jours</button>
        <button type="button" class="chip" data-days="14">14 jours</button>
        <button type="button" class="chip" data-days="30">30 jours</button>
        <button type="button" class="chip" data-days="90">3 mois</button>
      </div>
      <p class="muted small" id="export-info"></p>
      <button class="primary" type="submit" name="kind" value="journal">📄 Journal détaillé (CSV)</button>
      <button class="primary alt" type="submit" name="kind" value="jours">📅 Résumé par jour (CSV)</button>
    </form>
    <p class="muted small explain">
      <b>Journal détaillé</b> : une ligne par aliment ou boisson, plus les pas et le sommeil.<br>
      <b>Résumé par jour</b> : une ligne par jour avec les totaux et les objectifs.<br>
      Les fichiers s'ouvrent dans Excel, Numbers ou Google Sheets, et peuvent être envoyés tels quels à une IA.
    </p>
  `;
  const form = view.querySelector("#export-form");
  const info = view.querySelector("#export-info");
  const refresh = () => {
    const n = Store.entriesBetween(form.from.value, form.to.value).length;
    info.textContent = `${n} saisie${n > 1 ? "s" : ""} sur cette période.`;
  };
  form.from.addEventListener("change", refresh);
  form.to.addEventListener("change", refresh);
  view.querySelectorAll("[data-days]").forEach((c) => c.addEventListener("click", () => {
    form.to.value = today;
    form.from.value = Util.addDays(today, -(Number(c.dataset.days) - 1));
    refresh();
  }));
  refresh();

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const from = form.from.value, to = form.to.value;
    if (from > to) return toast("La date de début est après la date de fin");
    const kind = ev.submitter ? ev.submitter.value : "journal";
    const csv = kind === "jours" ? CSV.daily(from, to) : CSV.journal(from, to);
    shareFile(`suividiete_${kind}_${from}_${to}.csv`, csv, "text/csv");
  });
}

// Fabrication des fichiers CSV (séparateur ";" et virgule décimale : format Excel français)
const CSV = {
  cell(v) {
    if (v == null || v === "") return "";
    if (typeof v === "number") return String(Math.round(v * 10) / 10).replace(".", ",");
    const s = String(v);
    return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  },
  build(header, rows) {
    return "\uFEFF" + [header, ...rows].map((r) => r.map(CSV.cell).join(";")).join("\r\n");
  },
  daysBetween(from, to) {
    const out = [];
    for (let d = from; d <= to; d = Util.addDays(d, 1)) out.push(d);
    return out;
  },
  journal(from, to) {
    const rows = Store.entriesBetween(from, to).map((e) => [
      e.date, e.time, e.kind === "drink" ? "boisson" : "aliment",
      e.kind === "food" ? mealLabel(e.meal) : "", e.name, e.qty, e.unit,
      e.kcal, e.protein, e.carbs, e.fat, "", "",
    ]);
    for (const d of CSV.daysBetween(from, to)) {
      const st = Store.getSteps(d), sl = Store.getSleep(d);
      if (st != null) rows.push([d, "", "pas", "", "Pas du jour", "", "", "", "", "", "", st, ""]);
      if (sl != null) rows.push([d, "", "sommeil", "", "Sommeil (nuit précédente)", "", "", "", "", "", "", "", sl]);
    }
    rows.sort((a, b) => (a[0] + a[1]).localeCompare(b[0] + b[1]));
    return CSV.build(
      ["date", "heure", "type", "repas", "nom", "quantite", "unite", "kcal", "proteines_g", "glucides_g", "lipides_g", "pas", "sommeil_min"],
      rows);
  },
  daily(from, to) {
    const g = Store.getGoals();
    const rows = CSV.daysBetween(from, to).map((d) => {
      const t = Store.totalsFor(d);
      return [d, Util.parseKey(d).toLocaleDateString("fr-FR", { weekday: "long" }),
        t.kcal, g.kcal, t.protein, g.protein, t.carbs, t.fat, t.water, g.water,
        Store.getSteps(d), Store.getSleep(d), Store.entriesFor(d).length];
    });
    return CSV.build(
      ["date", "jour", "kcal", "objectif_kcal", "proteines_g", "objectif_proteines_g", "glucides_g", "lipides_g",
       "boissons_ml", "objectif_boissons_ml", "pas", "sommeil_min", "nb_saisies"],
      rows);
  },
};

// Sur iPhone : ouvre le menu Partager (Mail, AirDrop, Fichiers...).
// Sur Mac : télécharge le fichier.
async function shareFile(name, content, type) {
  const file = new File([content], name, { type });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: name });
      return;
    } catch (e) {
      if (e.name === "AbortError") return;   // l'utilisateur a fermé le menu
    }
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  toast("Fichier exporté ✓");
}

// ---------------------------------------------------------------------
// Démarrage
// ---------------------------------------------------------------------
Store.load();
router();

// Mode hors ligne (fonctionne seulement quand l'appli est servie en http/https)
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch((e) => console.warn("Service worker :", e));
}
