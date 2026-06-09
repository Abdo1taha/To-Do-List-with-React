import CardContent from "@mui/material/CardContent";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import { useTodosDispatch} from "../contexts/todosContext";
// import { TodosContext } from "../contexts/todosContext";
import { useToast } from "../contexts/SnackbarContext";
// import { useState } from "react";
 

// //////////////////////////////////////////
export default function Todos({ todo, showDelete, showUpdate }) {
   
  // const { todos, setTodos } = useContext(TodosContext);
  // const { todos, dispatch } = useTodos();
  	// const todos = useTodos();
    const dispatch = useTodosDispatch();


  const { showHideToast } = useToast();
  function handelCheackClick() {
  dispatch({ type: "toggledCompleted", payload:todo });
  showHideToast("تم التعديل بنجاح");
  }
  function handelDeleteClick() {
    showDelete(todo);
  }
  function handelUpdateClick() {
    showUpdate(todo);
  }



  return (
    <>
    
      {/* /////////////////////////////////////////////////// */}
      <Card
        className="todoCard"
        sx={{ minWidth: 275, marginTop: 5, backgroundColor: "#0963f4" }}
      >
        <CardContent>
          {/* icons */}
          <Grid container spacing={2}>
            <Grid size={8}>
              <Typography
                variant="h5"
                sx={{ textAlign: "right", color: "white" }}
                style={{
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>
              <Typography
                variant="h6"
                sx={{ textAlign: "right", color: "white" }}
              >
                {todo.details}
              </Typography>
            </Grid>
            <Grid
              size={4}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              {/* chaek icon  */}
              <IconButton
                onClick={() => {
                  handelCheackClick();
                }}
                className="iconButton"
                aria-label="delete"
                style={{
                  backgroundColor: todo.isCompleted ? "#63f409" : "white",
                  color: todo.isCompleted ? "white" : "#63f409",
                  border: "1px solid #63f409",
                }}
              >
                <CheckIcon />
              </IconButton>
              {/*end chaek icon  */}

              <IconButton
                onClick={handelUpdateClick}
                className="iconButton"
                aria-label="delete"
                style={{
                  backgroundColor: "white",
                  color: "#1769aa",
                  border: "1px solid #1769aa",
                }}
              >
                <EditIcon />
              </IconButton>
              <IconButton
                className="iconButton"
                aria-label="delete"
                style={{
                  backgroundColor: "white",
                  color: "#b23c17",
                  border: "1px solid #b23c17",
                }}
                onClick={handelDeleteClick}
              >
                <DeleteIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}


