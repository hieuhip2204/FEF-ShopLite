import { fetchProducts, fetchCategories } from './api.js';
import { addToCart, updateBadge } from './cart.js';
import { showToast, setActiveNav, initHamburger, starsHTML, renderSkeletons } from './ui.js';

const grid = document.getElementById('product-grid');
const countEl = document.getElementById('results-count');
const pagination = document.getElementById('pagination');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const sortSelect = document.getElementById('sort-select');
const controlsBar = document.getElementById('controls-bar');

const PAGE_SIZE = 8;
let allProducts = [];
let currentPage = 1;

// --- Debounce ---
function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

// --- Filter + Sort ---
function getFiltered() {
  const q = searchInput.value.trim().toLowerCase();
  const cat = categoryFilter.value;
  const sort = sortSelect.value;

  let list = allProducts.filter(p => {
    const matchQ = !q || p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    const matchCat = !cat || p.category === cat;
    return matchQ && matchCat;
  });

  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  else if (sort === 'name-asc') list.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === 'name-desc') list.sort((a, b) => b.title.localeCompare(a.title));
  else if (sort === 'rating') list.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));

  return list;
}

// --- Render cards ---
function renderCards(list) {
  if (!list.length) {
    grid.innerHTML = `<div class="state-box" style="grid-column:1/-1">
      <i class="bi bi-search"></i>
      <h3>Không tìm thấy sản phẩm</h3>
      <p>Hãy thử từ khóa khác hoặc xóa bộ lọc.</p>
    </div>`;
    return;
  }
  // Pagination slice
  const start = (currentPage - 1) * PAGE_SIZE;
  const page = list.slice(start, start + PAGE_SIZE);

  grid.innerHTML = page.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="card-img-wrap">
        <img src="${p.image}" alt="${p.title}" loading="lazy" />
      </div>
      <div class="card-body">
        <span class="card-category">${p.category}</span>
        <h3 class="card-name">${p.title}</h3>
        <div class="card-rating">
          <span class="stars">${starsHTML(p.rating?.rate || 0)}</span>
          <span>${p.rating?.rate || 0} (${p.rating?.count || 0})</span>
        </div>
      </div>
      <div class="card-footer">
        <span class="card-price">$${p.price.toFixed(2)}</span>
        <div class="card-actions">
          <a href="product.html?id=${p.id}" class="btn-icon" title="Xem chi tiết"><i class="bi bi-eye"></i></a>
          <button class="btn-add-cart" data-id="${p.id}">+ Thêm</button>
        </div>
      </div>
    </article>`).join('');

  countEl.textContent = `${list.length} sản phẩm`;
  renderPagination(list.length);
}

// --- Pagination ---
function renderPagination(total) {
  const pages = Math.ceil(total / PAGE_SIZE);
  if (pages <= 1) { pagination.innerHTML = ''; return; }
  const buttons = [];
  for (let i = 1; i <= pages; i++) {
    buttons.push(`<button class="page-btn${i === currentPage ? ' active' : ''}" data-page="${i}">${i}</button>`);
  }
  pagination.innerHTML = buttons.join('');
}

// --- Event delegation for product grid ---
grid.addEventListener('click', e => {
  const addBtn = e.target.closest('.btn-add-cart');
  if (addBtn) {
    const id = +addBtn.dataset.id;
    const product = allProducts.find(p => p.id === id);
    if (product) {
      addToCart(product);
      showToast(`Đã thêm "${product.title.slice(0, 30)}…" vào giỏ hàng`);
    }
  }
});

// --- Event delegation for pagination ---
pagination.addEventListener('click', e => {
  const btn = e.target.closest('.page-btn');
  if (btn) {
    currentPage = +btn.dataset.page;
    const filtered = getFiltered();
    renderCards(filtered);
    window.scrollTo({ top: document.getElementById('products').offsetTop - 80, behavior: 'smooth' });
  }
});

// --- Controls change ---
const onFilterChange = debounce(() => {
  currentPage = 1;
  renderCards(getFiltered());
}, 300);

searchInput.addEventListener('input', onFilterChange);
categoryFilter.addEventListener('change', onFilterChange);
sortSelect.addEventListener('change', onFilterChange);

// --- Load categories ---
async function loadCategories() {
  try {
    const cats = await fetchCategories();
    cats.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat; opt.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
      categoryFilter.appendChild(opt);
    });
  } catch {}
}

// --- Init ---
async function init() {
  setActiveNav();
  initHamburger();
  updateBadge();
  renderSkeletons(grid, 8);

  try {
    [allProducts] = await Promise.all([fetchProducts(), loadCategories()]);
    controlsBar.style.display = 'flex';
    renderCards(getFiltered());
  } catch (err) {
    grid.innerHTML = `<div class="state-box" style="grid-column:1/-1">
      <i class="bi bi-wifi-off"></i>
      <h3>Không thể tải sản phẩm</h3>
      <p>Vui lòng kiểm tra kết nối mạng và thử lại.</p>
      <button class="btn-primary" onclick="location.reload()">Thử lại</button>
    </div>`;
  }
}

init();
