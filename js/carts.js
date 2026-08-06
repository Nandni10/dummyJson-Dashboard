document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('active');
});

let cartsData = [];

const container = document.getElementById('container');
const loading = document.getElementById('loading');
const searchInput = document.getElementById('search-input');
const sortPrice = document.getElementById('sort-price');

async function fetchCarts() {
  try {
    const res = await fetch('https://dummyjson.com/carts');
    if (!res.ok) throw new Error();
    const data = await res.json();
    cartsData = data.carts;
    loading.style.display = 'none';
    renderCarts(cartsData);
  } catch (err) {
    loading.className = 'error';
    loading.textContent = 'Could not retrieve shopping carts.';
  }
}

function renderCarts(carts) {
  container.innerHTML = '';

  if (carts.length === 0) {
    container.innerHTML = '<p class="no-data">No shopping carts found.</p>';
    return;
  }

  carts.forEach((cart) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>Cart #${cart.id}</h3>
      <p><strong>User ID:</strong> ${cart.userId}</p>
      <p><strong>Total Items:</strong> ${cart.totalProducts}</p>
      <p><strong>Total Quantity:</strong> ${cart.totalQuantity}</p>
      <p><strong>Total Price:</strong> $${cart.total}</p>
      <span class="badge">Discounted Total: $${cart.discountedTotal}</span>
    `;
    container.appendChild(card);
  });
}

function applyFilters() {
  let list = [...cartsData];

  // Search User ID
  const userIdQuery = searchInput.value.trim();
  if (userIdQuery) {
    list = list.filter((c) => String(c.userId).includes(userIdQuery));
  }

  // Sort Total Price
  const order = sortPrice.value;
  if (order === 'low-high') {
    list.sort((a, b) => a.total - b.total);
  } else if (order === 'high-low') {
    list.sort((a, b) => b.total - a.total);
  }

  renderCarts(list);
}

searchInput.addEventListener('input', applyFilters);
sortPrice.addEventListener('change', applyFilters);

fetchCarts();