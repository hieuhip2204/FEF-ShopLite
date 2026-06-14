# Chapter 2b · Tailwind CSS (Reference — alternative to Bootstrap)

> This document is a reference, not part of the official syllabus. The main syllabus teaches Bootstrap. However, most real-world projects today use Tailwind CSS (especially React/Vue/Next projects), so learners should review it to be ready for the working environment. Bootstrap and Tailwind solve the same problem (speeding up CSS writing) with two different models.

## Objective
Understand what Tailwind is, how it differs from Bootstrap, and be able to read/write interfaces using Tailwind's **utility classes**. Note: Tailwind does not replace foundational CSS knowledge (Box Model, Flexbox, Grid, responsive in [Chapter 1](01_HTML_CSS.md)); it is simply a more efficient way to write CSS.

---

## 1. Introduction to Tailwind and the utility-first model

Tailwind is a utility-first CSS framework: instead of providing ready-made components (like Bootstrap's `card`, `btn`), Tailwind provides a large set of single-purpose classes that you combine into an interface directly in the HTML.

```html
<!-- Bootstrap: uses a ready-made component, fewer classes -->
<button class="btn btn-primary">Submit</button>

<!-- Tailwind: combine individual utilities, full control over appearance -->
<button class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg">
  Submit
</button>
```

This model is similar to Bootstrap's utility classes (`p-3`, `d-flex`, `text-center` in [Chapter 2](02_Bootstrap_Framework.md#4-utility-classes)) but applied comprehensively: almost every CSS property has a corresponding class.

> **Tip.** With Tailwind, you do not write a separate CSS file for each component; you build the interface with classes directly in the HTML. The trade-off is design freedom and not being constrained by a framework's default style.

References: [Tailwind – Utility-First](https://tailwindcss.com/docs/utility-first)

---

## 2. Comparing Bootstrap and Tailwind

| Criterion | Bootstrap | Tailwind |
|---|---|---|
| Model | Ready-made components | Small utilities combined manually |
| Startup speed | Fast (use ready components) | Slower at first (combine many classes) |
| Design customizability | Hard to make distinct, easy to look alike | Flexible, easy to create a custom design |
| Default interface | Provided, consistent | None, must be built |
| CSS size when built | Large | Small (keeps only used classes) |
| Suited for | Quick prototypes, internal dashboards | Real products, React/Vue/Next projects |
| Built-in components | Many (modal, carousel...) | None (use external libraries: daisyUI, Flowbite, Tailwind UI) |

Summary: Bootstrap favors speed and convenience, accepting similarity between pages. Tailwind takes more effort but gives full control and a smaller size. The front-end job market currently favors Tailwind.

> **Note.** The two frameworks serve different purposes; do not judge one as absolutely better. Knowing both is an advantage. Both require a solid CSS foundation.

---

## 3. Installation

### Quick option for experimentation (Play CDN — for learning/prototyping only, not production)
```html
<head>
  <!-- Tailwind v4 -->
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  <!-- (Tailwind v3 is older but still common: https://cdn.tailwindcss.com ) -->
</head>
```

### Standard option for real projects (with a build step, optimized CSS)
Install via npm and integrate with Vite/PostCSS. With **Tailwind v4** (the latest version), configuration is minimal — just one import line in the CSS file:
```css
/* style.css (Tailwind v4) */
@import "tailwindcss";
```
With **Tailwind v3** (still common in running projects), declare the three layers and use a `tailwind.config.js` file:
```css
/* style.css (Tailwind v3) */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

> **Note.** The Play CDN is convenient for learning but is not optimized and should not be used in production. Real projects must use the built version (via npm) so Tailwind removes unused classes, reducing the CSS file size significantly.

References: [Tailwind – Installation](https://tailwindcss.com/docs/installation)

---

## 4. Core utility set

Most classes are stable across versions. Remember them by group:

| Group | Example classes | Meaning |
|---|---|---|
| Flex layout | `flex` · `items-center` · `justify-between` · `gap-4` | Flexbox via utilities |
| Grid layout | `grid` · `grid-cols-3` · `gap-6` | Grid via utilities |
| Spacing | `p-4` · `px-6` · `mt-2` · `mx-auto` | padding/margin (1 unit = 0.25rem → `p-4` = 1rem) |
| Sizing | `w-full` · `h-screen` · `max-w-md` | width/height/limit |
| Typography | `text-center` · `text-xl` · `font-bold` · `text-gray-700` | text |
| Color | `bg-blue-600` · `text-white` · `border-gray-300` | background/text/border (scale 50→950) |
| Effects | `rounded-lg` · `shadow-md` · `border` | rounded corners, shadow, border |

```html
<!-- A complete card with Tailwind -->
<div class="max-w-sm rounded-xl shadow-md p-6 bg-white">
  <h3 class="text-lg font-bold text-gray-800">Product name</h3>
  <p class="mt-2 text-gray-600">A short description.</p>
  <button class="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg">Buy</button>
</div>
```

### Key point: Responsive via prefix (mobile-first)
Tailwind follows the mobile-first model like Bootstrap. Add a breakpoint prefix before a class to apply it from that size upward:
```html
<!-- Mobile: 1 column. Tablet (md): 2 columns. Desktop (lg): 4 columns -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">...</div>
```
Breakpoints: `sm:` (≥640px) · `md:` (≥768px) · `lg:` (≥1024px) · `xl:` (≥1280px) · `2xl:` (≥1536px).

### Key point: States via prefix
```html
<button class="bg-blue-600 hover:bg-blue-700 focus:ring active:scale-95 disabled:opacity-50">
  Button
</button>
<div class="bg-white dark:bg-gray-900">Supports dark mode</div>
```
The prefixes `hover:`, `focus:`, `active:`, `disabled:`, `dark:` correspond to the CSS pseudo-classes you have learned.

References: [Responsive design](https://tailwindcss.com/docs/responsive-design) · [Hover & focus states](https://tailwindcss.com/docs/hover-focus-and-other-states)

---

## 5. Handling long class strings and customization

Tailwind's most obvious drawback is long class strings. Ways to handle this:

1. **Extract into a component** (common in React/Vue): package the markup and classes into a reusable component.
2. **`@apply`**: group repeated utilities into a custom CSS class.
```css
.btn-primary {
  @apply bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg;
}
```
3. **Customize design tokens** (brand-specific colors, fonts, spacing):
   - Tailwind v4: declare `@theme` in the CSS.
   - Tailwind v3: edit `tailwind.config.js` under `theme.extend`.

> **Note.** Do not use `@apply` for everything in a Bootstrap-like manner, as it discards Tailwind's benefits. Extract only when a group of classes repeats many times.

References: [Reusing styles / @apply](https://tailwindcss.com/docs/styles-and-state#reusing-styles) · [Theme](https://tailwindcss.com/docs/theme)

---

## Real-world use
- Tailwind has a large share in the React / Next.js / Vue ecosystem, where markup and style live in the same component.
- When ready-made components (modal, dropdown) are needed on top of Tailwind, you can use daisyUI, Flowbite, or shadcn/ui (React).
- In the workplace, Tailwind appears more often than Bootstrap; this module's assignment accepts either Bootstrap or Tailwind (see the assignment).

## Self-check checklist
- [ ] Explain the difference between utility-first (Tailwind) and component-based (Bootstrap).
- [ ] Build a card with Tailwind utility classes.
- [ ] Make it responsive with the `md:` / `lg:` prefixes (mobile-first).
- [ ] Use `hover:` / `focus:` for states.
- [ ] Explain why the Play CDN is not used in production.

## References
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Tailwind Play (try online)](https://play.tailwindcss.com/)
- [daisyUI](https://daisyui.com/) · [Flowbite](https://flowbite.com/)
- [Utility-First](https://tailwindcss.com/docs/utility-first)

Return to [Chapter 3 · JavaScript](03_JavaScript_Programming.md) or see the [Appendix](99_Appendix.md).
