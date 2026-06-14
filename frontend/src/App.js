import { useEffect, useState } from "react";
import {
  Button,
  Container,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Typography,
  
  
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

import "./App.css";
import TodoDrawer from "./components/TodoDrawer";
import { getTodos, createTodo, updateTodo, deleteTodo, } from "./api.js";

function App() {
  const [todos, setTodos] = useState([]);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [editTodo, setEditTodo] = useState(null);

  const fetchTodos = async () => {
    const res = await getTodos();
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  

  const handleCreate = async (todo) => {
    await createTodo(todo);
    fetchTodos();
  };

  const handleUpdate = async (todo) => {
    await updateTodo(todo.id, todo);
    fetchTodos();
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
    fetchTodos();
  };

  return (
    <Container maxWidth="sm" className="todo-container">
      <Typography variant="h4" className="header">
        Todo List📋
      </Typography>

      <Button
        variant="contained"
        fullWidth
        sx={{ my: 2 }}
        onClick={() => {
          setEditTodo(null);
          setOpenDrawer(true);
        }}
      >
        Add Todo
      </Button>

      <List>
        {todos.map((todo) => (
          <ListItem
            key={todo.id}
            className="todo-item"
            secondaryAction={
              <>
                <IconButton
                  onClick={() => {
                    setEditTodo(todo);
                    setOpenDrawer(true);
                  }}
                >
                  <EditIcon />
                </IconButton>
                <IconButton onClick={() => handleDelete(todo.id)}>
                  <DeleteIcon />
                </IconButton>
              </>
            }
          >
            
            
            <ListItemText
              primary={
                <span
                  className={`todo-title ${todo.completed ? "completed" : ""}`}
                >
                  {todo.title}
                </span>
              }
              secondary={
                <>
                  {todo.description}
                  <br />
                  <strong>
                    {todo.completed ? "✅ " : "❎"}
                  </strong>
                </>
              }
            />
          </ListItem>
        ))}
      </List>

      <TodoDrawer
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
        onSubmit={editTodo ? handleUpdate : handleCreate}
        editTodo={editTodo}
      />
    </Container>
  );
}

export default App;
