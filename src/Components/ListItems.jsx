import React, { useContext } from "react";
import { TodoContext } from "../Store/ToDoContextProvider";

function ListItems() {
  const { toDoItems,deleteItem } = useContext(TodoContext);

  const handleDelete=(item)=>{
    deleteItem(item)
  }

  return (
    <div className="container text-center">
      {toDoItems.length > 0 &&
        toDoItems.map((item) => {
          return (
            <div key={item.todoName} className="row">
              <div className="col-sm">{item.todoName}</div>
              <div className="col-sm">{item.todoDate}</div>
              <div className="col-sm">
                <button onClick={()=>handleDelete(item.todoName)} type="button" className={`btn btn-danger`}>
                  Delete
                </button>
              </div>
            </div>
          );
        })}
    </div>
  );
}

export default ListItems;
