import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import TodoList from "./Components/TodoList";
import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material";
// import { TodosContext } from "./Context/TodosContext";
import { v4 as uuidv4 } from "uuid";
import MySnackbar from "./Components/MySnackBar";
import { ToastProvider } from "./Context/ToastContext";
import TodosProvider from "./Context/TodosContext";
const theme = createTheme({
  typography: {
    fontFamily: ["Alex"],
  },
});

let initialTodos = [
  {
    id: uuidv4(),
    title: "تعلم رياكت ",
    details: "تعلم رياكت هو الطريق السهل الى الفرونت اند ",
    isCompleated: false,
  },
  {
    id: uuidv4(),
    title: "قراءة قران",
    details: "قراءة القران هو النور الذي يبدا به المسلم يومه",
    isCompleated: false,
  },
  {
    id: uuidv4(),
    title: "محاضرة البناء المنهجي",
    details: "طلب العم الشرعي فريضة على كل مسلم ",
    isCompleated: false,
  },
];

function App() {
  const [todos, setTodos] = useState(initialTodos);

  return (
    <>
      <TodosProvider>
        <ToastProvider>
          <ThemeProvider theme={theme}>
            <div
              className="App"
              style={{
                margin: "0",
                padding: "0",
                boxSizing: "border-box",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                background: "#191b1f",
                direction: "rtl",
              }}
            >
              <TodoList />
            </div>
          </ThemeProvider>
        </ToastProvider>
      </TodosProvider>
    </>
  );
}

export default App;
