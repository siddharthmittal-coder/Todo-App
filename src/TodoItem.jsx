import React from 'react'
import TodoItems from './TodoItems'
function TodoItem({tododItems,onButtonClick}) {
  return (
    <div>
        {
            tododItems.map((item) =>[
        <TodoItems
        key={item.name}
          todoDate= {item.date} todoName= {item.name} onDeleteClick = {onButtonClick}/>
          
            ])
        }
      
         
           
          </div>
    
  )
}

export default TodoItem
