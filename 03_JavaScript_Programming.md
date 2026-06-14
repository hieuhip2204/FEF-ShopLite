# Chapter 3 · JavaScript Programming

## Objective
Master the JavaScript language fundamentals: declaring variables correctly (`let`/`const`), writing functions (including the **arrow function**), processing arrays with **`map`/`filter`/...**, working with strings and the **template string**, and using **loops and conditions**. This is the logic layer, the foundation for the next DOM & Event chapter.

## Sub-topic Map

```
JavaScript basics
 ├── Variables ── let · const (avoid var)
 ├── Data types ── number, string, boolean, array, object, null/undefined
 ├── Condition  ── if/else · switch · ternary operator · &&/||
 ├── Loop       ── for · for...of · while
 ├── Functions  ── function · arrow function · parameters · return
 ├── String     ── methods + Template String `${}`
 └── Array methods ── map · filter · forEach · find · reduce
```

Thought sequence: store data (variables) → make decisions (condition) → repeat tasks (loop) → package reusable logic (functions) → transform datasets (array methods). This is also the process when rendering data lists from an API in the next chapter.

---

## 1. Variables: `let` and `const`

```js
const PI = 3.14;        // cannot be reassigned → use for fixed values
let count = 0;          // can be reassigned → use when the value changes
count = count + 1;      // valid
// PI = 3.15;           // TypeError
```

**Recommended rule:** use `const` by default, and switch to `let` only when reassignment is needed. Avoid `var` because its scope is not limited to the block, which causes bugs.

### Key point: `const` with objects and arrays
`const` locks the variable binding, not the contents inside:
```js
const user = { name: "Ann" };
user.name = "Bob";      // valid – editing a property
const list = [1, 2];
list.push(3);           // valid – list becomes [1,2,3]
// user = {};           // invalid – cannot rebind the variable
```
> **Note.** Many people mistake a `const` array for being immutable and are surprised that `push` still works. `const` only forbids rebinding the variable; it does not freeze the data.

References: [MDN let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let) · [MDN const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)

---

## 2. Data types
- **Primitive:** `number`, `string`, `boolean`, `null`, `undefined`.
- **Reference:** `object` `{}`, `array` `[]`.

```js
const age = 25;                 // number
const name = "Ann";             // string
const isActive = true;          // boolean
const colors = ["red", "blue"]; // array
const user = { name: "Ann", age: 25 }; // object
```
> **Note.** `==` is a loose comparison (it coerces types: `0 == "0"` gives `true`). Use `===` (strict comparison) to avoid bugs.

---

## 3. Condition

```js
// if / else if / else
if (score >= 9)      grade = "Excellent";
else if (score >= 7) grade = "Good";
else                 grade = "Average";

// Ternary operator – quick assignment
const label = isActive ? "On" : "Off";

// switch – comparing one variable against several fixed values
switch (day) {
  case "Sat":
  case "Sun": text = "Weekend"; break;
  default:    text = "Weekday";
}
```

### Key point: Truthy / Falsy
JavaScript treats the following as falsy: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Every other value is truthy.
```js
if (username) { ... }          // runs if username is not empty/null/undefined
const name = input || "Guest"; // if input is falsy, use "Guest"
const len = arr?.length ?? 0;  // optional chaining + nullish coalescing
```
> **Note.** `0` and `""` are falsy, so `if (count)` is skipped when count is 0. When 0 is a valid value, check explicitly: `if (count !== undefined)`.

---

## 4. Loop

```js
// classic for – when an index is needed
for (let i = 0; i < 5; i++) { console.log(i); }

// for...of – iterate elements (concise, readable), commonly used with arrays
for (const color of colors) { console.log(color); }

// while – when the number of iterations is unknown beforehand
let n = 10;
while (n > 0) { n--; }
```
> **Tip.** `for...of` iterates the values of an array; `for...in` iterates keys/indexes (usually for objects). Do not confuse the two.

---

## 5. Functions (including Arrow Function)

```js
// Traditional declaration
function add(a, b) { return a + b; }

// Function expression
const sub = function (a, b) { return a - b; };

// Arrow function – concise syntax, widely used in modern code
const mul = (a, b) => a * b;          // implicit return for one line
const square = n => n * n;            // one parameter can drop the parentheses
const greet = () => console.log("Hi"); // no parameter needs empty parentheses
```

**Default and rest parameters:**
```js
const greet = (name = "friend") => `Hi ${name}`;
const sum = (...nums) => nums.reduce((a, b) => a + b, 0); // gather into an array
```

### Key point: The role of the arrow function
The arrow function is concise and is the standard syntax for array methods and callbacks (`map`, `filter`, `addEventListener`). A key technical difference: the arrow function has no own `this` (it inherits `this` from the outer context), which avoids many `this`-related bugs in the DOM chapter.

> **Note.** A one-line arrow `n => n * n` returns automatically. But when you add curly braces `n => { n * n }`, you must write `return` explicitly, otherwise the function returns `undefined`. This is a common mistake.

References: [MDN Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions) · [MDN Arrow functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)

---

## 6. String & Template String

```js
const name = "Ann", age = 25;

// Old way: joining strings with the plus sign
const s1 = "I am " + name + ", " + age + " years old";

// Template string (backticks) – clearer
const s2 = `I am ${name}, ${age} years old`;

// supports line breaks and expressions inside ${}
const html = `
  <div class="card">
    <h3>${name}</h3>
    <p>${age >= 18 ? "Adult" : "Minor"}</p>
  </div>`;
```

**Common string methods:** `length`, `toUpperCase()`, `toLowerCase()`, `trim()`, `includes()`, `slice()`, `split()`, `replace()`.
```js
"  Hello World  ".trim().toLowerCase().split(" ");  // ["hello", "world"]
```
> **Real-world use.** The template string is the standard way to build HTML from data and then insert it into the page (`innerHTML`), used frequently in the DOM chapter and in the assignment.

References: [MDN Template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals) · [MDN String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)

---

## 7. Array Methods (key point – data processing)

This is the most-used part when working with data lists (products, users, todos...). The main idea: transform an array into another array or value without a manual loop.

```js
const nums = [1, 2, 3, 4, 5];

// forEach – perform a task on each element (does not return a new array)
nums.forEach(n => console.log(n));

// map – transform each element, return a new array of the same length
const doubled = nums.map(n => n * 2);        // [2,4,6,8,10]

// filter – filter, return a new array of only the elements matching a condition
const evens = nums.filter(n => n % 2 === 0); // [2,4]

// find – return the first element matching a condition (one element, not an array)
const firstBig = nums.find(n => n > 3);      // 4

// reduce – reduce an array to a single value (sum, max, merge object...)
const total = nums.reduce((sum, n) => sum + n, 0); // 15

// sort – sort (note: mutates the original array, needs a compare function for numbers)
[...nums].sort((a, b) => b - a);             // [5,4,3,2,1]
```

### Key point: `map` and `forEach`
| | `map` | `forEach` |
|--|-------|-----------|
| Return value | a new array | `undefined` |
| Use when | you need to transform and get a result | you only perform a side task (print, log) |

```js
const names = users.map(u => u.name);   // get an array of names
users.forEach(u => render(u));          // render each one, no result needed
```

**Chaining:**
```js
const result = products
  .filter(p => p.price < 500)   // filter by price
  .map(p => p.name)             // get names
  .slice(0, 3);                // first three elements
```

> **Note 1.** Using `forEach` and expecting it to return an array always yields `undefined`. When you need a result, use `map`/`filter`.
> **Note 2.** `sort()` compares as strings by default, so `[10, 2, 1].sort()` gives `[1, 10, 2]`. For numbers, pass `(a,b) => a-b`.
> **Note 3.** `sort()` and `reverse()` mutate the original array; `map/filter/slice` create new arrays. To keep the original, copy it first with `[...arr]`.

References: [MDN Array methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) · [map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) · [filter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)

---

## 8. Console and debugging
```js
console.log(value);          // print a value
console.table(arrayOfObj);   // print an array of objects as a table
console.error("An error");
```
Open DevTools → Console (F12) to test JavaScript snippets directly in the browser.

---

## Real-world use
- `const`/`let` and arrow functions are the base syntax of every modern JavaScript file.
- Array methods (`map`/`filter`/`reduce`) are how you process data returned from an API.
- The template string is how you build HTML from data.
- These three combine in the next chapter to render dynamic lists onto the interface.

## Self-check checklist
- [ ] Know when to use `const` and when to use `let`; understand why a `const arr` can still `push`.
- [ ] Write arrow functions in three forms (0/1/multiple parameters) and remember the `{}` needs `return` pitfall.
- [ ] Distinguish `map` (new array) from `forEach` (undefined).
- [ ] Use `filter().map()` chaining to process an array of objects.
- [ ] Build an HTML string with the template string `${}`.

Next: [04_DOM_and_Event.md](04_DOM_and_Event.md) — use JavaScript to control the page and respond to users.
