import React, { act } from 'react'
import { useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css"
import Container from './Container'
import FoodInput from './FoodInput'
function Map({backgroundColor,color,background}) {
    
    // let foodItems = []
     
     const [foodItems,setFoodItems] = useState([])
     const [active,setActive] = useState([])
     const onBuyButton = (item) =>{
        if(active.includes(item)){
          setActive(active.filter(i=> i!==item))
        }
        else{
          setActive([...active,item])
        }
     }
     function handleClick(item){
      console.log(item)
    }
    const handleonkeyDown = (e) =>{
      if(e.key == 'Enter'){
        let newFoodItems = e.target.value
        e.target.value = ''
       let newItems = [...foodItems,newFoodItems]
      }
    setFoodItems(newItems)
        setItems(e.target.value)
    }
     
  return (
   <>
    <Container  >
        <h1>Healthy food</h1>
        
       <FoodInput handleonkeyDown={handleonkeyDown}/>
        
        {
            foodItems.length === 0 ? <h2  style={{backgroundColor: background,color: color}}>i am still hungry</h2>: null
}
      <ul className="list-group  "
     
      >
        {
            foodItems.map(item =>
                <li key={item} className="list-group-item
                
                "
                 style={{backgroundColor: backgroundColor, color : color}} 
                >{item}
                
                 <button
                 onClick={()=>{ 
                  handleClick(item);
                  
                   onBuyButton(item)
                 }}
                 
                 className= {`btn btn-info ${active.includes(item) ? "active": ""}`}
                    
                  style={{float: 'right'}} >Buy</button>
                
                </li>
               
                
            )
            
        }
 
  
</ul>

    </Container>
    </>
  )
}

export default Map
