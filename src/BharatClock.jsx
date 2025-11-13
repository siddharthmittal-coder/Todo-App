import React, { useState } from 'react'

function BharatClock() {
   let time = new Date()
   
  return (
    <center>
      <h1>Bharat Clock</h1>
      <p>This is the clock that shows the time in Bharat at all times: </p>
      <p>This is the current time :{time.toLocaleDateString()} -- {time.toLocaleTimeString()} </p>
    </center>
  )
}

export default BharatClock
