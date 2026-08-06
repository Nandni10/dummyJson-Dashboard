document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('active');
});

let quotesData = [];

const container = document.getElementById('container');
const loading = document.getElementById('loading');
const searchInput = document.getElementById('search-input');
const sortAuthor = document.getElementById('sort-author');

async function fetchQuotes() {
  try {
    const res = await fetch('https://dummyjson.com/quotes');
    if (!res.ok) throw new Error();
    const data = await res.json();
    quotesData = data.quotes;
    loading.style.display = 'none';
    renderQuotes(quotesData);
  } catch (err) {
    loading.className = 'error';
    loading.textContent = 'Unable to fetch quote entries.';
  }
}

function renderQuotes(quotes) {
  container.innerHTML = '';

  if (quotes.length === 0) {
    container.innerHTML = '<p class="no-data">No quotes found.</p>';
    return;
  }

  quotes.forEach((q) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <p style="font-style: italic; font-size: 1.05rem; margin-bottom: 0.8rem;">"${q.quote}"</p>
      <span class="badge" style="align-self: flex-end;">— ${q.author}</span>
    `;
    container.appendChild(card);
  });
}

function applyFilters() {
  let list = [...quotesData];

  // Search by Author Name
  const search = searchInput.value.toLowerCase().trim();
  if (search) {
    list = list.filter((q) => q.author.toLowerCase().includes(search));
  }

  // Sort Author A-Z / Z-A
  const mode = sortAuthor.value;
  if (mode === 'asc') {
    list.sort((a, b) => a.author.localeCompare(b.author));
  } else if (mode === 'desc') {
    list.sort((a, b) => b.author.localeCompare(a.author));
  }

  renderQuotes(list);
}

searchInput.addEventListener('input', applyFilters);
sortAuthor.addEventListener('change', applyFilters);

fetchQuotes();