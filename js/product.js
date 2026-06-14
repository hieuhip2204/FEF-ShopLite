import { fetchProduct } from './api.js';
import { addToCart, updateBadge } from './cart.js';
import { showToast, setActiveNav, initHamburger, starsHTML } from './ui.js';

const section = document.getElementById('detail-section');

function renderSkeleton() {
  section.innerHTML = `
    <div class="breadcrumb"><div class="skeleton" style="width:200px;height:14px;border-radius:4px"></div></div>
    <div class="detail-grid">
      <div class="detail-img-wrap"><div class="skeleton" style="width:280px;height:280px;border-radius:8px"></div></div>
      <div class="detail-info">
        <div class="skeleton" style="width:120px;height:14px;margin-bottom:1rem"></div>
        <div class="skeleton" style="width:90%;height:28px;margin-bottom:.5rem"></div>
        <div class="skeleton" style="width:60%;height:28px;margin-bottom:1rem"></div>
        <div class="skeleton" style="width:100%;height:14px;margin-bottom:.4rem"></div>
        <div class="skeleton" style="width:100%;height:14px;margin-bottom:.4rem"></div>
        <div class="skeleton" style="width:70%;height:14px"></div>
      </div>
    </div>`;
}

function renderProduct(p) {
  document.title = `${p.title.slice(0, 50)} — ShopLite`;
  section.innerHTML = `
    <nav class="breadcrumb">
      <a href="index.html">Trang chủ</a>
      <i class="bi bi-chevron-right"></i>
      <a href="index.html">${p.category}</a>
      <i class="bi bi-chevron-right"></i>
      <span>${p.title.slice(0, 40)}…</span>
    </nav>
    <div class="detail-grid">
      <div class="detail-img-wrap">
        <img src="${p.image}" alt="${p.title}" />
      </div>
      <div class="detail-info">
        <span class="detail-category">${p.category}</span>
        <h1 class="detail-title">${p.title}</h1>
        <div class="detail-rating">
          <span class="stars">${starsHTML(p.rating?.rate || 0)}</span>
          <span>${p.rating?.rate || 0} / 5 &nbsp;·&nbsp; ${p.rating?.count || 0} đánh giá</span>
        </div>
        <p class="detail-price">$${p.price.toFixed(2)}</p>
        <hr class="detail-divider" />
        <p class="detail-desc">${p.description}</p>
        <hr class="detail-divider" />
        <div class="qty-row">
          <div class="qty-control">
            <button id="qty-minus" aria-label="Giảm">−</button>
            <span id="qty-value">1</span>
            <button id="qty-plus" aria-label="Tăng">+</button>
          </div>
          <button class="btn-lg-primary" id="btn-add">
            <i class="bi bi-bag-plus"></i> Thêm vào giỏ
          </button>
        </div>
      </div>
    </div>`;

  // Qty logic
  let qty = 1;
  const qtyEl = document.getElementById('qty-value');
  document.getElementById('qty-minus').addEventListener('click', () => {
    if (qty > 1) { qty--; qtyEl.textContent = qty; }
  });
  document.getElementById('qty-plus').addEventListener('click', () => {
    qty++; qtyEl.textContent = qty;
  });
  document.getElementById('btn-add').addEventListener('click', () => {
    addToCart(p, qty);
    showToast(`Đã thêm ${qty} sản phẩm vào giỏ hàng`);
  });
}

async function init() {
  setActiveNav();
  initHamburger();
  updateBadge();

  const params = new URLSearchParams(location.search);
  const id = params.get('id');

  if (!id) {
    section.innerHTML = `<div class="state-box">
      <i class="bi bi-question-circle"></i>
      <h3>Không tìm thấy sản phẩm</h3>
      <p>ID sản phẩm không hợp lệ.</p>
      <a href="index.html" class="btn-primary">Về trang chủ</a>
    </div>`;
    return;
  }

  renderSkeleton();

  try {
    const product = await fetchProduct(id);
    renderProduct(product);
  } catch {
    section.innerHTML = `<div class="state-box">
      <i class="bi bi-wifi-off"></i>
      <h3>Không thể tải sản phẩm</h3>
      <p>Vui lòng thử lại sau.</p>
      <button class="btn-primary" onclick="location.reload()">Thử lại</button>
    </div>`;
  }
}

init();
