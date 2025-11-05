import * as React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Divider } from "@mui/material";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Todo from "./Todo";
import TextField from "@mui/material/TextField";
import { v4 as uuidv4 } from "uuid";
import { useState, useContext, useEffect, useMemo } from "react";
import { useToast } from "../Context/ToastContext";
import { useReducer } from "react";
import TodoReducer from "../Reduceres/TodoReducer";

// Import Dialog
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import { useTodos } from "../Context/TodosContext";

export default function TodoList() {
  // { USEREDUCER }
  let { todos, dispatch } = useTodos();

  // { ==USEREDUCER== }

  const [titleInput, setTitleInput] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [UpdateOpen, setUpdateOpen] = useState(false);
  const [idDialog, setIdDialog] = useState({ idDelete: "", idUpdate: "" });

  const [todo, setTodo] = useState({});

  useEffect(() => {
    dispatch({ type: "get" });
  }, []);

  // { Toast Context }

  let { showHideToast } = useToast();

  // { == Toast Context == }

  // Added Todo
  function handelAddClick() {
    dispatch({ type: "added", payload: { newTitle: titleInput } });

    setTitleInput("");
    showHideToast("تم اضافة المهمة بنجاح");
  }

  // ============= Added Todo ==================

  const compleated = useMemo(() => {
    return todos.filter((item) => item.isCompleated);
  }, [todos]);

  const nonCompleated = useMemo(() => {
    return todos.filter((item) => !item.isCompleated);
  }, [todos]);

  let todosToRender = todos;

  const [toggel, setToggel] = useState("all");

  if (toggel == "compleated") {
    todosToRender = compleated;
  } else if (toggel == "nonCompleated") {
    todosToRender = nonCompleated;
  } else {
    todosToRender = todos;
  }

  ////////////////////////////////////////////////
  // =============={ Handelrs Dialog }================
  // { Handelrs Dialog Deleted }

  function closeDeleteDialog() {
    setDeleteOpen(false);
  }

  function handelOpenDialog(todo) {
    setDeleteOpen(true);
    setTodo(todo);
    setIdDialog({ ...idDialog, idDelete: todo.id });
  }

  function handelDeleted() {
    dispatch({
      type: "deleted",
      payload: {
        id: idDialog.idDelete,
      },
    });
    setDeleteOpen(false);
    showHideToast("تم حذف المهمة بنجاح");
  }

  //  {== Handelrs Dialog Deleted ==}

  // { Handelrs Dialog Updated }
  function closeUpdateDialog() {
    setUpdateOpen(false);
  }

  function openUpdateDialog(todo) {
    setUpdateOpen(true);
    setIdDialog({ ...idDialog, idUpdate: todo.id });
    setTodo(todo);
  }

  // Edite Todo
  function handelEdited() {
    dispatch({
      type: "edited",
      payload: {
        id: idDialog.idUpdate,
        title: todo.title,
        details: todo.details,
      },
    });
    setUpdateOpen(false);
    showHideToast("تم تعديل المهمة بنجاح");
  }
  //  {== Handelrs Dialog Updated ==}

  //  {============ Handelrs Dialog ================}

  const todosJsx = todosToRender.map((item) => (
    <Todo
      key={item.id}
      todo={item}
      handelOpenDialog={handelOpenDialog}
      openUpdateDialog={openUpdateDialog}
    />
  ));
  return (
    <>
      {/* Delete Dialog */}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={closeDeleteDialog}
        open={deleteOpen}
        slots={{
          transition: Slide,
        }}
        keepMounted
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle>{"هل انت متاكد من رغبتك في حذف المهمة؟"}</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-slide-description">
            لا يمكنك التراجع عن الحذف بعد اتمامه
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeDeleteDialog}>اغلاق</Button>
          <Button
            onClick={() => {
              handelDeleted();
            }}
          >
            نعم, قم بالحذف
          </Button>
        </DialogActions>
      </Dialog>
      {/*== Delete Dialog ==*/}

      {/* Update Dialog */}
      <Dialog
        style={{ direction: "rtl" }}
        onClose={closeUpdateDialog}
        open={UpdateOpen}
        slots={{
          transition: Slide,
        }}
        keepMounted
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle>{"هل انت متاكد من رغبتك في تعديل المهمة؟"}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            label="العنوان"
            type="text"
            fullWidth
            variant="standard"
            value={todo.title ?? ""}
            onChange={(event) =>
              setTodo({ ...todo, title: event.target.value })
            }
          />

          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            label="التفاصيل"
            type="text"
            fullWidth
            variant="standard"
            value={todo.details ?? ""}
            onChange={(event) =>
              setTodo({ ...todo, details: event.target.value })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={closeUpdateDialog}>اغلاق</Button>
          <Button onClick={handelEdited}>تعديل</Button>
        </DialogActions>
      </Dialog>
      {/*== Update Dialog ==*/}

      <Container maxWidth="sm" style={{ marginTop: "20px" }}>
        <Card
          sx={{ minWidth: 275, padding: "10px" }}
          style={{ maxHeight: "80vh", overflowY: "scroll" }}
        >
          <CardContent>
            <Typography
              variant="h2"
              style={{
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              مهامي
              <Divider />
              {/* Filter BTN */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  "& > *": {
                    m: 1,
                  },
                }}
              >
                <ToggleButtonGroup
                  value={toggel}
                  onChange={(event) => setToggel(event.target.value)}
                  exclusive
                  aria-label="text alignment"
                  style={{ direction: "ltr", marginTop: "30px" }}
                >
                  <ToggleButton
                    value="nonCompleated"
                    style={{ outline: "none" }}
                  >
                    غير المنجز
                  </ToggleButton>
                  <ToggleButton value="compleated" style={{ outline: "none" }}>
                    المنجز
                  </ToggleButton>
                  <ToggleButton value="all" style={{ outline: "none" }}>
                    الكل
                  </ToggleButton>
                </ToggleButtonGroup>
              </Box>
              {/*=========== END Filter BTN ========= */}
            </Typography>
          </CardContent>
          {todosJsx}
          <Box
            component="form"
            sx={{ "& > :not(style)": { m: 1, width: "25ch" } }}
            noValidate
            autoComplete="off"
            display={"flex"}
            justifyContent={"space-between"}
            alignItems={"center"}
            width={"101%"}
          >
            <TextField
              id="outlined-basic"
              label="عنوان المهمة"
              variant="outlined"
              style={{ width: "80%" }}
              value={titleInput}
              onChange={(event) => {
                setTitleInput(event.target.value);
              }}
            />
            <Button
              onClick={() => {
                handelAddClick();
              }}
              variant="contained"
              style={{
                background: "rgb(0 122 109)",
                padding: "16px 0",
                outline: "none",
              }}
              disabled={titleInput.length == 0}
            >
              اضافة
            </Button>
          </Box>
        </Card>
      </Container>
    </>
  );
}
