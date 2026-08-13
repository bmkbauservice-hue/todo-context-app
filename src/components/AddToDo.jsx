import { useState } from "react";
import { useTodos } from "../context/TodoContext.jsx";

function AddToDo() {
  const [title, setTitle] = useState("");
  const { addTodo } = useTodos();

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return;
    }

    addTodo(trimmedTitle);
    setTitle("");
  }

  return (
    <form className="add-todo" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Neue Aufgabe eingeben"
      />

      <button type="submit">Hinzufügen</button>
    </form>
  );
}

export default AddToDo;