import { createContext, useContext, useState } from "react";
import MySnackbar from "../Components/MySnackBar";
const ToastContext = createContext({});

export let useToast = () => {
  return useContext(ToastContext);
};

export const ToastProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("sdawdasd");

  function showHideToast(message) {
    setOpen(true);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
    setMessage(message);
  }

  return (
    <ToastContext.Provider value={{ showHideToast }}>
      <MySnackbar open={open} message={message} />
      {children}
    </ToastContext.Provider>
  );
};
