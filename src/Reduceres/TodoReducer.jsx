import { v4 as uuidv4 } from "uuid";

export default function TodoReducer(currentTodos, { type, payload }) {
  switch (type) {
    // { ===== CASE1 ADDED ===== }
    case "added": {
      const newTodo = {
        id: uuidv4(),
        title: payload.newTitle,
        details: "",
        isCompleated: false,
      };

      let updatedTodos = [...currentTodos, newTodo];
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }
    // { ===== FINISH CASE1 ===== }

    // { ===== CASE2 DELETED ===== }

    case "deleted": {
      let updateTodos = currentTodos.filter((item) => item.id !== payload.id);
      localStorage.setItem("todos", JSON.stringify(updateTodos));
      return updateTodos;
    }
    // { ===== FINISH CASE2 ===== }

    // { ===== CASE3 EDITED ===== }

    case "edited": {
      let updateTodos = currentTodos.map((item) => {
        if (item.id == payload.id) {
          return {
            ...item,
            title: payload.title,
            details: payload.details,
          };
        } else return item;
      });

      localStorage.setItem("todos", JSON.stringify(updateTodos));
      return updateTodos;
    }
    // { ===== FINISH CASE3 ===== }

    // { ===== CASE4 IS COMPLEATED ===== }

    case "is compleated": {
      let updateTodos = currentTodos.map((item) => {
        if (item.id === payload.id) {
          const updateTodo = {
            ...item,
            isCompleated: !item.isCompleated,
          };
          return updateTodo;
        }
        return item;
      });

      localStorage.setItem("todos", JSON.stringify(updateTodos));
      return updateTodos;
    }

    // { ===== FINISH CASE4 ===== }

    // { ===== CASE4 GET ===== }

    case "get": {
      const storegTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
      return storegTodos;
    }
    // { ===== FINISH CASE4 ===== }

    // { ===== CASE DEFAULT ===== }
    default: {
      throw Error("Unknown Action: ", type);
    }
  }
}
