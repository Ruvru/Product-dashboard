const tbody = document.getElementById('productTableBody');
const searchInput = document.getElementById('search');
const statusFilter = document.getElementById('statusFilter');
const categoryFilter = document.getElementById('categoryFilter');
const stateDiv = document.getElementById('state');

const totalCountEl = document.getElementById('totalCount');
const inStockCountEl = document.getElementById('inStockCount');
const outOfStockCountEl = document.getElementById('outOfStockCount');

let products = [];

async function loadProducts() {
  stateDiv.textContent = 'Loading products...';

  try {
    const res = await fetch('data.json');
    if (!res.ok) throw new Error('Failed to load data');
    products = await res.json();
    stateDiv.textContent = '';
    updateSummary(products);
    render();
  } catch (e) {
    console.error(e);
    stateDiv.textContent = 'Error loading products. Please try again later.';
  }
}

function updateSummary(list) {
  const total = list.length;
  const inStock = list.filter(p => p.status === 'In Stock').length;
  const outOfStock = list.filter(p => p.status === 'Out of Stock').length;

  totalCountEl.textContent = total;
  inStockCountEl.textContent = inStock;
  outOfStockCountEl.textContent = outOfStock;
}

function getFilteredProducts() {
  const search = searchInput.value.toLowerCase();
  const status = statusFilter.value;
  const category = categoryFilter.value;

  return products.filter(p => {
    const matchesSearch =
      p.name.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search);
    const matchesStatus = status ? p.status === status : true;
    const matchesCategory = category ? p.category === category : true;
    return matchesSearch && matchesStatus && matchesCategory;
  });
}

function render() {
  const filtered = getFilteredProducts();
  tbody.innerHTML = '';

  if (filtered.length === 0) {
    stateDiv.textContent = 'No products found.';
  } else {
    stateDiv.textContent = '';
  }

  filtered.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${p.name}</td>
      <td>${p.category}</td>
      <td>$${p.price.toFixed(2)}</td>
      <td>
        <span class="badge ${p.status === 'In Stock' ? 'in-stock' : 'out-of-stock'}">
          ${p.status}
        </span>
      </td>
    `;
    tbody.appendChild(tr);
  });

  updateSummary(filtered);
}

searchInput.addEventListener('input', render);
statusFilter.addEventListener('change', render);
categoryFilter.addEventListener('change', render);

loadProducts();
