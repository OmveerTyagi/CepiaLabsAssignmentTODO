import React, { useState, useEffect } from "react";
import styles from "./AddTodo.module.css";

const AddTodo = ({ setTodoList, editingTodo, setEditingTodo, todoList }) => {
  const [newTodo, setNewTodo] = useState("");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (editingTodo) {
      setNewTodo(editingTodo.todo);
      setDueDate(editingTodo.dueDate);
    } else {
      setNewTodo("");
      setDueDate("");
    }
  }, [editingTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    let finalDueDate = dueDate;
    if (!dueDate) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      finalDueDate = tomorrow.toISOString().split("T")[0];
    }

    if (editingTodo) {
      setTodoList(
        todoList.map((todo) =>
          todo.id === editingTodo.id
            ? { ...todo, todo: newTodo, dueDate: finalDueDate }
            : todo
        )
      );
      setEditingTodo(null);
    } else {
      const todoItem = {
        id: Date.now(),
        todo: newTodo,
        status: false,
        createdAt: new Date().toLocaleString(),
        dueDate: finalDueDate,
      };
      setTodoList((prev) => [...prev, todoItem]);
    }

    setNewTodo("");
    setDueDate("");
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formContainer}>
      <input
        type="text"
        placeholder="Add TODO"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        className={styles.inputTodo}
      />

      <div className={styles.row}>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className={styles.inputDate}
        />
        <button type="submit" className={styles.button}>
          {editingTodo ? "Save" : "Add"}
        </button>
      </div>
    </form>
  );
};

export default AddTodo;
