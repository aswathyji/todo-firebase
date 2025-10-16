import React from "react";
import { Typography } from "@mui/material";

export default function Title() {
  return (
    <Typography
      variant="h3"
      align="center"
      sx={{ mt: 4, fontWeight: "bold", color: "#3a3a3a", fontFamily: "Poppins" }}
    >
      Todo App
    </Typography>
  );
}
