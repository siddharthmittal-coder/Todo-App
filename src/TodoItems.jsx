import React from 'react'
import Input from './TodoComponents/Input'
import Todo from './Todo'
import { MdDelete } from "react-icons/md";
function TodoItems({todoDate,todoName,onDeleteClick}) {
    // let todoName = 'Buy Milk';
    // let todoDate = '4/10/2025';
  return (
    <>
     <center className='todo-container'>
      
     
  <div style={{paddingTop: '0.7rem',paddingBottom: '0.7rem'}} className="row">
    <div style={{paddingTop: '0.7rem',paddingBottom: '0.7rem'}} className="col-6">
      {todoName}
    </div>
    <div className="col-4">
      {todoDate}
    </div>
    <div className="col-2">
       <button onClick={() => onDeleteClick(todoName)} type="button" className="btn btn-danger"><MdDelete/></button>
    </div>
  </div>
  {/* <div className="row">
    <div className="col-6">
        {todoName}
    </div>
    <div className="col-4">
     {todoDate}
    </div>
    <div className="col-2">
       <button type="button" className="btn btn-danger">Delete</button>
    </div> */}
 
{/* </div> */}
    </center> 
    </>
  )
}

export default TodoItems
