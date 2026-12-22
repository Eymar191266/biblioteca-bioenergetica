const searchInput = document.querySelector("#search-input");
const clearButton = document.querySelector("#clear-search");
const searchStatus = document.querySelector("#search-status");
const noResults = document.querySelector("#no-results");
const categoryCards = [...document.querySelectorAll(".category-card")];
const connectionStatus = document.querySelector("#connection-status");

function normalize(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
}

function filterCategories() {
  const query = normalize(searchInput.value);
  let visibleCount = 0;

  for (const card of categoryCards) {
    const searchableText = normalize([
      card.dataset.title,
      card.dataset.author,
      card.dataset.category,
      card.dataset.search,
      card.textContent,
    ].join(" "));
    const matches = !query || searchableText.includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  }

  clearButton.hidden = searchInput.value.length === 0;
  noResults.hidden = visibleCount > 0;
  searchStatus.textContent = query
    ? `${visibleCount} ${visibleCount === 1 ? "colección encontrada" : "colecciones encontradas"}`
    : `${visibleCount} colecciones disponibles`;
}

searchInput.addEventListener("input", filterCategories);
clearButton.addEventListener("click", () => {
  searchInput.value = "";
  filterCategories();
  searchInput.focus();
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    searchInput.value = button.dataset.filter;
    filterCategories();
    searchInput.focus();
  });
});

function updateConnectionStatus() {
  connectionStatus.hidden = navigator.onLine;
  if (!navigator.onLine) {
    connectionStatus.textContent = "Sin conexión. El contenido almacenado previamente sigue disponible; los recursos externos pueden no cargar.";
  }
}

window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);
updateConnectionStatus();
document.querySelector("#current-year").textContent = String(new Date().getFullYear());

if ("serviceWorker" in navigator && window.location.protocol === "https:") {
  navigator.serviceWorker.register("./sw.js").catch((error) => {
    console.error("No se pudo registrar el service worker de la Biblioteca Bioenergética.", error);
  });
}
