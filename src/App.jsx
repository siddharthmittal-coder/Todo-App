import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import TodoContext from './TodoContext'
import Bootstrap from './Bootstrap'
import Todo from './Todo'
import BharatClock from './BharatClock'
import Map from './Map'
import Calculator from './Calculator/Calculator'
function App() {
  const [count, setCount] = useState(0)
  
  return (
    <>
     {/* <TodoContext/>
     <TodoContext backgroundColor = "red"/>
     <TodoContext backgroundColor = "green"/>
     <TodoContext backgroundColor = "gray"/> */}
 {/* <Map color = 'black' background = 'gray'/> */}
 <Todo/>
 
    </>
  )
}

export default App
