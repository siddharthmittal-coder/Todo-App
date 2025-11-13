import React from 'react'
import { useState } from 'react'
import './Calculator.css'
function Calculator() {
    const buttonNames = ['c','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.']
     const[button,setButton] = useState("")
     const handleButton = (buttonText) =>{
      if(buttonText== 'c'){
       setButton('')
      }
      else if(buttonText == '='){
        const result = eval(button)
        setButton(result)
      }
      else{
        const newDisplay = button+ buttonText
        setButton(newDisplay)
      }
     }
  return (
    <div id='calculator'>
    <input id='display' type="text"
    value={button} readOnly
    />
      <div id="buttonContainer">
        {
            buttonNames.map((buttonName)=>[
           <button key={buttonName} 
           onClick={() =>handleButton(buttonName)}
           className='button'>{buttonName}</button>
            ])
        }
       
      
      </div>
    </div>
  )
}

export default Calculator
