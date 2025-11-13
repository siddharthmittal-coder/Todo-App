import React from 'react'

function TodoContext({backgroundColor}) {
    const number = Math.round(Math.random()*10)
  return (
    <div>
      <h1 style={{backgroundColor: backgroundColor}}>Random numverv : {number}</h1>
    </div>
  )
}

export default TodoContext
