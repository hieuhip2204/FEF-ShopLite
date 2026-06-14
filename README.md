# ShopLite — FEF Long Assignment

Mini e-commerce website built with vanilla HTML, CSS, and JavaScript.

## Demo
> Deploy lên GitHub Pages / Netlify / Vercel và dán link tại đây.

## Features

### ✅ Pass tier
- 4 trang: Home, Product Detail, Cart, Register — liên kết qua navbar
- Semantic HTML (`header/nav/main/section/footer`)
- Fetch sản phẩm từ Fake Store API, render bằng DOM
- Trang detail nhận id qua query string
- Form validation JavaScript (required, email, password, phone)
- Responsive mobile/tablet/desktop

### ✅ Good tier
- Giỏ hàng đầy đủ: thêm/xóa/sửa số lượng, tổng tiền, lưu localStorage
- Tìm kiếm + lọc theo category + sắp xếp (giá, tên, đánh giá)
- Loading skeleton & error state
- Flexbox/Grid tự viết, responsive 3 breakpoints

### ✅ Excellent tier
- Event delegation cho grid và cart
- Tìm kiếm + lọc + sắp xếp hoạt động đồng thời
- Cart badge đồng bộ trên mọi trang
- Pagination (8 sản phẩm/trang)
- Skeleton loading, toast notifications, debounce search
- Code module hóa (api.js, cart.js, ui.js, home.js, product.js, cart-page.js, register.js)

## Local Run

Vì dùng ES Modules, cần chạy qua HTTP server (không mở trực tiếp file):

```bash
# Python 3
python -m http.server 8080
# hoặc Node.js
npx serve .
```

Mở `http://localhost:8080`

## Cấu trúc thư mục
```
shoplite/
├── index.html
├── product.html
├── cart.html
├── register.html
├── css/style.css
├── js/
│   ├── api.js
│   ├── cart.js
│   ├── ui.js
│   ├── home.js
│   ├── product.js
│   ├── cart-page.js
│   └── register.js
└── README.md
```

## Tech Stack
- HTML5 semantic
- CSS3 (Flexbox + Grid, custom properties)
- Vanilla JavaScript (ES Modules, async/await, Fetch API)
- Bootstrap Icons (icons only)
- Google Fonts: Syne + Inter
- Fake Store API
