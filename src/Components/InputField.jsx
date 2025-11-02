import React, { useContext, useRef } from "react";
import style from "./InputField.module.css"
import { TodoContext } from "../Store/ToDoContextProvider";

function InputField() {
    const {addNewItem}=useContext(TodoContext)
    const todoName=useRef()
    const todoDate=useRef()

    const addItem=()=>{
        console.log(todoName.current,todoDate.current)
        addNewItem(todoName.current.value,todoDate.current.value)
    }

  return (
    <>
      <div className="container text-center">
        <div className="row">
          <div className="col-sm"><input ref={todoName} className={`${style.input}`} type="text" /></div>
          <div className="col-sm"><input ref={todoDate} className={`${style.input}`} type="date" /></div>
          <div className="col-sm">
            <button onClick={addItem} type="button" className={`btn btn-info ${style.customButton}`}>Add</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default InputField;
