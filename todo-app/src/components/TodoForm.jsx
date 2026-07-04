import { useState } from "react";

function TodoForm({ todos, setTodos }) {

    const [text, setText] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!text.trim()) return;

        const newTodo = {
        id: Date.now(),
        text,
        };

        setTodos([...todos, newTodo]);

        setText("");
    };

return (
    <form
    onSubmit={handleSubmit}
    className="flex gap-3 mb-5"
    >

    <input
        value={text}
        onChange={(e)=>setText(e.target.value)}
        type="text"
        placeholder="Enter task..."
        className="flex-1 border rounded-lg px-4 py-2"
    />

    <button className="bg-blue-500 text-white px-5 rounded-lg">
        Add
    </button>

    </form>
);
}

export default TodoForm;