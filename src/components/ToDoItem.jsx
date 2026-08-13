import { useTodos } from "../context/TodoContext.jsx";

function ToDoItem({ todo }) {
  const { toggleTodo } = useTodos();

  return (
    <li className={todo.completed ? "todo-item completed" : "todo-item"}>
      <span>{todo.title}</span>

      <button type="button" onClick={() => toggleTodo(todo.id)}>
        {todo.completed ? "Rückgängig" : "Erledigt"}
      </button>
    </li>
  );
}

export default ToDoItem;