# 📝 Zustand Todo Store – Full Notes (Easy to Understand)

This guide explains how the **Todo store** works in a Next.js project using **Zustand**.  
It is written in simple words so you can quickly read it anytime and refresh your knowledge.

---

## 1. Why we add `"use client"`
- In Next.js (App Router), files are **server components by default**.  
- `localStorage` only exists in the **browser**, not on the server.  
- If we try to use `localStorage` on the server, it will crash.  
- That’s why we add `"use client"` at the very top of the store file.  
- This tells Next.js: “This file must only run in the browser.”

👉 **Think:** Anything that touches browser APIs (like `window`, `document`, `localStorage`) must be **client-only**.

---

## 2. The Imports
- `create` → the main function from Zustand. It makes a store for us.  
- `persist` → a helper from Zustand that **saves state to storage** (like `localStorage`) and loads it back.  
- `createJSONStorage` → makes it easy to store things as JSON automatically (no need to manually use `JSON.stringify` and `JSON.parse`).

👉 **Think:** These three together = small, clean, and powerful. No heavy libraries needed.

---

## 3. Defining Types
- **`TodoStatus`** → only allows `"pending"` or `"done"`.  
  This avoids mistakes like writing `"pendng"` by accident.  
- **`Todo`** → describes one task. It has:
  - `id`: a unique identifier.  
  - `name`: the task text.  
  - `status`: either `"pending"` or `"done"`.  
- **`State`** → describes the data inside the store. For us, it’s just a list of todos.  
- **`Actions`** → the functions that change the state (`add`, `delete`, `toggle`).  

👉 **Think:** Types = rules of the game. They make sure the store always has the right shape.

---

## 4. Creating the Store
- We use `create<State & Actions>()` to make the store.  
- We wrap it with `persist` so it automatically saves todos to localStorage.  
- The result is a hook: `useTodoStore`.  
- Anywhere in the app, we call this hook to read or update todos.

👉 **Think:** One single hook = our global state API. Components don’t care how it’s built.

---

## 5. The Initial State
- We start with an empty array: `todos: []`.  
- When the app runs, `persist` will check localStorage.  
  - If it finds saved todos, it replaces the empty list.  
  - If not, the empty list stays.  

👉 **Think:** Always give a safe starting point. Persistence will fill it later.

---

## 6. The Actions (How we change state)
### `addTodo(name)`
- Trims the input text so no extra spaces.  
- If the text is empty, do nothing.  
- Uses `crypto.randomUUID()` → built-in way to generate unique IDs.  
- Adds the new todo at the top of the list (so user sees it right away).

👉 **Think:** Only add clean, valid todos. Put them where users expect.

---

### `deleteTodo(id)`
- Loops through todos and removes the one with the matching ID.  
- Uses `filter`, which returns a **new array** (important for immutability).

👉 **Think:** Never modify the old array directly. Always return a new one.

---

### `toggleStatus(id)`
- Finds the todo with the given ID.  
- If it’s `"pending"`, change it to `"done"`.  
- If it’s `"done"`, change it back to `"pending"`.  
- Uses `map` to create a new updated list.

👉 **Think:** Toggle means flip the state. Again, always return new arrays.

---

## 7. Persistence Settings
We give `persist` some options:

- **`name: "todos"`**  
  - Key used in localStorage.  
  - Data will be saved under `localStorage["todos"]`.  

- **`storage: createJSONStorage(() => localStorage)`**  
  - Tells persist to use localStorage.  
  - Automatically handles JSON conversion.  

- **`partialize: (state) => ({ todos: state.todos })`**  
  - Save only the todos array.  
  - Do not save actions (functions).  

- **`version: 1`**  
  - Marks schema version.  
  - If we change structure in the future, we can migrate easily.

👉 **Think:** Store only what is needed. Keep data small and clean.

---

## 8. How Data Looks in LocalStorage
If you open browser DevTools → Application → LocalStorage, you’ll see:

```json
{
  "state": {
    "todos": [
      { "id": "1234...", "name": "Write docs", "status": "pending" },
      { "id": "5678...", "name": "Fix UI", "status": "done" }
    ]
  },
  "version": 1
}
