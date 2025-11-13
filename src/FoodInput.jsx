import React, { useState } from 'react'

function FoodInput({handleonkeyDown}) {
    const[items,setItems] = useState('Sabzi')
  return (
    <div>
      <input
      onKeyDown={handleonkeyDown}
      type="text" placeholder='Enter Items here' />
      
    </div>
  )
}

export default FoodInput
