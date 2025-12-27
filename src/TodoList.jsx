import { toast } from 'kitzo';
import React, { useEffect, useState } from 'react';

const TodoList = () => {
  const [todos, setTodos] = useState(() => {
    const saveTodo = localStorage.getItem('todo-list');
    return saveTodo ? JSON.parse(saveTodo) : [];
  });

  useEffect(() => {
    localStorage.setItem('todo-list', JSON.stringify(todos));
  }, [todos]);

  const handleTodoList = (e) => {
    e.preventDefault();
    const newTodo = e.target.todo.value;
    if (newTodo === '') {
      return toast.error('Add your task...');
    }
    setTodos([ newTodo, ...todos]);
     toast.success("Added successfully!")

    e.target.reset();
  };

  const handleDelete = (index) => {
    const deleteTodo = todos.filter((_, i) => i !== index);
    setTodos(deleteTodo);
    toast.success("Removed successfully!")
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div>
        
      </div>
      <div className="bg-white max-w-[500px] w-full p-5 rounded-md ">
        <h1 className="text-3xl text-gray-400 text-center font-bold py-5">To-Do List</h1>

        <form onSubmit={handleTodoList} className="relative">
          <input type="text" name="todo" placeholder="Add your task..." className="border border-gray-300 rounded-full  px-4 py-2 focus:outline-none focus:border-[#ff5843]  focus:ring-1 pr-24 focus:ring-[#ff5843] transition w-full " />
          <button className="bg-[#ff5843] text-white px-7 top-[1px] py-2 rounded-full absolute right-0 font-medium">ADD</button>
        </form>
        <ul className="mt-5 px-2 space-y-4">
          {todos.map((todo, index) => (
            <li key={index} className="flex justify-between items-center bg-gray-50 px-4 py-3 rounded-xl shadow-sm  transition gap-2 ">
              <div className="flex items-center gap-7">
                <span
                  className=" px-4  w-10 h-10  flex items-center justify-center rounded-full text-sm font-bold  text-orange-600  bg-amber-100"
                >
                  {index + 1}
                </span>
                <span className="text-gray-700">{todo}</span>
              </div>
              <button onClick={() => handleDelete(index)} className="text-red-500 hover:text-red-700 font-bold transition">
                ✕
              </button>
            </li>
          ))}
        </ul>
        {todos.length === 0 && <p className="text-center text-gray-400 mt-6">No tasks yet 🚀</p>}
      </div>
    </div>
  );
};

export default TodoList;
