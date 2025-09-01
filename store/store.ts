// store/store.ts
"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type TodoStatus = "pending" | "done";

export type Todo = {
  id: string;
  name: string;
  status: TodoStatus;
};

type State = {
  todos: Todo[];
};

type Actions = {
  addTodo: (name: string) => void;
  deleteTodo: (id: string) => void;
  toggleStatus: (id: string) => void;
};

export const useTodoStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      todos: [],
      addTodo: (name) =>
        set((s) => {
          const trimmed = name.trim();
          if (!trimmed) return s;
          return {
            todos: [
              { id: crypto.randomUUID(), name: trimmed, status: "pending" },
              ...s.todos,
            ],
          };
        }),
      deleteTodo: (id) =>
        set((s) => ({ todos: s.todos.filter((t) => t.id !== id) })),
      toggleStatus: (id) =>
        set((s) => ({
          todos: s.todos.map((t) =>
            t.id === id
              ? { ...t, status: t.status === "done" ? "pending" : "done" }
              : t
          ),
        })),
    }),
    {
      // persist key in localStorage — matches your state field name
      name: "todos",
      storage: createJSONStorage(() => localStorage),
      // only store the todos array (not actions)
      partialize: (state) => ({ todos: state.todos }),
      // (optional) bump this if you ever need to migrate data
      version: 1,
    }
  )
);
