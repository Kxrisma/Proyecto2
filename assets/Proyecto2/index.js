const products = [
  { id: 1, name: "Air Max 270 (Blanca)", color: "blanco", price: 160, img: "img/airmax270_white.jpg" },
  { id: 2, name: "Air Max 270 (Roja/Negra)", color: "rojo", price: 165, img: "img/airmax270_red.jpg" },
  { id: 3, name: "Air Max 270 White Sox", color: "negro", price: 170, img: "img/airmax270_white_sox.jpg" },
  { id: 4, name: "Air Max 270 Kids (Negro)", color: "negro", price: 120, img: "img/airmax270_kids_black.jpg" }
];

function renderProducts(list) {
  const container = document.getElementById("productsContainer");
  container.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.price} €</p>
      <p>${p.color}</p>
    `;
    container.appendChild(card);
  });
}

function getRandomProducts(num) {
  return [...products].sort(() => 0.5 - Math.random()).slice(0, num);
}

function showSuggestionMessage() {
  const container = document.getElementById("productsContainer");
  const message = document.createElement("div");
  message.innerHTML = `<p>No hay resultados. Te sugerimos estos productos:</p>`;
  container.prepend(message);
}

function applyFilters(e) {
  e.preventDefault();
  const color = document.getElementById("filterColor").value.toLowerCase();
  const price = Number(document.getElementById("filterPrice").value);

  let filtered = products.filter(p =>
    (color ? p.color.toLowerCase() === color : true) &&
    (price ? p.price <= price : true)
  );

  if (!filtered.length) {
    filtered = getRandomProducts(3);
    renderProducts(filtered);
    showSuggestionMessage();
  } else {
    renderProducts(filtered);
  }

  document.getElementById("filterModal").classList.add("hidden");
}

function clearFilters() {
  document.getElementById("filterForm").reset();
  renderProducts(products);
}

document.getElementById("openModalBtn").addEventListener("click", () => {
  document.getElementById("filterModal").classList.remove("hidden");
});
document.getElementById("closeModalBtn").addEventListener("click", () => {
  document.getElementById("filterModal").classList.add("hidden");
});

document.getElementById("filterForm").addEventListener("submit", applyFilters);
document.getElementById("clearFiltersBtn").addEventListener("click", clearFilters);

renderProducts(products);
