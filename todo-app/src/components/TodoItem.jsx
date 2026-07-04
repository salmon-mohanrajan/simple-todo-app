function TodoItem({ todo, todos, setTodos }) {

const deleteTodo = () => {

    const updatedTodos = todos.filter(
    (item) => item.id !== todo.id
    );

    setTodos(updatedTodos);
};

return (
    <div className="flex justify-between items-center bg-gray-100 p-3 rounded-lg mb-3">

    <span>{todo.text}</span>

    <button
        onClick={deleteTodo}
        className="bg-red-500 text-white px-3 py-1 rounded"
    >
        Delete
    </button>

    </div>
);
}

export default TodoItem;