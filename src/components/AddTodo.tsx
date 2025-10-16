import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { Box, Button, TextField, Paper } from "@mui/material";

export default function AddTodo() {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim() === "") {
      alert("Please enter a todo.");
      return;
    }

    try {
      await addDoc(collection(db, "todos"), {
        title,
        completed: false,
        createdAt: new Date(),
      });
      setTitle("");
      alert("Todo added successfully ✅");
    } catch (error) {
      console.error("Error adding todo:", error);
      alert("Error adding todo ❌");
    }
  };

  return (
    
    <Paper
      elevation={4}
      sx={{
        maxWidth: 500,
        mx: "auto",
        p: 3,
        mt: 5,
        borderRadius: 2,
    
      }}
    >
      <Box component="form" onSubmit={handleSubmit} >
        <TextField
          fullWidth
          label="Enter Todo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          
          sx={{ mb: 2 }}
        />
        <Box textAlign="center">
          <Button
            variant="contained"
            color="primary"
            type="submit"
            sx={{ px: 4, py: 1.5, fontWeight: "bold" }}
          >
            Add
          </Button>
        </Box>
      </Box>
    </Paper>
  );
}
