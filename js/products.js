// Base Mobile Menu Setup
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('active');
});

let productsData = [];

const container = document.getElementById('container');
const loading = document.getElementById('loading');
const searchInput = document.getElementById('search-input');
const filterCategory = document.getElementById('filter-category');
const sortPrice = document.getElementById('sort-price');

async function fetchProducts() {
  try {
    const res = await fetch('https://dummyjson.com/products');
    if (!res.ok) throw new Error('API Fail');
    const data = await res.json();
    productsData = data.products;
    loading.style.display = 'none';
    renderProducts(productsData);
  } catch (err) {
    loading.className = 'error';
    loading.textContent = 'Error loading products. Check internet connection.';
  }
}

function renderProducts(products) {
  container.innerHTML = '';
  
  if (products.length === 0) {
    container.innerHTML = '<p class="no-data">No products matched your search.</p>';
    return;
  }

  products.forEach((product) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${product.thumbnail}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p><strong>Brand:</strong> ${product.brand || 'Generic'}</p>
      <p><strong>Rating:</strong> ⭐ ${product.rating}</p>
      <p><strong>Price:</strong> $${product.price}</p>
      <span class="badge">${product.category}</span>
    `;
    container.appendChild(card);
  });
}

function applyFilters() {
  let filtered = [...productsData];

  // Search
  const query = searchInput.value.toLowerCase().trim();
  if (query) {
    filtered = filtered.filter((p) => p.title.toLowerCase().includes(query));
  }

  // Filter Category
  const cat = filterCategory.value;
  if (cat !== 'all') {
    filtered = filtered.filter((p) => p.category.toLowerCase() === cat);
  }

  // Sort Price
  const sort = sortPrice.value;
  if (sort === 'low-high') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === 'high-low') {
    filtered.sort((a, b) => b.price - a.price);
  }

  renderProducts(filtered);
}

searchInput.addEventListener('input', applyFilters);
filterCategory.addEventListener('change', applyFilters);
sortPrice.addEventListener('change', applyFilters);

fetchProducts();