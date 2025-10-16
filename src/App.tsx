import React, { useEffect, useState } from "react";
import { collection, query, onSnapshot, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "./firebase";
import AddTodo from "./components/AddTodo";
import Todo from "./components/Todo";
import Title from "./components/Title";
import { Container } from "@mui/material";
import { TodoType } from "./types";

function App() {
  const [todos, setTodos] = useState<TodoType[]>([]);

 useEffect(() => {
  const q = query(collection(db, "todos"));
  const unsub = onSnapshot(q, (snapshot) => {
    const todosArray: TodoType[] = snapshot.docs.map((docItem) => {
      const data = docItem.data() as Omit<TodoType, "id">; // remove id from type
      return { id: docItem.id, ...data };
    });
    setTodos(todosArray);
  });
  return () => unsub();
}, []);


  const handleEdit = async (todo: TodoType, title: string) => {
    await updateDoc(doc(db, "todos", todo.id), { title });
  };

  const toggleComplete = async (todo: TodoType) => {
    await updateDoc(doc(db, "todos", todo.id), { completed: !todo.completed });
  };

  const handleDelete = async (id: string) => {
    await deleteDoc(doc(db, "todos", id));
  };

  return (
    <Container>
      <Title />
      <AddTodo />
      <div>
        {todos.map((todo) => (
          <Todo
            key={todo.id}
            todo={todo}
            toggleComplete={toggleComplete}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
          />
        ))}
      </div>
    </Container>
  );
}

export default App;
