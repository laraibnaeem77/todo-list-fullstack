import {
  Drawer,
  TextField,
  Button,
  Box,
  Typography,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { useEffect, useState } from "react";

const TodoDrawer = ({ open, onClose, onSubmit, editTodo }) => {
  const [todo, setTodo] = useState({
    title: "",
    description: "",
    completed: false,
  });

  useEffect(() => {
    if (editTodo) {
      setTodo(editTodo);
    } else {
      setTodo({ title: "", description: "", completed: false });
    }
  }, [editTodo]);

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setTodo({ ...todo, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = () => {
    onSubmit(todo);
    onClose();
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box
        sx={{
          width: 320,
          p: 3,
          backgroundColor: "#f9fafb",
          height: "100%",
        }}
      >
        <Typography variant="h6" mb={2}>
          {editTodo ? "Update Todo" : "Create Todo"}
        </Typography>

        <TextField
          label="Title"
          name="title"
          fullWidth
          margin="normal"
          value={todo.title}
          onChange={handleChange}
        />

        <TextField
          label="Description"
          name="description"
          fullWidth
          margin="normal"
          value={todo.description}
          onChange={handleChange}
        />

        <FormControlLabel
          control={
            <Checkbox
              name="completed"
              checked={todo.completed}
              onChange={handleChange}
            />
          }
          label="Completed"
        />

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          onClick={handleSubmit}
        >
          {editTodo ? "Update" : "Create"}
        </Button>
      </Box>
    </Drawer>
  );
};

export default TodoDrawer;
