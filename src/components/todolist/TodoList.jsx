import React from "react";
import styles from "./TodoList.module.css";

const TodoList = ({ item, todoList, setTodoList, setEditingTodo }) => {
  const isOverdue = new Date(item.dueDate) < new Date() && !item.status;

  const handleDelete = () => {
    setTodoList(todoList.filter((todo) => todo.id !== item.id));
  };

  const handleToggleComplete = () => {
    setTodoList(
      todoList.map((todo) =>
        todo.id === item.id ? { ...todo, status: !todo.status } : todo
      )
    );
  };

  const handleEdit = () => {
    setEditingTodo(item);
  };
 
  let cardClass = styles.cardDefault;
  if (item.status) cardClass = styles.cardCompleted;
  else if (isOverdue) cardClass = styles.cardOverdue;

  return (
    <div className={`${styles.card} ${cardClass}`}>
      <div className={styles.topRow}>
        <p>{item.todo}</p>
      </div>

      <div className={styles.bottomRow}>
        <span>Created At: {item.createdAt}</span>
        <span>Due Date: {item.dueDate}</span>
      </div>

      <div className={styles.buttonGroup}>
        {!item.status && (
          <button onClick={handleEdit} className={`${styles.button} ${styles.editButton}`}>
            Edit
          </button>
        )}

        <button
          onClick={handleToggleComplete}
          className={`${styles.button} ${
            item.status ? styles.unmarkButton : styles.completeButton
          }`}
        >
          {item.status ? "Unmark as Completed" : "Mark as Completed"}
        </button>

        <button onClick={handleDelete} className={`${styles.button} ${styles.deleteButton}`}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoList;
