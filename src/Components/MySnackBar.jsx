import * as React from "react";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Slide from "@mui/material/Slide";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";

function SlideTransition(props) {
  return <Slide {...props} direction="up" />;
}

function GrowTransition(props) {
  return <Grow {...props} />;
}

export default function MySnackbar({ open, message }) {
  function handleClick() {
    showHideToast;
  }

  return (
    <div>
      <Snackbar
        open={open}
        // onClose={handleClose}
        // slots={{ transition: state.Transition }}
        message="I love snacks"
        // key={state.Transition.name}
        autoHideDuration={1200}
      >
        <Stack sx={{ width: "100%" }} spacing={2}>
          <Alert style={{ fontSize: "18px" }} severity="success">
            {message}
          </Alert>
        </Stack>
      </Snackbar>
    </div>
  );
}
