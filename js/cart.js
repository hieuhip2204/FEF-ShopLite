// ===== CART MODULE =====
const CART_KEY = 'shoplite_cart';

export function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}

export function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateBadge();
}

export function addToCart(product, qty = 1) {
  const cart = getCart();
  const idx = cart.findIndex(i => i.id === product.id);
  if (idx >= 0) cart[idx].qty += qty;
  else cart.push({ id: product.id, title: product.title, price: product.price, image: product.image, category: product.category, qty });
  saveCart(cart);
}

export function removeFromCart(id) {
  saveCart(getCart().filter(i => i.id !== id));
}

export function updateQty(id, qty) {
  const cart = getCart();
  const idx = cart.findIndex(i => i.id === id);
  if (idx < 0) return;
  if (qty <= 0) cart.splice(idx, 1);
  else cart[idx].qty = qty;
  saveCart(cart);
}

export function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateBadge();
}

export function getCartCount() {
  return getCart().reduce((s, i) => s + i.qty, 0);
}

export function getCartTotal() {
  return getCart().reduce((s, i) => s + i.price * i.qty, 0);
}

export function updateBadge() {
  const count = getCartCount();
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = count;
    el.classList.toggle('show', count > 0);
  });
}
