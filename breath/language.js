(() => {
  const regions = { "fr-ca": "fr-CA", "es-mx": "es-MX" };
  const supported = { en: "en", ar: "en", de: "de", es: "es", fr: "fr", pt: "pt-BR", ru: "ru", uk: "uk" };
  const lang = new URLSearchParams(location.search).get("lang");
  const preferences = lang ? [lang] : (navigator.languages || [navigator.language]);
  for (const preference of preferences) {
    const tag = preference.toLowerCase().replaceAll("_", "-");
    const base = tag.split("-")[0];
    const choice = Object.hasOwn(regions, tag) ? regions[tag] : Object.hasOwn(supported, base) ? supported[base] : null;
    if (!choice) continue;
    if (choice !== "en") {
      const file = location.pathname.endsWith("/privacy.html") ? "privacy.html" : "";
      location.replace("./" + choice + "/" + file + location.hash);
    }
    return;
  }
})();
