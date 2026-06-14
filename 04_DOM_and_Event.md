# Chapter 4 · DOM & Event

## Objective
Use JavaScript to read and change a running page: select elements, edit content/attributes/style/class, create and remove elements. Understand **Event** to respond to user actions (click, input, submit). At the end of the chapter: fetch data from a server with the **Fetch API** and render it to the interface — the integration of the entire module.

## Sub-topic Map

```
DOM (the tree structure representing HTML, controlled by JavaScript)
 ├── Query     ── querySelector / querySelectorAll / getElementById
 ├── Update    ── textContent · innerHTML
 ├── Attribute ── getAttribute / setAttribute · dataset
 ├── Styling   ── element.style
 ├── Class     ── classList.add / remove / toggle / contains
 └── Create/Remove ── createElement · append · remove

Event (the mechanism linking the user to the source code)
 ├── addEventListener
 ├── Event types ── click, input, submit, keydown, mouseover...
 ├── Event object ── e.target, e.key, e.preventDefault()
 ├── Default behavior ── preventDefault()
 └── Event flow ── capturing → target → bubbling (+ delegation)

Fetch API ── fetch data (JSON) from a server → render with the DOM
```

**Relationship with the whole module:** HTML creates the element tree, JavaScript (Chapter 3) is the processing language, the DOM is the API for JavaScript to manipulate that tree, Event is when code is triggered, and Fetch provides real data. This is where the components combine into an interactive web.

---

## 1. The DOM concept
When the browser reads HTML, it builds a tree of nodes called the DOM (Document Object Model). Each HTML tag becomes an object that JavaScript can read and modify. The root object is `document`.

```
document
 └── html
      ├── head
      └── body
           ├── h1
           └── ul
                ├── li
                └── li
```
When the DOM is modified, the browser re-renders immediately, and the user sees the change instantly without reloading the page.

---

## 2. Query – selecting elements

```js
// querySelector – select one element by CSS selector (most flexible)
const title = document.querySelector("#title");   // by id
const firstBtn = document.querySelector(".btn");  // first matching class

// querySelectorAll – select all, returns a NodeList (array-like)
const items = document.querySelectorAll("li");
items.forEach(li => console.log(li.textContent));

// Older ways (still in use)
document.getElementById("title");
document.getElementsByClassName("btn"); // HTMLCollection
```
> **Tip.** Prefer `querySelector`/`querySelectorAll` because they use the CSS syntax you already learned, are consistent, and are powerful.

> **Note 1.** `querySelectorAll` returns a NodeList, not a real array, so it has `forEach` but not `map`/`filter`. When needed, convert it: `[...items].map(...)`.
> **Note 2.** Running JavaScript before the HTML has loaded makes `querySelector` return `null`. Place `<script>` at the end of `<body>`, use `defer`, or wrap it in `DOMContentLoaded`.

References: [MDN querySelector](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector) · [W3Schools DOM](https://www.w3schools.com/js/js_htmldom.asp)

---

## 3. Update content

```js
const box = document.querySelector("#box");

box.textContent = "Hello";             // text only (safe)
box.innerHTML = "<b>Bold</b> & <i>italic</i>"; // inserts real HTML
```

### Key point: `textContent` and `innerHTML`
| | `textContent` | `innerHTML` |
|--|---------------|-------------|
| Understands HTML | No – `<b>` shows as literal text | Yes – `<b>` becomes bold |
| Safety | Avoids XSS attacks | Risky if user data is inserted |
| Use when | setting plain text | building HTML structure from a template string |

> **Note (XSS security).** Do not insert user-typed strings directly into `innerHTML`, as malicious `<script>` could be injected. For user data, prefer `textContent`.

---

## 4. Attributes, Styling, and Class Management

```js
// --- Attributes ---
img.setAttribute("src", "cat.png");
img.getAttribute("alt");
input.value = "abc";          // input value is read/written via .value
link.href = "https://...";    // common attributes have their own property
el.dataset.userId;            // reads data-user-id="..."

// --- Styling (inline, use sparingly) ---
box.style.color = "red";
box.style.backgroundColor = "yellow"; // hyphenated CSS becomes camelCase

// --- Class Management (recommended way to change the interface) ---
box.classList.add("active");
box.classList.remove("hidden");
box.classList.toggle("open");        // remove if present, add if absent
box.classList.contains("active");    // true/false
```

### Key point: prefer `classList` over `style`
Instead of editing each `element.style.*` line, define a class in CSS and toggle it with JavaScript. This makes the code cleaner, separates the interface (CSS) from the logic (JavaScript), and makes effects easier.
```css
.card.active { border: 2px solid green; transform: scale(1.05); }
```
```js
card.classList.toggle("active");  // one line changes a whole group of styles
```
> **Note.** `class` is a JavaScript keyword, so the corresponding DOM property is named `className` (a string) or use `classList` (more convenient). Do not write `el.class`.

References: [MDN classList](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList) · [MDN dataset](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset)

---

## 5. Create & Remove elements

```js
// Create a new element
const li = document.createElement("li");
li.textContent = "New item";
li.classList.add("item");

// Attach to the tree (the two lines below are alternatives; running both just
// moves the same node, so use one or the other)
const ul = document.querySelector("ul");
ul.append(li);      // add to the end
// ul.prepend(li);  // ...or add to the beginning

// Remove
li.remove();                                  // removes itself

// Render a list from data (a frequently used pattern)
const products = [{name:"Shirt", price:100}, {name:"Pants", price:200}];
const html = products
  .map(p => `<div class="card"><h3>${p.name}</h3><p>$${p.price}</p></div>`)
  .join("");
document.querySelector("#list").innerHTML = html;
```

### Key point: two ways to render a list
1. **`innerHTML` + `map().join("")`** — concise, fast to write, suitable for rendering an entire list (the most common approach at the foundation level).
2. **`createElement` + `append`** — more detailed, safer against XSS, easier to attach events per element, suitable when adding individual items.

> **Note (performance).** Calling `append` many times in a loop causes the browser to re-render repeatedly, leading to slowness. Build the string and assign `innerHTML` once, or use a `DocumentFragment`.

References: [MDN createElement](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement)

---

## 6. Events (key point)

An event is something that happens on the page (the user clicks, types, the page finishes loading...). You listen for it and run response code.

```js
const btn = document.querySelector("#btn");
btn.addEventListener("click", () => {
  console.log("Clicked");
});
```

### Common event types
| Event | When it occurs |
|-------|----------------|
| `click` | mouse click |
| `input` | each time the user types into an input |
| `change` | the input value changes and loses focus |
| `submit` | a form is submitted |
| `keydown` / `keyup` | press/release a key |
| `mouseover` / `mouseout` | hover in/out |
| `DOMContentLoaded` | the HTML has finished loading |

### Key point: Event Object (`e`)
The callback receives an event object containing information about the event:
```js
input.addEventListener("input", (e) => {
  console.log(e.target.value);  // e.target is the element that triggered the event
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") submit();   // the key just pressed
});
```

### Key point: `preventDefault()` – block the default behavior
Some elements have default behavior: a form `submit` reloads the page, an `<a>` link navigates. You can block it to handle it yourself with JavaScript:
```js
form.addEventListener("submit", (e) => {
  e.preventDefault();           // do not let the page reload
  const data = form.email.value;
  // ...handle with JavaScript...
});
```
> **Note.** Forgetting `e.preventDefault()` in `submit` causes the page to reload, losing data/logs and making it seem like the code did not run. Remember this line when handling forms.

### Key point: Event Flow – Capturing and Bubbling
When you click a button inside a div, the event passes through two phases:
```
CAPTURING (outside in):  document → body → div → button
TARGET:                                            ▼ button (where the click is)
BUBBLING (inside out):   button → div → body → document
```
- By default, listeners run in the bubbling phase (inside out). This is why clicking a button also triggers the parent div's listener.
- `e.stopPropagation()` prevents the event from spreading further.

### Key point: Event Delegation (based on bubbling)
Instead of attaching a listener to many buttons, attach one listener to the parent and read `e.target`. This technique is useful for dynamically rendered lists:
```js
document.querySelector("#list").addEventListener("click", (e) => {
  if (e.target.matches(".delete-btn")) {
    e.target.closest(".card").remove();
  }
});
```
> **Tip.** Elements created after the listener is attached still work, because the listener sits on a fixed parent element. This is an advanced technique, useful for the assignment.

> **Note.** Using the HTML `onclick` attribute or `el.onclick = ...` keeps only one handler. `addEventListener` allows attaching multiple handlers and is more flexible, so prefer it.

References: [MDN Events](https://developer.mozilla.org/en-US/docs/Web/API/Event) · [addEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener) · [Event bubbling](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events) · [W3Schools Events](https://www.w3schools.com/js/js_events.asp)

---

## 7. Fetch API – fetching data from a server (needed for the assignment)

Real web apps fetch data from APIs (usually in JSON format). `fetch` sends a network request and returns a Promise (the result arrives later, not instantly).

```js
// Modern approach: async/await
async function loadProducts() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data = await res.json();      // convert the body to a JavaScript object
    render(data);
  } catch (err) {
    console.error("Loading failed:", err);
    showError();
  }
}
```

**Standard flow:** `fetch(url)` → `await res.json()` → use array methods (Chapter 3) to filter/transform → build HTML with a template string → insert into the DOM with `innerHTML`. This is the combination of the entire module.

### Key point: async / await and Promise
- `fetch` returns a Promise, so you must `await` it (inside an `async` function) to wait for the result.
- `res.json()` also returns a Promise, so it too must be awaited. Forgetting `await` here is a classic error.
- Wrap it in `try/catch` to handle network errors or server errors.

> **Note 1.** Forgetting `await res.json()` returns a Promise instead of the data, causing an error when calling `data.map`.
> **Note 2.** `fetch` does not treat 404/500 as an error (it does not enter `catch`). You must check `res.ok` yourself.
> **Note 3.** Forgetting the loading and error states leaves the interface empty on a slow network. Always show "Loading..." and an error message.

**Free APIs for practice and the assignment:** `https://fakestoreapi.com`, `https://jsonplaceholder.typicode.com`, `https://dummyjson.com`.

References: [MDN Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) · [MDN async/await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) · [MDN Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)

---

## Real-world use
Every interactive feature is a variation of the following loop:
```
The user does something  →  Event catches it  →  JavaScript handles it (may fetch data)
        ▲                                                  │
        └──────────  DOM updates the interface  ◄───────────┘
```
Search, filter, add to cart, open a modal, switch theme, pagination... all follow this model.

## Self-check checklist
- [ ] Select elements with `querySelector`/`querySelectorAll` and handle a NodeList.
- [ ] Distinguish `textContent` from `innerHTML`, and understand the XSS risk.
- [ ] Change the interface with `classList.toggle` instead of editing `style` line by line.
- [ ] Render a dynamic list with `map().join("")` + `innerHTML`.
- [ ] Handle a form with `submit` and `e.preventDefault()`.
- [ ] Explain bubbling and apply event delegation.
- [ ] Write an `async` function to fetch JSON, check `res.ok`, with try/catch and loading/error states.

Review: [99_Appendix.md](99_Appendix.md) — the full syllabus map and all references. Then take the two quizzes and the long assignment.
