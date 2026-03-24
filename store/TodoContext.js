import { createContext, useReducer } from "react";
import { TodoReducer } from "./TodoReducer";
import {
  addTodo,
  childChangesCallBack,
  deleteTodo,
  removeItemCallBackfn,
  updateCompeleted,
  updateCompleted,
  watchList,
} from "./FireBaseDb";
import { remove } from "firebase/database";

export const TodoContext = createContext({
  add: () => {},
  initList: () => {},
  removeTodo: () => {},
  toggleCompleted : ()=>{}
});
export const TodoList = createContext();

export default function TodoContextProvider({ children }) {
  const [state, dispatch] = useReducer(TodoReducer, []);

  const add = (todo) => {
    // dispatch({
    //     type :"ADD",
    //     todo : todo
    // })
    addTodo(todo);
  };

  const removeTodo = (todoid) => {
    deleteTodo(todoid);
  };

  const toggleCompleted=(todo)=>{
    console.log(todo);    
    updateCompleted(todo)
  }

  const initList = () => {
    dispatch({
      type :"INIT_STATE"
    })
   const wilunsub= watchList(listcallBackFn);
   const revunsub = removeItemCallBackfn(deletelistcallback);
   const chiUnsub = childChangesCallBack(updateCallBack)
   return [wilunsub,revunsub,chiUnsub]
  };

  const updateCallBack = (todo)=>{
    dispatch({
        type : "COMPLETE",
        todo : todo
    })
  }
  const deletelistcallback = (todo) => {
    dispatch({
      type: "REMOVE",
      todo: todo,
    });
  };
  const listcallBackFn = (todo) => {
    dispatch({
      type: "ADD",
      todo: todo,
    });
  };

  const value = {
    add: add,
    initList: initList,
    removeTodo: removeTodo,
    toggleCompleted : toggleCompleted
  };
  return (
    <TodoContext.Provider value={value}>
      <TodoList.Provider value={state}>{children}</TodoList.Provider>
    </TodoContext.Provider>
  );
}
