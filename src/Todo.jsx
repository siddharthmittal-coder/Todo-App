
import { useState } from 'react'

import Input from './TodoComponents/Input'
import TodoItem from './TodoItem'
import WelcomeMessage from './TodoComponents/WelcomeMessage'
function Todo() {
   const intialtodoItems = [{
    name : 'buy milk',
    date : '4/10/2025'
   },
   {
    name : 'Go to College',
    date : '4/10/2025'
   },
   {
    name : 'Go to Gym',
    date : '4/10/2025'
   },
  ]
  const [todoitems,setTodoitems] = useState([])
  const onNewItem = (itemName,itemDueDate) => {
   
   const newTodoItems = [
    ...todoitems,{
      name : itemName,
      date : itemDueDate
    },
    
   ]
   setTodoitems(newTodoItems)
  }
  const handleDeleteButton = (todoitemName) =>{
    const newTodoItems = todoitems.filter(item => item.name!= todoitemName)
    setTodoitems(newTodoItems)
  console.log(`${todoitemName}`)
  }
  return (
    <>
    <center>
      <h1 style={{paddingTop: '0.7rem',paddingBottom: '0.7rem',fontSize: '2rem',fontWeight: 'bolder'}}>Todo App</h1>
           <div style={{paddingTop: '0.7rem',paddingBottom: '0.7rem' }} >
        
          <Input onNewItem = {onNewItem} />
          {todoitems.length ===0 && < WelcomeMessage/>}
          
         <TodoItem onButtonClick = {handleDeleteButton} tododItems={todoitems}/>
          </div>
           </center>
    
    </>
  )
}

export default Todo
