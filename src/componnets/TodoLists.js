import * as React from "react";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import CardContent from "@mui/material/CardContent";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Todos from "./Todos";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState, useEffect, useMemo } from "react";
import { useToast } from "../contexts/SnackbarContext";
// import TodosReducer from "../reducers/todosReducer";
//  uuidv4();
import { useTodos,useTodosDispatch } from "../contexts/todosContext";

// Comments removed for clarity
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";


export default function TodoList() {
  // const { todos, dispatch } = useContext(TodosContext);
  // const { todos2, setTodos } = useContext(TodosContext);
  // const { todos, dispatch } = useTodos();
  	const todos = useTodos();
    const dispatch = useTodosDispatch();
 
// const [todos, dispatch] = useReducer(TodosReducer, []);
  const [titleInput, setTitleInput] = useState("");  
  const [displayTodosType, setDisplayTodosType] = useState("all");
  // state variables
  const [showDeleteDealog, setShowDeleteDialog] = useState(false);
  const [dialogTodo, setDialogTodo] = useState({
    title: "",
    details: "",
  });
  const [showUpdateDealog, setShowUpdateDialog] = useState(false);
  const { showHideToast } = useToast();
 

  // useMemo variables
  const completedTodosJsx = useMemo(() => {
    return todos.filter((t) => {
      return t.isCompleted;
    });
  }, [todos]);
  const notCompletedTodosJsx = useMemo(() => {
    return todos.filter((t) => {
      return !t.isCompleted;
    });
  }, [todos]);
  // end////////////////////////////////////
  let todosToBeRendered = todos;
  if (displayTodosType === "completed") {
    todosToBeRendered = completedTodosJsx;
  } else if (displayTodosType === "non-completed") {
    todosToBeRendered = notCompletedTodosJsx;
  } else {
    todosToBeRendered = todos;
  }

 useEffect(() => {
    dispatch({ type: "get" });
 }, []);

  function changeDisplayType(e) {
    setDisplayTodosType(e.target.value);
  }
  // Handler functions
  function handelAddClick() {
    dispatch({ type: "added", payload: { newTitle: titleInput } });
    setTitleInput("");
    showHideToast("تمت الاضافة بنجاح");
  }
  function openDeleteDialog(todo) {
    setDialogTodo(todo);
    setShowDeleteDialog(true);
  }
  function openUpdateDialog(todo) {
    setDialogTodo(todo);
    setShowUpdateDialog(true);
  }
  function handelClose() {
    setShowDeleteDialog(false);
  }
  function handelDeleteConfirm() {
    dispatch({ type: "deleted", payload: { id: dialogTodo.id } });
    setShowDeleteDialog(false);
    showHideToast("تم الحذف بنجاح");
  }
  function handelUpdateClose() {
    setShowUpdateDialog(false);
  }
  
  function handelUpdateConfirm() {
    dispatch({ type: "updated", payload: dialogTodo});
      setShowUpdateDialog(false);
      showHideToast("تم التعديل بنجاح");
    }
  const todosJsx = todosToBeRendered.map((t) => {
    return <Todos todo={t} key={t.id} showDelete={openDeleteDialog} showUpdate={openUpdateDialog} />;
  });

  return (
    <>
      {/* update dialog */}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={handelUpdateClose}
        open={showUpdateDealog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">{"  تعديل المهمة"}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="عنوان المهمة"
            fullWidth
            variant="standard"
            value={dialogTodo.title}
            onChange={(e) => {
              setDialogTodo({ ...dialogTodo, title: e.target.value });
            }}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="التفاصيل"
            fullWidth
            variant="standard"
            value={dialogTodo.details}
            onChange={(e) => {
              setDialogTodo({ ...dialogTodo, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handelUpdateClose}>
            اغلاق
          </Button>
          <Button onClick={handelUpdateConfirm}>تاكيد</Button>
        </DialogActions>
      </Dialog>
      {/* end update dialog */}

      {/* delete dialog */}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={handelClose}
        open={showDeleteDealog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          {" هل انت متاكد من حذف هذه المهمة؟"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            سيتم الحذف نهائيا
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handelClose}>
            اغلاق
          </Button>
          <Button onClick={handelDeleteConfirm}>نعم</Button>
        </DialogActions>
      </Dialog>
      {/* end delete dialog */}

      <Container maxWidth="sm">
        <Card
          sx={{ minWidth: 275 }}
          style={{ overflow: "scroll", height: "80vh" }}
        >
          <CardContent>
            <Typography variant="h2">مهامى</Typography>
            <Divider />
            <ToggleButtonGroup
              style={{ direction: "ltr", marginTop: "30px" }}
              value={displayTodosType}
              exclusive
              onChange={changeDisplayType}
              aria-label="text alignment"
            >
              <ToggleButton value="non-completed">غير المنجز</ToggleButton>
              <ToggleButton value="completed">منجز</ToggleButton>
              <ToggleButton value="all">الكل</ToggleButton>
            </ToggleButtonGroup>
            {todosJsx}
            <Grid container spacing={2} sx={{ marginTop: 5 }}>
              <Grid size={8}>
                <TextField
                  style={{ width: "100%" }}
                  id="outlined-basic"
                  label="عنوان المهمه"
                  variant="outlined"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                />
              </Grid>
              <Grid size={4} style={{ backgroundColor: "red" }}>
                <Button
                  variant="contained"
                  style={{ width: "100%", height: "100%" }}
                  onClick={() => {
                    handelAddClick();
                  }}
                  disabled={titleInput.length === 0}
                >
                  اضافه
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
