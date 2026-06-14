import { updateBadge } from './cart.js';
import { showToast, setActiveNav, initHamburger } from './ui.js';

// --- Helpers ---
function getEl(id) { return document.getElementById(id); }
function setError(fieldId, msg) {
  const input = getEl(fieldId);
  const err = getEl(`err-${fieldId}`);
  if (input) { input.classList.toggle('error', !!msg); input.classList.toggle('valid', !msg && input.value !== ''); }
  if (err) err.textContent = msg;
  return !!msg;
}
function clearError(fieldId) { setError(fieldId, ''); }

const RULES = {
  fullname(v) {
    if (!v) return 'Vui lòng nhập họ và tên.';
    if (v.length < 2) return 'Tên phải có ít nhất 2 ký tự.';
    return '';
  },
  phone(v) {
    if (!v) return 'Vui lòng nhập số điện thoại.';
    if (!/^(0|\+84)[0-9]{8,10}$/.test(v.replace(/\s/g, ''))) return 'Số điện thoại không hợp lệ (VD: 0901234567).';
    return '';
  },
  email(v) {
    if (!v) return 'Vui lòng nhập email.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Email không hợp lệ.';
    return '';
  },
  password(v) {
    if (!v) return 'Vui lòng nhập mật khẩu.';
    if (v.length < 8) return 'Mật khẩu phải có ít nhất 8 ký tự.';
    if (!/[A-Za-z]/.test(v) || !/[0-9]/.test(v)) return 'Mật khẩu phải chứa cả chữ và số.';
    return '';
  },
  'confirm-password'(v) {
    const pw = getEl('password').value;
    if (!v) return 'Vui lòng xác nhận mật khẩu.';
    if (v !== pw) return 'Mật khẩu xác nhận không khớp.';
    return '';
  },
  gender(v) {
    if (!v) return 'Vui lòng chọn giới tính.';
    return '';
  },
};

// --- Live validation ---
['fullname', 'phone', 'email', 'password', 'confirm-password', 'gender'].forEach(id => {
  const el = getEl(id);
  if (!el) return;
  el.addEventListener('input', () => {
    const rule = RULES[id];
    if (rule) setError(id, rule(el.value.trim()));
    // Re-check confirm when password changes
    if (id === 'password') {
      const cv = getEl('confirm-password').value;
      if (cv) setError('confirm-password', RULES['confirm-password'](cv));
    }
  });
  el.addEventListener('blur', () => {
    const rule = RULES[id];
    if (rule) setError(id, rule(el.value.trim()));
  });
});

// --- Submit ---
getEl('btn-submit').addEventListener('click', () => {
  let hasError = false;
  ['fullname', 'phone', 'email', 'password', 'confirm-password', 'gender'].forEach(id => {
    const el = getEl(id);
    const rule = RULES[id];
    if (rule && setError(id, rule(el ? el.value.trim() : ''))) hasError = true;
  });

  const terms = getEl('terms');
  if (!terms.checked) {
    getEl('err-terms').textContent = 'Bạn phải đồng ý với điều khoản dịch vụ.';
    hasError = true;
  } else {
    getEl('err-terms').textContent = '';
  }

  if (hasError) {
    showToast('Vui lòng kiểm tra lại thông tin.', 'error');
    return;
  }

  // Success
  getEl('success-banner').classList.add('show');
  showToast('Đăng ký thành công! 🎉');
  // Reset
  ['fullname', 'phone', 'email', 'password', 'confirm-password'].forEach(id => {
    const el = getEl(id);
    if (el) { el.value = ''; el.classList.remove('valid', 'error'); }
  });
  getEl('gender').value = '';
  getEl('terms').checked = false;
  ['fullname', 'phone', 'email', 'password', 'confirm-password', 'gender', 'terms'].forEach(id => {
    const err = getEl(`err-${id}`);
    if (err) err.textContent = '';
  });
});

// --- Init ---
setActiveNav();
initHamburger();
updateBadge();
