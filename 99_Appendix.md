# Appendix · Syllabus Map & Reference List

This appendix lists the entire content of the FEF module syllabus, maps it to its location in the handbook, and includes a list of original references.

---

## A. Full Syllabus Map

### Chapter 1 — HTML & CSS · (Session 1–2)
**HTML5 & CSS3 Fundamentals**
- [ ] HTML Structure and Syntax → [01](01_HTML_CSS.md#1-html-structure--syntax)
- [ ] HTML tags → [01](01_HTML_CSS.md#2-html-tags--grouped-by-purpose)
- [ ] CSS Selectors, Specificity → [01](01_HTML_CSS.md#3-css-selectors--specificity)
- [ ] CSS Box Model → [01](01_HTML_CSS.md#4-box-model)
- [ ] CSS Units → [01](01_HTML_CSS.md#5-css-units)
- [ ] CSS Layout (Flexbox, Grid) → [01](01_HTML_CSS.md#6-css-layout-key-point-of-the-chapter)
- [ ] CSS Responsive → [01](01_HTML_CSS.md#7-css-responsive)
- Activities: Workshop 01 (kick-off, setup) · Practice CSS-E.M.A1303 (Landing page) · Quiz HTML_CSS_Quiz_0.1 (20 MCQ, 30')

### Chapter 2 — Bootstrap Framework · (Session 3–4)
**Bootstrap Components & Utilities**
- [ ] Bootstrap Grid System → [02](02_Bootstrap_Framework.md#2-grid-system)
- [ ] UI Components: Navbar, Cards, Modals... → [02](02_Bootstrap_Framework.md#3-common-ui-components)
- [ ] Responsive Design → [02](02_Bootstrap_Framework.md#2-grid-system)
- [ ] Utilities → [02](02_Bootstrap_Framework.md#4-utility-classes)
- *(Reference, outside the syllabus)* Tailwind CSS — utility-first, common in real projects → [02b](02b_TailwindCSS_Reference.md)
- Activities: Practice CSS-FW.M.A103 · Workshop 02 · Quiz Bootstrap_Quiz_0.1 (20 MCQ, 30')

### Chapter 3 — JavaScript Programming · (Session 5)
**JavaScript Fundamentals**
- [ ] Variables (let, const) → [03](03_JavaScript_Programming.md#1-variables-let-and-const)
- [ ] Functions (Arrow functions) → [03](03_JavaScript_Programming.md#5-functions-including-arrow-function)
- [ ] Array methods (map, filter) → [03](03_JavaScript_Programming.md#7-array-methods-key-point--data-processing)
- [ ] String and Template String → [03](03_JavaScript_Programming.md#6-string--template-string)
- [ ] Loop and Condition → [03](03_JavaScript_Programming.md#3-condition)

### Chapter 4 — DOM & Event · (Session 6–8)
**DOM**
- [ ] Query DOM elements → [04](04_DOM_and_Event.md#2-query--selecting-elements)
- [ ] Update Content → [04](04_DOM_and_Event.md#3-update-content)
- [ ] Attributes → [04](04_DOM_and_Event.md#4-attributes-styling-and-class-management)
- [ ] Styling → [04](04_DOM_and_Event.md#4-attributes-styling-and-class-management)
- [ ] Class Management → [04](04_DOM_and_Event.md#4-attributes-styling-and-class-management)
- [ ] Creating and Removing Elements → [04](04_DOM_and_Event.md#5-create--remove-elements)

**Event**
- [ ] Event Handling → [04](04_DOM_and_Event.md#6-events-key-point)
- [ ] Event Types → [04](04_DOM_and_Event.md#6-events-key-point)
- [ ] Event Object → [04](04_DOM_and_Event.md#6-events-key-point)
- [ ] Default Event Behavior (preventDefault) → [04](04_DOM_and_Event.md#6-events-key-point)
- [ ] Event Flow (Capturing & Bubbling) → [04](04_DOM_and_Event.md#6-events-key-point)
- (Additional) Fetch API + async/await → [04](04_DOM_and_Event.md#7-fetch-api--fetching-data-from-a-server-needed-for-the-assignment)
- Activities: Practice JS-E.M.A1202 (Quiz app) & JS-E.M.A1204 (Registration app) · Workshop 03 · Quiz Javascript_Quiz_0.1 (20 MCQ, 30')

---

## B. Key topics (prioritize for a quick review)
1. The Box Model and `box-sizing: border-box`
2. Flexbox (one dimension) and Grid (two dimensions)
3. Responsive: mobile-first, media query, `<meta viewport>`
4. The Bootstrap 12-column Grid and breakpoints
5. `const`/`let` and the arrow function
6. Array methods: `map`/`filter`/`reduce` (and distinguishing `map` from `forEach`)
7. The template string `${}`
8. DOM query, `classList`, rendering with `map().join("")`
9. Events: `addEventListener`, the event object, `preventDefault`, bubbling, delegation
10. The Fetch API: async/await, `res.ok`, try/catch

---

## C. Reference List (original documentation)

### General / lookup
- MDN Web Docs — https://developer.mozilla.org/ (the gold standard, top priority)
- W3Schools — https://www.w3schools.com/ (quick examples with "Try it")
- javascript.info — https://javascript.info/ (detailed JavaScript explanations)
- Can I use — https://caniuse.com/ (check browser support for a feature)

### HTML & CSS
- MDN HTML elements — https://developer.mozilla.org/en-US/docs/Web/HTML/Element
- MDN Forms — https://developer.mozilla.org/en-US/docs/Learn/Forms
- MDN CSS Specificity — https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity
- MDN Box Model — https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model/Introduction_to_the_CSS_box_model
- MDN Values & units — https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/Values_and_units
- CSS-Tricks Flexbox — https://css-tricks.com/snippets/css/a-guide-to-flexbox/
- CSS-Tricks Grid — https://css-tricks.com/snippets/css/complete-guide-grid/
- MDN Responsive design — https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design
- Practice: Flexbox Froggy — https://flexboxfroggy.com/ · Grid Garden — https://cssgridgarden.com/

### Bootstrap
- Bootstrap 5.3 Docs — https://getbootstrap.com/docs/5.3/
- Grid — https://getbootstrap.com/docs/5.3/layout/grid/
- Components — https://getbootstrap.com/docs/5.3/components/
- Utilities — https://getbootstrap.com/docs/5.3/utilities/spacing/

### Tailwind CSS (reference — alternative to Bootstrap, common in real projects)
- Tailwind CSS Docs — https://tailwindcss.com/docs
- Tailwind Play (try online) — https://play.tailwindcss.com/
- daisyUI (components for Tailwind) — https://daisyui.com/ · Flowbite — https://flowbite.com/

### JavaScript
- MDN JavaScript Guide — https://developer.mozilla.org/en-US/docs/Web/JavaScript
- MDN Arrow functions — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions
- MDN Array — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
- MDN Template literals — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals

### DOM, Event, Fetch
- W3Schools DOM — https://www.w3schools.com/js/js_htmldom.asp
- W3Schools Events — https://www.w3schools.com/js/js_events.asp
- MDN querySelector — https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector
- MDN classList — https://developer.mozilla.org/en-US/docs/Web/API/Element/classList
- MDN Events — https://developer.mozilla.org/en-US/docs/Web/API/Event
- MDN Fetch — https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
- MDN async/await — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function

### Free APIs for practice / the assignment
- Fake Store API — https://fakestoreapi.com/
- JSONPlaceholder — https://jsonplaceholder.typicode.com/
- DummyJSON — https://dummyjson.com/

### Tools
- VS Code — https://code.visualstudio.com/ (extensions: Live Server, Prettier, ESLint, Auto Rename Tag)
- Chrome DevTools — https://developer.chrome.com/docs/devtools/

---

## D. Glossary
| Term | Short definition |
|------|------------------|
| Element | an HTML tag built into an object |
| Selector | a pattern to select elements for CSS/JS |
| Specificity | the priority when multiple CSS rules apply |
| Box Model | the four layers content–padding–border–margin |
| Viewport | the visible area of the page on screen |
| Breakpoint | a size threshold for changing the responsive layout |
| DOM | the object tree representing the HTML |
| Event | something that happens on the page (click, input...) |
| Bubbling | an event spreading from a child element to the parent |
| Delegation | attaching one listener on a parent to handle many children |
| Promise | a value available later (an asynchronous result) |
| JSON | the data format returned by an API |
| XSS | a vulnerability that injects malicious code via HTML |
