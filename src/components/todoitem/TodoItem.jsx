import React, { useState, useEffect } from "react";
import AddTodo from "../addtodo/AddTodo";
import TodoList from "../todolist/TodoList";
import styles from "./TodoItem.module.css";

const TodoItem = () => {
  const [todoList, setTodoList] = useState(() => {
    const storedTodos = localStorage.getItem("todos");
    return storedTodos ? JSON.parse(storedTodos) : [];
  });
  const [editingTodo, setEditingTodo] = useState(null);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList));
  }, [todoList]);

  let displayedTodos = [...todoList];

  if (filter === "completed") {
    displayedTodos = displayedTodos.filter((todo) => todo.status);
  } else if (filter === "uncompleted") {
    displayedTodos = displayedTodos.filter((todo) => !todo.status);
  }

  

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Todo App</h1>

      <AddTodo
        setTodoList={setTodoList}
        editingTodo={editingTodo}
        setEditingTodo={setEditingTodo}
        todoList={todoList}
      />

      <div className={styles.controls}>
        

        <select onChange={(e) => setFilter(e.target.value)} value={filter}>
          <option value="">Filter by</option>
          <option value="completed">Completed</option>
          <option value="uncompleted">Uncompleted</option>
        </select>
      </div>

      {displayedTodos.length === 0 ? (
        <h3 className={styles.noTodo}>No todo is Available</h3>
      ) : (
        displayedTodos.map((item) => (
          <TodoList
            key={item.id}
            item={item}
            todoList={todoList}
            setTodoList={setTodoList}
            setEditingTodo={setEditingTodo}
          />
        ))
      )}
    </div>
  );
};

export default TodoItem;
