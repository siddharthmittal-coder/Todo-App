import React, { useState } from 'react'
import { IoMdAddCircleOutline } from "react-icons/io";
function Input({onNewItem}) {
  const [todoName,setTodoName] = useState('')
  const [dueDate,setDueDate] = useState('')
  const handeNamechange = (event) =>{
   setTodoName(event.target.value)
   
  }
   const handeDatechange = (event) =>{
    setDueDate(event.target.value)
       
  }
  const handeaddButton = (event) =>{
  console.log(event)
  event.preventDefault()
   onNewItem( todoName, dueDate)
   setDueDate("")
   setTodoName("")
   
  }
  return (
    <div>
      <form className="row"
      onSubmit={handeaddButton}
      >
    <div className="col-6">
        <input 
        value={todoName}
        onChange={handeNamechange}
        type="text" placeholder='Enter Todo here' />
        
    </div>
    <div className="col-4">
        <input 
         value={dueDate}
        onChange={handeDatechange}
       
        type= "date"/>
        
    </div>
    <div className="col-2">
       <button
       type='sumbit' className="btn btn-success"><IoMdAddCircleOutline/></button>
    </div>
  </form>
    </div>
  )
}

export default Input
