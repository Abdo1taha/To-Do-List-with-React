import { createContext } from "react";
import { useState,useContext } from "react";
import SnackBar from "../componnets/Snackbar";  
// ===============================================

  const ToastContext = createContext({});

export const ToastProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  function showHideToast(message) {
    setMessage(message);
    setOpen(true);
    setTimeout(() => {
      setOpen(false);
    }, 3000);
  }
  return (
    <ToastContext.Provider value={{ showHideToast }}>
      <SnackBar open={open} message={message} />
      {children}
    </ToastContext.Provider>
  );
}
 export const useToast =()=>{ return useContext(ToastContext); };
