// components/TodoList.tsx
"use client";

import { FormEvent, useState } from "react";
import { useTodoStore } from "@/store/store";

export default function TodoList() {
  const [name, setName] = useState("");
  const todos = useTodoStore((s) => s.todos);
  const addTodo = useTodoStore((s) => s.addTodo);
  const deleteTodo = useTodoStore((s) => s.deleteTodo);
  const toggleStatus = useTodoStore((s) => s.toggleStatus);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addTodo(name);
    setName("");
  };

  return (
    <section className="space-y-6">
      {/* Input + Button */}
      <form onSubmit={onSubmit} className="flex gap-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add a task..."
          className="flex-1 rounded-md bg-gray-800/70 text-white px-4 py-3 text-base shadow-sm outline-none 
                     placeholder-gray-400 focus:ring-2 focus:ring-cyan-400"
        />
        <button
          type="submit"
          className="rounded-md bg-cyan-500 px-4 py-3 text-sm font-medium text-white 
                     hover:bg-cyan-400 active:scale-95 transition shadow-md"
        >
          Add
        </button>
      </form>

      {/* Todo List */}
      <ul className="rounded-lg border border-gray-700 bg-gray-900/60 shadow-lg divide-y divide-gray-700">
        {todos.length === 0 ? (
          <li className="p-5 text-center text-sm text-gray-400">No todos yet.</li>
        ) : (
          todos.map((t) => (
            <li
              key={t.id}
              className="flex items-center gap-4 p-4 hover:bg-gray-800/70 transition"
            >
              {/* Toggle */}
              <button
                onClick={() => toggleStatus(t.id)}
                aria-label="Toggle status"
                className={`grid h-7 w-7 place-items-center rounded-full border-2 text-white text-sm font-bold shadow 
                  ${
                    t.status === "done"
                      ? "bg-emerald-500 border-emerald-500 hover:bg-emerald-400"
                      : "border-gray-500 hover:border-cyan-400"
                  }`}
              >
                {t.status === "done" ? "✓" : ""}
              </button>

              {/* Todo text */}
              <span
                className={`flex-1 text-xl font-medium tracking-wide ${
                  t.status === "done"
                    ? "line-through text-gray-500"
                    : "text-gray-100"
                }`}
              >
                {t.name}
              </span>

              {/* Status */}
              <span
                className={`text-xs font-semibold uppercase tracking-wide px-2 py-1 rounded-md shadow 
                  ${
                    t.status === "done"
                      ? "bg-emerald-600 text-white"
                      : "bg-violet-600 text-white"
                  }`}
              >
                {t.status}
              </span>

              {/* Delete */}
              <button
                onClick={() => deleteTodo(t.id)}
                className="ml-3 rounded-md bg-red-500 px-3 py-2 text-xs font-semibold text-white 
                           hover:bg-red-400 active:scale-95 transition shadow"
              >
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
    </section>
  );
}
