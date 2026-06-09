 import "./App.css";
import TodoList from "./componnets/TodoLists";
import { TodosContext } from "./contexts/todosContext";
import { useState } from "react";

import { v4 as uuidv4 } from "uuid";
 
import { ToastProvider } from "./contexts/SnackbarContext";
import TodosProvider from "./contexts/todosContext";
const todos1 = [
	{
		id: uuidv4(),
		title: "قراءة كتاب",
		details: "تيسمبتيس يتسبميتس بيمستب",
		isCompleted: false,
	} 
];

 
function App() {

	const [todos, setTodos] = useState(todos1);

  return (
     <TodosProvider>
      <ToastProvider>
        <div
          className="App"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            backgroundColor: "#191b1f",
            direction: "rtl",
          }}
        >
             <TodoList />
         </div>
      </ToastProvider>
    </TodosProvider>
    
  );
}

export default App;
