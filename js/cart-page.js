import { getCart, removeFromCart, updateQty, clearCart, getCartTotal, getCartCount, updateBadge } from './cart.js';
import { showToast, setActiveNav, initHamburger } from './ui.js';

const content = document.getElementById('cart-content');
const titleEl = document.getElementById('cart-title');
const clearBtn = document.getElementById('btn-clear-all');

const SHIPPING = 4.99;

function renderCart() {
  const cart = getCart();
  updateBadge();

  if (!cart.length) {
    titleEl.textContent = 'Giỏ hàng';
    clearBtn.style.display = 'none';
    content.innerHTML = `
      <div class="state-box">
        <i class="bi bi-bag-x" style="font-size:3rem;color:var(--clr-muted)"></i>
        <h3>Giỏ hàng trống</h3>
        <p>Bạn chưa thêm sản phẩm nào vào giỏ hàng.</p>
        <a href="index.html" class="btn-primary" style="margin-top:.5rem">Mua sắm ngay</a>
      </div>`;
    return;
  }

  const total = getCartTotal();
  const count = getCartCount();
  titleEl.textContent = `Giỏ hàng (${count})`;
  clearBtn.style.display = '';

  const itemsHTML = cart.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <img class="cart-item-img" src="${item.image}" alt="${item.title}" />
      <div class="cart-item-info">
        <div class="cart-item-cat">${item.category}</div>
        <div class="cart-item-name">${item.title}</div>
        <div style="font-size:.85rem;color:var(--clr-muted);margin-top:.25rem">$${item.price.toFixed(2)} / cái</div>
      </div>
      <div class="cart-item-controls">
        <div class="qty-control">
          <button data-action="dec" data-id="${item.id}" aria-label="Giảm">−</button>
          <span>${item.qty}</span>
          <button data-action="inc" data-id="${item.id}" aria-label="Tăng">+</button>
        </div>
        <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
        <button class="btn-remove" data-action="remove" data-id="${item.id}" title="Xóa">
          <i class="bi bi-trash3"></i>
        </button>
      </div>
    </div>`).join('');

  content.innerHTML = `
    <div class="cart-layout">
      <div>
        <div class="cart-items">${itemsHTML}</div>
      </div>
      <aside class="cart-summary">
        <h2>Tóm tắt đơn hàng</h2>
        <div class="summary-row"><span>Tạm tính (${count} sản phẩm)</span><span>$${total.toFixed(2)}</span></div>
        <div class="summary-row"><span>Phí vận chuyển</span><span>$${SHIPPING.toFixed(2)}</span></div>
        <div class="summary-row total"><span>Tổng cộng</span><span>$${(total + SHIPPING).toFixed(2)}</span></div>
        <button class="btn-checkout" id="btn-checkout">
          <i class="bi bi-credit-card"></i> Thanh toán ngay
        </button>
        <a href="index.html" style="display:block;text-align:center;font-size:.85rem;color:var(--clr-muted);margin-top:.75rem">← Tiếp tục mua sắm</a>
      </aside>
    </div>`;

  document.getElementById('btn-checkout').addEventListener('click', () => {
    showToast('Tính năng thanh toán đang được phát triển 🚀', 'success');
  });
}

// --- Event delegation for cart items ---
content.addEventListener('click', e => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const id = +btn.dataset.id;
  const action = btn.dataset.action;
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;

  if (action === 'inc') { updateQty(id, item.qty + 1); renderCart(); }
  else if (action === 'dec') { updateQty(id, item.qty - 1); renderCart(); }
  else if (action === 'remove') {
    removeFromCart(id);
    showToast('Đã xóa sản phẩm khỏi giỏ hàng', 'error');
    renderCart();
  }
});

clearBtn.addEventListener('click', () => {
  if (confirm('Bạn có chắc muốn xóa toàn bộ giỏ hàng?')) {
    clearCart();
    showToast('Đã xóa toàn bộ giỏ hàng', 'error');
    renderCart();
  }
});

function init() {
  setActiveNav();
  initHamburger();
  updateBadge();
  renderCart();
}

init();
