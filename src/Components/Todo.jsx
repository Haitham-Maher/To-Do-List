import Box from "@mui/material/Box";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import CheckIcon from "@mui/icons-material/Check";
import { Grid, IconButton } from "@mui/material";
import { useToast } from "../Context/ToastContext";
import { useTodos } from "../Context/TodosContext";

export default function Todo({ todo, handelOpenDialog, openUpdateDialog }) {
  // {Use Hooks}
  // {Use Context}
  let { todos, dispatch } = useTodos();

  let { showHideToast } = useToast();
  // {== Use Context ==}

  // {== Use Hooks ==}

  // Is Compleated Todo
  function handelComleted() {
    dispatch({ type: "is compleated", payload: { id: todo.id } });

    !todo.isCompleated
      ? showHideToast("تمت الإضافة إلى المنجزة")
      : showHideToast("تمت الإزالة من المنجزة");
  }

  // {=== Is Compleated Todo ===}

  // {=== Delete Todo ===}

  function handelDeleteDialog() {
    handelOpenDialog(todo);
  }

  function openUpdateDialogTodo() {
    openUpdateDialog(todo);
  }

  return (
    <>
      <Box
        component="section"
        className="todoCard"
        sx={{
          padding: "5px 15px",
          bgcolor: "red",
          background: "#195d5b",
          color: "#fff",
        }}
      >
        <Grid container alignItems="center" justifyContent="space-between">
          <Grid item xs={8}>
            <h3
              style={{
                textDecoration: todo?.isCompleated ? "line-through" : "none",
              }}
            >
              {todo.title}
            </h3>
            <p
              style={{
                opacity: ".7",
                textDecoration: todo?.isCompleated ? "line-through" : "none",
              }}
            >
              {todo.details}
            </p>
          </Grid>

          <Grid item xs={4} className="list-icon">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "10px",
              }}
            >
              {/* Check Icon */}
              <IconButton
                className="iconBtn"
                onClick={() => {
                  handelComleted();
                }}
                style={{
                  color: todo.isCompleated ? "#fff" : "#8bc34a",
                  background: todo.isCompleated ? "#8bc34a" : "#fff",
                  border: "1.5px solid #8bc34a",
                  outline: "none",
                }}
              >
                <CheckIcon />
              </IconButton>

              {/* Edite Icon */}
              <IconButton
                className="iconBtn"
                onClick={openUpdateDialogTodo}
                style={{
                  color: "#1769aa",
                  background: "#fff",
                  border: "1.5px solid #1769aa",
                  outline: "none",
                }}
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>

              {/* Delete Icon */}
              <IconButton
                onClick={handelDeleteDialog}
                className="iconBtn"
                style={{
                  color: "#b23c17",
                  background: "#fff",
                  border: "solid #b23c17 1.5px",
                  outline: "none",
                }}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>
            </div>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}
