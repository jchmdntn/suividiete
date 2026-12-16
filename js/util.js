// =====================================================================
// util.js : petites fonctions utiles partout dans l'appli
// =====================================================================

const Util = {
  // Date du jour au format "AAAA-MM-JJ" (heure locale, pas UTC)
  todayKey() {
    return Util.dateKey(new Date());
  },

  // Convertit un objet Date en "AAAA-MM-JJ"
  dateKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const j = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${j}`;
  },

  // Convertit "AAAA-MM-JJ" en objet Date (à midi, pour éviter les soucis d'heure d'été)
  parseKey(key) {
    const [y, m, d] = key.split("-").map(Number);
    return new Date(y, m - 1, d, 12);
  },

  // Ajoute (ou retire) des jours à une date "AAAA-MM-JJ"
  addDays(key, n) {
    const d = Util.parseKey(key);
    d.setDate(d.getDate() + n);
    return Util.dateKey(d);
  },

  // Heure actuelle "HH:MM"
  nowTime() {
    const d = new Date();
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  },

  // Affichage lisible d'une date : "mercredi 16 décembre"
  formatDate(key) {
    return Util.parseKey(key).toLocaleDateString("fr-FR", {
      weekday: "long", day: "numeric", month: "long",
    });
  },

  // Nombre arrondi avec espace pour les milliers : 2 150
  fmt(n, decimals = 0) {
    return Number(n || 0).toLocaleString("fr-FR", {
      maximumFractionDigits: decimals,
      minimumFractionDigits: 0,
    });
  },

  // Identifiant unique pour chaque entrée
  uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  },

  // Protège le texte saisi par l'utilisateur avant de l'insérer dans la page
  esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[c]);
  },
};
