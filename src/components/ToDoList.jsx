import { useTodos } from "../context/TodoContext.jsx";
import ToDoItem from "./ToDoItem.jsx";

function ToDoList() {
  const { todos, filter } = useTodos();

  const filteredTodos = todos.filter((todo) => {
    if (filter === "open") {
      return !todo.completed;
    }

    if (filter === "completed") {
      return todo.completed;
    }

    return true;
  });

  if (filteredTodos.length === 0) {
    return <p className="empty-message">Keine Aufgaben vorhanden.</p>;
  }

  return (
    <ul className="todo-list">
      {filteredTodos.map((todo) => (
        <ToDoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

export default ToDoList;