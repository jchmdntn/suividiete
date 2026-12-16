// =====================================================================
// store.js : toutes les données de l'appli, enregistrées sur l'appareil
// (localStorage du navigateur). Rien n'est envoyé sur Internet.
// =====================================================================

const STORAGE_KEY = "suividiete.v1";

// Les 5 moments de repas (utilisés par la page Aliments à l'étape 3)
const MEALS = [
  { id: "petit-dej",       label: "Petit-déjeuner" },
  { id: "collation",       label: "Collation" },
  { id: "midi",            label: "Midi" },
  { id: "soir",            label: "Soir" },
  { id: "collation-soir",  label: "Collation du soir" },
];

// Données de départ, la toute première fois que l'appli s'ouvre
function defaultData() {
  return {
    version: 1,
    // Objectifs quotidiens, modifiables dans Réglages
    goals: { kcal: 2000, protein: 120, water: 2000 },
    // Chaque chose mangée ou bue = une entrée :
    // { id, date, time, kind: "food" | "drink", meal, name,
    //   qty, unit: "g" | "ml" | "portion", kcal, protein, carbs, fat }
    entries: [],
    // Pas par jour : { "2026-12-16": 8000 }
    steps: {},
    // Sommeil par jour, en minutes : { "2026-12-16": 450 }
    sleep: {},
    // Aliments, repas types et boissons créés à la main (étape 3)
    customFoods: [],
    customDrinks: [],
    // Favoris (étoile) par repas : { "midi": ["id1", "id2"] } et pour les boissons
    favFoods: {},
    favDrinks: [],
  };
}

const Store = {
  data: null,

  // Lecture des données au démarrage
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      this.data = raw ? JSON.parse(raw) : defaultData();
    } catch (e) {
      console.error("Données illisibles, on repart de zéro", e);
      this.data = defaultData();
    }
    // Si une nouvelle version ajoute des champs, on complète sans rien perdre
    this.data = Object.assign(defaultData(), this.data);
    this.data.goals = Object.assign(defaultData().goals, this.data.goals);
    return this.data;
  },

  // Écriture après chaque modification
  save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
  },

  // ---------- Objectifs ----------
  getGoals() {
    return this.data.goals;
  },
  setGoals(goals) {
    this.data.goals = { ...this.data.goals, ...goals };
    this.save();
  },

  // ---------- Entrées (aliments et boissons) ----------
  addEntry(entry) {
    const e = { id: Util.uid(), date: Util.todayKey(), time: Util.nowTime(), ...entry };
    this.data.entries.push(e);
    this.save();
    return e;
  },
  deleteEntry(id) {
    this.data.entries = this.data.entries.filter((e) => e.id !== id);
    this.save();
  },
  entriesFor(dateKey) {
    return this.data.entries
      .filter((e) => e.date === dateKey)
      .sort((a, b) => a.time.localeCompare(b.time));
  },
  entriesBetween(fromKey, toKey) {
    return this.data.entries
      .filter((e) => e.date >= fromKey && e.date <= toKey)
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  },

  // Totaux d'une journée : kcal, protéines, glucides, lipides, ml bus
  totalsFor(dateKey) {
    const t = { kcal: 0, protein: 0, carbs: 0, fat: 0, water: 0 };
    for (const e of this.entriesFor(dateKey)) {
      t.kcal += e.kcal || 0;
      t.protein += e.protein || 0;
      t.carbs += e.carbs || 0;
      t.fat += e.fat || 0;
      if (e.kind === "drink") t.water += e.qty || 0;
    }
    return t;
  },

  // ---------- Catalogue : base intégrée + vos créations ----------
  allFoods() {
    return [...this.data.customFoods, ...BUILTIN_FOODS];
  },
  allDrinks() {
    return [...this.data.customDrinks, ...BUILTIN_DRINKS];
  },
  food(id) {
    return this.allFoods().find((f) => f.id === id);
  },
  drink(id) {
    return this.allDrinks().find((d) => d.id === id);
  },
  addCustomFood(food) {
    const f = { id: "perso-" + Util.uid(), custom: true, ...food };
    this.data.customFoods.unshift(f);
    this.save();
    return f;
  },
  addCustomDrink(drink) {
    const d = { id: "perso-" + Util.uid(), custom: true, ...drink };
    this.data.customDrinks.unshift(d);
    this.save();
    return d;
  },

  // ---------- Favoris ----------
  isFavFood(meal, id) {
    return (this.data.favFoods[meal] || []).includes(id);
  },
  toggleFavFood(meal, id) {
    const list = this.data.favFoods[meal] || [];
    this.data.favFoods[meal] = list.includes(id) ? list.filter((x) => x !== id) : [id, ...list];
    this.save();
  },
  isFavDrink(id) {
    return this.data.favDrinks.includes(id);
  },
  toggleFavDrink(id) {
    const l = this.data.favDrinks;
    this.data.favDrinks = l.includes(id) ? l.filter((x) => x !== id) : [id, ...l];
    this.save();
  },

  // ---------- Les 4 propositions : favoris, puis les plus utilisés, puis suggestions ----------
  topFoods(meal, n = 4) {
    const count = {};
    for (const e of this.data.entries) {
      if (e.kind === "food" && e.meal === meal && e.refId) count[e.refId] = (count[e.refId] || 0) + 1;
    }
    const used = Object.keys(count).sort((a, b) => count[b] - count[a]);
    const ids = [...(this.data.favFoods[meal] || []), ...used, ...(DEFAULT_FAVS[meal] || [])];
    return [...new Set(ids)].map((id) => this.food(id)).filter(Boolean).slice(0, n);
  },
  topDrinks(n = 4) {
    const count = {};
    for (const e of this.data.entries) {
      if (e.kind === "drink" && e.refId) count[e.refId] = (count[e.refId] || 0) + 1;
    }
    const used = Object.keys(count).sort((a, b) => count[b] - count[a]);
    const ids = [...this.data.favDrinks, ...used, "eau", "cafe-noir", "the-tisane", "eau-petillante"];
    return [...new Set(ids)].map((id) => this.drink(id)).filter(Boolean).slice(0, n);
  },
  // Les 4 contenances les plus utilisées pour une boisson (complétées par celles proposées)
  topSizes(drinkId, n = 4) {
    const count = {};
    for (const e of this.data.entries) {
      if (e.kind === "drink" && e.refId === drinkId) count[e.qty] = (count[e.qty] || 0) + 1;
    }
    const used = Object.keys(count).map(Number).sort((a, b) => count[b] - count[a]);
    const d = this.drink(drinkId);
    const defaults = (d && d.sizes) || [250, 330, 500, 150];
    return [...new Set([...used, ...defaults])].slice(0, n);
  },

  // ---------- Pas et sommeil ----------
  setSteps(dateKey, n) {
    this.data.steps[dateKey] = n;
    this.save();
  },
  getSteps(dateKey) {
    return this.data.steps[dateKey];
  },
  setSleep(dateKey, minutes) {
    this.data.sleep[dateKey] = minutes;
    this.save();
  },
  getSleep(dateKey) {
    return this.data.sleep[dateKey];
  },
};
