import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import type { Todo, TodoDraft } from './types';
import { loadTodos, saveTodos } from './storage';

type State = {
  todos: Todo[];
};

type Action =
  | { type: 'hydrate'; todos: Todo[] }
  | { type: 'add'; draft: TodoDraft }
  | { type: 'update'; id: string; patch: Partial<TodoDraft> }
  | { type: 'toggleComplete'; id: string }
  | { type: 'remove'; id: string };

function uid() {
  // 足够用于本地 todo；不引入额外依赖
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'hydrate':
      return { todos: action.todos };
    case 'add': {
      const now = Date.now();
      const next: Todo = {
        id: uid(),
        title: action.draft.title.trim(),
        content: action.draft.content.trim(),
        category: action.draft.category,
        priority: action.draft.priority,
        createdAt: now,
        dueAt: action.draft.dueAt,
        completedAt: undefined,
      };
      return { todos: [next, ...state.todos] };
    }
    case 'update': {
      const todos = state.todos.map((t) => {
        if (t.id !== action.id) return t;
        return {
          ...t,
          ...action.patch,
          title: action.patch.title !== undefined ? action.patch.title.trim() : t.title,
          content: action.patch.content !== undefined ? action.patch.content.trim() : t.content,
        };
      });
      return { todos };
    }
    case 'toggleComplete': {
      const now = Date.now();
      const todos = state.todos.map((t) => {
        if (t.id !== action.id) return t;
        return { ...t, completedAt: t.completedAt ? undefined : now };
      });
      return { todos };
    }
    case 'remove':
      return { todos: state.todos.filter((t) => t.id !== action.id) };
    default:
      return state;
  }
}

type TodosApi = {
  todos: Todo[];
  addTodo: (draft: TodoDraft) => void;
  updateTodo: (id: string, patch: Partial<TodoDraft>) => void;
  toggleComplete: (id: string) => void;
  removeTodo: (id: string) => void;
};

const TodosContext = createContext<TodosApi | null>(null);

export function TodosProvider(props: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { todos: [] });

  useEffect(() => {
    dispatch({ type: 'hydrate', todos: loadTodos() });
  }, []);

  useEffect(() => {
    saveTodos(state.todos);
  }, [state.todos]);

  const api = useMemo<TodosApi>(() => {
    return {
      todos: state.todos,
      addTodo: (draft) => dispatch({ type: 'add', draft }),
      updateTodo: (id, patch) => dispatch({ type: 'update', id, patch }),
      toggleComplete: (id) => dispatch({ type: 'toggleComplete', id }),
      removeTodo: (id) => dispatch({ type: 'remove', id }),
    };
  }, [state.todos]);

  return <TodosContext.Provider value={api}>{props.children}</TodosContext.Provider>;
}

export function useTodos() {
  const ctx = useContext(TodosContext);
  if (!ctx) throw new Error('useTodos must be used within TodosProvider');
  return ctx;
}

