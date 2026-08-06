// Base Menu Logic
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('active');
});

// App State
let usersData = [];

// DOM References
const container = document.getElementById('container');
const loading = document.getElementById('loading');
const searchInput = document.getElementById('search-input');
const filterGender = document.getElementById('filter-gender');
const sortName = document.getElementById('sort-name');

// Fetch Users API Data
async function fetchUsers() {
  try {
    const response = await fetch('https://dummyjson.com/users');
    if (!response.ok) throw new Error('API Request Failed');
    
    const data = await response.json();
    usersData = data.users;
    loading.style.display = 'none';
    renderUsers(usersData);
  } catch (error) {
    loading.className = 'error';
    loading.textContent = 'Failed to load user records. Please try again.';
  }
}

// Render User Elements
function renderUsers(users) {
  container.innerHTML = '';
  
  if (users.length === 0) {
    container.innerHTML = '<p class="no-data">No users found matching your criteria.</p>';
    return;
  }

  users.forEach((user) => {
    const fullName = `${user.firstName} ${user.lastName}`;
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${user.image}" alt="${fullName}">
      <h3>${fullName}</h3>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Phone:</strong> ${user.phone}</p>
      <p><strong>Company:</strong> ${user.company.name}</p>
      <span class="badge">Gender: ${user.gender}</span>
    `;
    container.appendChild(card);
  });
}

// Filter and Sorting Logic
function applyFilters() {
  let result = [...usersData];

  // Search by Name
  const searchTerm = searchInput.value.toLowerCase().trim();
  if (searchTerm) {
    result = result.filter((u) =>
      `${u.firstName} ${u.lastName}`.toLowerCase().includes(searchTerm)
    );
  }

  // Filter Gender
  const genderValue = filterGender.value;
  if (genderValue !== 'all') {
    result = result.filter((u) => u.gender.toLowerCase() === genderValue);
  }

  // Sort Name A-Z / Z-A
  const sortValue = sortName.value;
  if (sortValue === 'asc') {
    result.sort((a, b) => a.firstName.localeCompare(b.firstName));
  } else if (sortValue === 'desc') {
    result.sort((a, b) => b.firstName.localeCompare(a.firstName));
  }

  renderUsers(result);
}

// Event Listeners
searchInput.addEventListener('input', applyFilters);
filterGender.addEventListener('change', applyFilters);
sortName.addEventListener('change', applyFilters);

// Initialize Page
fetchUsers();