# Chapter 2 · Bootstrap Framework

## Objective
Understand what Bootstrap is and its development-time benefits, build layouts with the **Grid System**, use **UI components** (Navbar, Card, Modal, Button, Form) and **utility classes** to create a responsive interface with minimal hand-written CSS.

## Sub-topic Map

```
Bootstrap = pre-packaged CSS + (some) JavaScript
   │
   ├── Grid System ── container → row → col (12 columns, responsive breakpoints)
   ├── Components  ── Navbar · Card · Modal · Button · Form · Alert · Dropdown
   └── Utilities   ── spacing (m,p) · color · flex · text · display
```

**Relationship with Chapter 1:** Bootstrap does not replace CSS knowledge; it is pre-packaged CSS. Learners still need to understand the Box Model, Flexbox, and responsive design to grasp the underlying mechanism and to customize when needed.

---

## 1. Introduction to Bootstrap

Bootstrap is a CSS framework: a collection of pre-written CSS classes (and some JavaScript plugins) for common interface components. Instead of writing CSS for each button or card, learners simply attach classes.

```html
<!-- Hand-written CSS: needs many lines for one button -->
<button class="my-button">Submit</button>

<!-- Bootstrap: one class, already styled and responsive -->
<button class="btn btn-primary">Submit</button>
```

**Advantages:** fast development, consistent interface, built-in responsiveness.
**Trade-offs:** many pages look similar, and the HTML contains many classes. Understanding the underlying CSS helps with customization to create a distinct look.

**Adding to a project (fastest – via CDN):**
```html
<head>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
  <!-- ...content... -->
  <!-- JS bundle: required for Modal, Dropdown, Collapse... place at the end of body -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
```

> **Note.** Dynamic components (Modal, Dropdown, the navbar toggle on mobile, Carousel) require the JS bundle file. Without the `<script>` tag these components do not respond — a common mistake.

---

## 2. Grid System

Bootstrap splits each row into 12 columns; columns are combined to form a layout. The required structure is `container` → `row` → `col`.

```html
<div class="container">
  <div class="row">
    <div class="col-6">Left half (6/12)</div>
    <div class="col-6">Right half (6/12)</div>
  </div>
  <div class="row">
    <div class="col-4">1/3</div>
    <div class="col-4">1/3</div>
    <div class="col-4">1/3</div>
  </div>
</div>
```

### Key point: Responsive breakpoints
Add a breakpoint prefix to the class to change the layout by screen size. Bootstrap is mobile-first: `col-*` applies from that size upward.

| Class | Applies from | Device |
|-------|-------------|--------|
| `col-` | every size | mobile default |
| `col-sm-` | ≥ 576px | landscape phone |
| `col-md-` | ≥ 768px | tablet |
| `col-lg-` | ≥ 992px | laptop |
| `col-xl-` | ≥ 1200px | desktop |

```html
<!-- Mobile: full width (12). Tablet: half (6). Desktop: 1/4 (3) -->
<div class="col-12 col-md-6 col-lg-3">Card</div>
```
This is the mechanism Bootstrap uses for responsiveness in place of the media queries written by hand in Chapter 1.

> **Note.** `col` must be inside `row`, and `row` should be inside `container`. Skipping `row` causes incorrect spacing (gutter) and alignment. A column total exceeding 12 in one `row` will wrap to a new line.

> **Tip.** A `col` without a number divides space equally: three `<div class="col">` each take 4/12.

References: [Bootstrap Grid](https://getbootstrap.com/docs/5.3/layout/grid/)

---

## 3. Common UI Components

### Navbar
Responsive by default: on mobile it collapses into a "hamburger" button.
```html
<nav class="navbar navbar-expand-lg navbar-light bg-light">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Logo</a>
    <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="menu">
      <ul class="navbar-nav">
        <li class="nav-item"><a class="nav-link" href="#">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Products</a></li>
      </ul>
    </div>
  </div>
</nav>
```

### Card
A common block for displaying information: products, articles, profiles.
```html
<div class="card" style="width: 18rem;">
  <img src="..." class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">Product name</h5>
    <p class="card-text">Short description.</p>
    <a href="#" class="btn btn-primary">Buy</a>
  </div>
</div>
```

### Modal (floating dialog)
```html
<button data-bs-toggle="modal" data-bs-target="#myModal" class="btn btn-primary">Open</button>

<div class="modal fade" id="myModal" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Title</h5>
        <button class="btn-close" data-bs-dismiss="modal"></button>
      </div>
      <div class="modal-body">Content...</div>
    </div>
  </div>
</div>
```
> **Note.** Modal and navbar-toggle use the `data-bs-toggle` / `data-bs-target` attributes for Bootstrap's JavaScript to detect them. A wrong `id` in `target` makes the action have no effect.

### Button & Form
```html
<button class="btn btn-primary">Primary</button>
<button class="btn btn-outline-secondary">Outline</button>

<form>
  <div class="mb-3">
    <label class="form-label">Email</label>
    <input type="email" class="form-control" placeholder="you@email.com">
  </div>
  <button class="btn btn-success">Register</button>
</form>
```

References: [Bootstrap Components](https://getbootstrap.com/docs/5.3/components/) · [Navbar](https://getbootstrap.com/docs/5.3/components/navbar/) · [Cards](https://getbootstrap.com/docs/5.3/components/card/) · [Modal](https://getbootstrap.com/docs/5.3/components/modal/)

---

## 4. Utility Classes

Single-purpose classes used to make quick adjustments without opening a CSS file. Mastering this group saves significant time.

| Group | Example classes | Meaning |
|-------|-----------------|---------|
| Spacing | `m-3`, `mt-2`, `px-4`, `py-1` | margin/padding (level 0–5). `m`=margin, `p`=padding; `t/b/s/e/x/y` = direction |
| Background/text color | `bg-primary`, `text-danger`, `text-white` | color |
| Flex | `d-flex`, `justify-content-between`, `align-items-center`, `gap-2` | Flexbox via classes |
| Display | `d-none`, `d-md-block` | hide/show by breakpoint |
| Text | `text-center`, `fw-bold`, `fs-4` | text alignment, bold, font size |
| Other | `rounded`, `shadow`, `border` | rounded corners, shadow, border |

```html
<!-- A centered flex block with padding and background, using only utility classes -->
<div class="d-flex justify-content-between align-items-center p-3 bg-light rounded">
  <span class="fw-bold">Total</span>
  <span class="text-success">$100.00</span>
</div>
```

> **Tip.** Spacing rule: the number indicates level 0→5 (0, .25rem, .5rem, 1rem, 1.5rem, 3rem). `mt-2` is margin-top level 2.

> **Note.** Overusing utility classes makes HTML hard to read. For patterns that repeat often, group them into a dedicated CSS class.

References: [Bootstrap Utilities](https://getbootstrap.com/docs/5.3/utilities/spacing/)

---

## Real-world use
- Combining Grid, Navbar, and Card allows building a landing/e-commerce page in a short time.
- Utility classes replace most of the small everyday CSS adjustments.
- When a custom interface is needed, you can override Bootstrap with your own CSS (placed after the Bootstrap link or using higher specificity — knowledge from Chapter 1).

## Self-check checklist
- [ ] Explain the 12-column system and `container > row > col`.
- [ ] Use `col-12 col-md-6 col-lg-3` for responsive layout without media queries.
- [ ] Build a responsive Navbar and a working Modal (with the JS bundle loaded).
- [ ] Understand the spacing/flex/color utility groups.

> **Industry note.** Many projects today use **Tailwind CSS** instead of Bootstrap (solving the same goal of writing CSS quickly but with a utility-first model). See [02b_TailwindCSS_Reference.md](02b_TailwindCSS_Reference.md) to prepare for the real working environment; in essence, it is Bootstrap's utility classes applied comprehensively.

Next: [03_JavaScript_Programming.md](03_JavaScript_Programming.md) — add logic and behavior to the page.
