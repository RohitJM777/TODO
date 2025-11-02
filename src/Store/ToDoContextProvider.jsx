import React, { createContext, useReducer } from 'react'

export const TodoContext=createContext() 

const todoReducer=(state,action)=>{
  let newListToDo=state;
  if(action.type==="ADD_NEW_ITEM"){
    newListToDo=[...state,{todoName:action.payload.newItem,todoDate:action.payload.newDate}]
  }else if(action.type==="DELETE_ITEM"){
    newListToDo=newListToDo.filter((item)=>item.todoName!=action.payload.todoName)
  }
  return newListToDo;
}

function ToDoContextProvider({children}) {
  const [toDoItems,dispatchToDo]=useReducer(todoReducer,[])

  const addNewItem=(newItem,newDate)=>{
    let action={
      type:"ADD_NEW_ITEM",
      payload:{
        newItem,
        newDate
      }
    }
    dispatchToDo(action)
  }

  const deleteItem=(todoName)=>{
    let action={
      type:"DELETE_ITEM",
      payload:{
        todoName
      }
    }
    dispatchToDo(action)
  }
  return (
    <>
      <TodoContext.Provider value={{toDoItems,addNewItem,deleteItem}}>
        {children}
      </TodoContext.Provider>
    </>
  )
}

export default ToDoContextProvider