import React, { useState } from "react";
import { TodoType } from "../types";
import { Box, IconButton, TextField, Paper } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

interface TodoProps {
  todo: TodoType;
  toggleComplete: (todo: TodoType) => void;
  handleDelete: (id: string) => void;
  handleEdit: (todo: TodoType, newTitle: string) => void;
}

export default function Todo({
  todo,
  toggleComplete,
  handleDelete,
  handleEdit,
}: TodoProps) {
  const [newTitle, setNewTitle] = useState(todo.title);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!todo.completed) {
      setNewTitle(e.target.value);
    }
  };

  return (
    <Paper
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        p: 2,
        mt: 2,
        boxShadow: 2,
      }}
    >
     <TextField
  value={newTitle}
  onChange={handleChange}
  variant="standard"
  InputProps={{
    disableUnderline: true, // underline കളയാൻ
    style: {
      textDecoration: todo.completed ? "line-through" : "none",
      fontSize: "1.2rem",
      cursor: "pointer",
      width: "50%",
      border: "none",
      outline: "none",
      backgroundColor: "transparent",
      fontFamily: "Poppins, sans-serif",
      fontWeight: 500,
    },
  }}
/>

      <Box>
        <IconButton color="success" onClick={() => toggleComplete(todo)}>
          <CheckCircleIcon />
        </IconButton>
        <IconButton color="info" onClick={() => handleEdit(todo, newTitle)}>
          <EditIcon />
        </IconButton>
        <IconButton color="error" onClick={() => handleDelete(todo.id)}>
          <DeleteIcon />
        </IconButton>
      </Box>
    </Paper>
  );
}
