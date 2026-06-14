# Chapter 1 · HTML & CSS

## Objective
After this chapter, learners can: write HTML with correct, semantic structure, style and arrange the interface with CSS, understand the **Box Model** and **Specificity**, build layouts with **Flexbox** and **Grid**, and create **responsive** pages that display well on any screen size.

## Sub-topic Map

```
HTML  ── Structure & Syntax ── Tags (text, link, media, form, semantic)
                │
                ▼  (CSS attaches to HTML via selectors)
CSS  ── Selectors & Specificity ── Box Model ── Units
                │
                ▼
        Layout ── Normal flow → Flexbox (1 dimension) → Grid (2 dimensions)
                │
                ▼
        Responsive ── Media Query + flexible units + Mobile-first
```

Thought sequence: write correctly structured HTML → select elements with selectors → understand that every element is a box → arrange the boxes (layout) → let the interface scale with the screen (responsive).

---

## 1. HTML Structure & Syntax

HTML describes the structure and meaning of content, not its appearance. Every page has a standard skeleton:

```html
<!DOCTYPE html>            <!-- declares this is HTML5 -->
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page title</title>   <!-- shown on the browser tab -->
  </head>
  <body>
    <!-- visible content goes here -->
  </body>
</html>
```

**Core syntax:**
- An element consists of an opening tag, content, and a closing tag: `<p>Hello</p>`.
- Self-closing tags (void elements) have no content: `<img>`, `<br>`, `<input>`, `<hr>`.
- Attributes are placed in the opening tag: `<a href="https://...">`.
- Elements can be nested but must be closed in the correct order.

> **Note.** The `<meta name="viewport" ...>` line is required for responsive design to work on mobile devices. Without it, the page on mobile shows a shrunken version of the full desktop layout. This is a common mistake that makes media queries seem broken.

> **Note.** A missing closing tag or incorrect nesting (`<b><i>text</b></i>`) causes layout breakage that is hard to diagnose. Use the Auto Rename Tag extension and Prettier to reduce such issues.

---

## 2. HTML Tags – grouped by purpose

Do not memorize each tag individually; remember them by functional group:

| Group | Typical tags | Purpose |
|-------|--------------|---------|
| Text | `h1`–`h6`, `p`, `span`, `strong`, `em`, `br` | headings, paragraphs, emphasis |
| Lists | `ul`, `ol`, `li` | menus, item lists |
| Links & media | `a`, `img`, `video`, `audio` | navigation, images, video |
| Tables | `table`, `tr`, `th`, `td` | tabular data |
| Form | `form`, `input`, `label`, `select`, `textarea`, `button` | collecting user data |
| Grouping | `div`, `span` | non-semantic containers |

### Key point: Semantic HTML
Instead of using `<div>` for every block, use semantically meaningful tags to describe the role of the block: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`.

```html
<header>...</header>
<nav>...</nav>
<main>
  <article>...</article>
  <aside>...</aside>
</main>
<footer>...</footer>
```
Benefits: supports SEO, supports screen readers (accessibility), and makes the source code more readable than deeply nested `<div>` elements.

### Key point: Form & input
A form is the mechanism for receiving data from users, and the foundation for the end-of-module assignment.
```html
<form>
  <label for="email">Email</label>
  <input type="email" id="email" name="email" required placeholder="you@email.com" />
  <button type="submit">Submit</button>
</form>
```
- `label` links to an input via the `for` ↔ `id` pair; clicking the label focuses the field (supports accessibility).
- `type` determines the input kind: `text`, `email`, `password`, `number`, `checkbox`, `radio`, `date`...
- `name` is the key when submitting data or reading it with JavaScript.

> **Note.** `id` must be unique within a page; `class` can be reused many times. A duplicate `id` causes hard-to-diagnose bugs when working with JavaScript.

> **Real-world use.** Every login, registration, search, and shopping cart page is a form. Semantic blocks (`header/nav/main/footer`) are the basic skeleton of most websites.

References: [MDN HTML elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Element) · [W3Schools HTML](https://www.w3schools.com/html/) · [MDN Forms](https://developer.mozilla.org/en-US/docs/Learn/Forms)

---

## 3. CSS Selectors & Specificity

CSS defines the rule "which element to select and what styling to apply".
```css
selector { property: value; }   /* p { color: red; } */
```

**Three ways to attach CSS** (prefer external):
1. Inline: `<p style="color:red">` — not recommended, hard to maintain.
2. Internal: `<style>` in the `<head>`.
3. **External: `<link rel="stylesheet" href="style.css">`** — the standard for projects.

**Common selectors:**
| Selector | Example | Scope |
|----------|---------|-------|
| Tag | `p` | every `<p>` tag |
| Class | `.btn` | elements with `class="btn"` |
| Id | `#header` | the element with `id="header"` |
| Descendant | `nav a` | every `<a>` inside `<nav>` |
| Direct child | `ul > li` | `<li>` that is a direct child of `<ul>` |
| Pseudo-class | `a:hover`, `li:first-child` | state/position |
| Attribute | `input[type="email"]` | by attribute |

### Key point: Specificity
When multiple rules apply to one element, the rule with higher specificity is applied. The scale (high → low):

```
Inline style  >  #id  >  .class / [attr] / :pseudo-class  >  tag
   (1,0,0,0)     (0,1,0,0)        (0,0,1,0)                  (0,0,0,1)
```
- Compare column by column from left to right.
- On a tie, the rule written later in the file is applied (cascade).
- `!important` overrides everything, but should be avoided as it signals poorly organized CSS.

```css
p            { color: blue; }   /* (0,0,0,1) */
.note        { color: green; }  /* (0,0,1,0) → higher than p */
#intro       { color: red; }    /* (0,1,0,0) → higher than .note */
```

> **Note.** When a `color` property is not applied, the cause is usually another selector with higher specificity overriding it. Open DevTools → Styles tab; the struck-through line is the one not applied. Find the winning rule instead of adding `!important`.

References: [MDN Specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity) · [MDN Selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Selectors)

---

## 4. Box Model

Every element on the page is a box made of four layers from the inside out:

```
┌─────────────── margin (outer spacing, pushes other boxes away) ───────────────┐
│  ┌──────────── border ───────────────────────────────────────┐              │
│  │  ┌───────── padding (inner spacing, between border and content) ──┐ │      │
│  │  │              content (text, images...)                │ │              │
│  │  └───────────────────────────────────────────────────────┘ │              │
│  └─────────────────────────────────────────────────────────────┘              │
└────────────────────────────────────────────────────────────────────────────────┘
```

### Key point: `box-sizing: border-box`
By default (`content-box`), `width` only counts the content; padding and border make the box larger than the value you set.

```css
*, *::before, *::after { box-sizing: border-box; }
```
With `border-box`, `width` already includes padding and border, so setting `width: 300px` makes the box exactly 300px. Most projects place this rule at the top of the CSS file.

> **Note.** Margins of two vertically adjacent blocks merge (margin collapse) — they do not add up but take the larger value. When spacing is unexpected, consider this phenomenon.

References: [MDN Box Model](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model/Introduction_to_the_CSS_box_model)

---

## 5. CSS Units

| Type | Unit | Meaning | When to use |
|------|------|---------|-------------|
| Absolute | `px` | fixed pixels | borders, some small fonts |
| Font-relative | `em` | relative to the font of the element/parent | padding by font size |
| Font-relative | `rem` | relative to the root `<html>` font | recommended for fonts and spacing |
| Percentage | `%` | relative to the parent element | container width |
| Viewport | `vw` / `vh` | 1% of screen width / height | full-screen hero section |

### Key point: `rem` and `em`
- `rem` is based on the root (`html` is usually 16px, so `1rem = 16px`), giving consistent, controllable results.
- `em` is based on the current element's font-size, prone to compounding when nested (1.5em inside 1.5em equals 2.25x). This is a common mistake.

> **Tip.** You can set `html { font-size: 62.5%; }` so that `1rem = 10px`, convenient for calculation.

References: [MDN CSS values & units](https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Values_and_units)

---

## 6. CSS Layout (key point of the chapter)

### 6.1 Normal flow & `display`
- `block` (div, p, h1...): takes a full line, moves to a new line.
- `inline` (span, a...): sits on the same line, does not accept `width/height`.
- `inline-block`: sits on the same line but accepts `width/height`.
- `none`: fully hidden (different from `visibility:hidden`, which still takes space).

### Key point: Flexbox – arranging along one dimension (row or column)
Use for: navbar, button rows, centering, splitting cards into a row.

```css
.container {
  display: flex;
  justify-content: center;   /* align along the main axis */
  align-items: center;       /* align along the cross axis  */
  gap: 16px;                 /* spacing between items */
  flex-direction: row;       /* row (default) | column */
  flex-wrap: wrap;           /* allow wrapping when cramped */
}
```
On child items: `flex: 1` (share the remaining space equally), `flex-grow`, `flex-shrink`, `flex-basis`.

Identifying the axis: `flex-direction: row` puts the main axis horizontally, so `justify-content` adjusts horizontally and `align-items` adjusts vertically. When switching to `column`, the roles of these two properties swap.

```css
/* Center both horizontally and vertically */
.center { display: flex; justify-content: center; align-items: center; }
```

### Key point: Grid – arranging along two dimensions (rows and columns)
Use for: full-page layout, product grids, dashboards.

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);  /* 3 equal columns */
  gap: 16px;
}
/* automatic responsive without media queries: */
.auto {
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
}
```
- `fr` is the fraction unit. `1fr 2fr` makes the second column twice as wide as the first.
- `grid-template-areas` lets you describe the layout by named areas, improving readability.

### Comparing Flexbox and Grid
| | Flexbox | Grid |
|--|---------|------|
| Dimensions | 1 (row or column) | 2 (rows and columns) |
| Suited for | small components: navbar, toolbar, button groups | overall layout, even grids |
| Model | arrange content along a line | divide a frame into cells |

> **Tip.** In practice they are often combined: Grid for the large page frame, Flexbox for the components inside.

> **Note.** It is easy to confuse the axes in Flexbox when changing `flex-direction` (forgetting that `justify`/`align` have swapped). Also: `align-items` applies to the whole container, while `align-self` applies to a single item.

References: [CSS-Tricks Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) · [CSS-Tricks Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/) · [MDN Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout) · [MDN Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout) · Practice: [Flexbox Froggy](https://flexboxfroggy.com/), [Grid Garden](https://cssgridgarden.com/)

---

## 7. CSS Responsive

Goal: the page displays well from a 360px phone screen to a large 4K monitor.

### Media Query
```css
/* Mobile-first: write styles for mobile first, then expand upward */
.card { width: 100%; }

@media (min-width: 768px) {     /* tablet and up */
  .card { width: 50%; }
}
@media (min-width: 1024px) {    /* desktop and up */
  .card { width: 33.33%; }
}
```

### Key point: Mobile-first
Write CSS for small screens first, then use `min-width` to add styles for larger screens. This approach is more concise and is the industry standard (Bootstrap also follows the mobile-first model).

**Responsive toolkit:**
- Flexible units: `%`, `rem`, `vw/vh`, `max-width`.
- `img { max-width: 100%; height: auto; }` so images do not overflow.
- Flexbox `flex-wrap` and Grid `auto-fill/minmax` for automatic wrapping.
- `clamp(min, ideal, max)` for smoothly scaling fonts: `font-size: clamp(1rem, 2.5vw, 2rem)`.

> **Note.** Shrinking the window is not enough to test responsiveness; use the Device Toolbar in DevTools (Ctrl/Cmd+Shift+M) to simulate real devices. Remember: without the `<meta viewport>` tag, media queries have no effect on mobile.

References: [MDN Responsive design](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design) · [MDN Media queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Media_Queries/Using_media_queries)

---

## Real-world use
- Semantic HTML and the Box Model are the foundation of every page.
- Flexbox appears in most components (navbar, card, form row).
- Grid is used to build the page frame and grids (products, gallery, dashboard).
- Responsive design (mobile-first with media queries) is mandatory since users access mostly from mobile devices.

## Self-check checklist
- [ ] Write a standard HTML5 skeleton (with `<meta viewport>`).
- [ ] Distinguish `id` from `class`, and read specificity in DevTools.
- [ ] Explain the four Box Model layers and `border-box`.
- [ ] Center a div with Flexbox.
- [ ] Build a 3-column grid that becomes 1 column when the screen shrinks.

Next: [02_Bootstrap_Framework.md](02_Bootstrap_Framework.md) — speed up writing CSS with ready-made components.
