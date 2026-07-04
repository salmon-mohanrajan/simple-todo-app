import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
const [todos, setTodos] = useState([]);


  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white w-[500px] p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">
          Todo App
        </h1>

        <TodoForm
    todos={todos}
    setTodos={setTodos}
/>

<TodoList
    todos={todos}
    setTodos={setTodos}
/>
      </div>
    </div>
  );
}

export default App;