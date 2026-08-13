import { useState } from "react";
import Nav from "./components/Nav.jsx";
import AddToDo from "./components/AddToDo.jsx";
import FilterComponent from "./components/FilterComponent.jsx";
import ToDoList from "./components/ToDoList.jsx";

function App() {
  const [isDark, setIsDark] = useState(false);

  function toggleDark() {
    setIsDark((currentMode) => !currentMode);
  }

  return (
    <div className={isDark ? "app dark" : "app"}>
      <Nav isDark={isDark} toggleDark={toggleDark} />

      <main className="todo-container">
        <h1>Meine To-do-Liste</h1>

        <AddToDo />
        <FilterComponent />
        <ToDoList />
      </main>
    </div>
  );
}

export default App;