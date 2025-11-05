import { createContext, useReducer, useContext } from "react";
import TodoReducer from "../Reduceres/TodoReducer";
export const TodoContext = createContext([]);

export default function TodosProvider({ children }) {
  const [todos, todosDispatch] = useReducer(TodoReducer, []);
  return (
    <TodoContext.Provider value={{ todos, dispatch: todosDispatch }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  return useContext(TodoContext);
}
