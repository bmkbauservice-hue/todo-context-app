import { createContext, useContext, useReducer } from "react";

const TodoContext = createContext(null);

const initialState = {
  todos: [
    {
      id: 1,
      title: "React Context API lernen",
      completed: false,
    },
    {
      id: 2,
      title: "To-do-App fertigstellen",
      completed: false,
    },
    {
      id: 3,
      title: "Eine Pause machen",
      completed: true,
    },
  ],
  filter: "all",
};

function todoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        todos: [...state.todos, action.payload],
      };

    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo,
        ),
      };

    case "SET_FILTER":
      return {
        ...state,
        filter: action.payload,
      };

    default:
      return state;
  }
}

export function TodoProvider({ children }) {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  function addTodo(title) {
    dispatch({
      type: "ADD_TODO",
      payload: {
        id: Date.now(),
        title,
        completed: false,
      },
    });
  }

  function toggleTodo(id) {
    dispatch({
      type: "TOGGLE_TODO",
      payload: id,
    });
  }

  function setFilter(filter) {
    dispatch({
      type: "SET_FILTER",
      payload: filter,
    });
  }

  const contextValue = {
    todos: state.todos,
    filter: state.filter,
    addTodo,
    toggleTodo,
    setFilter,
  };

  return (
    <TodoContext.Provider value={contextValue}>
      {children}
    </TodoContext.Provider>
  );
}

// oxlint-disable-next-line react/only-export-components
export function useTodos() {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error(
      "useTodos muss innerhalb des TodoProviders verwendet werden.",
    );
  }

  return context;
}