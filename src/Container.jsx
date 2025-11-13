import React from 'react'

function Container(props) {
  return (
    <div style={{border: '1px solid black'
        ,margin: '1rem',
        width: '50%',
        borderRadius: '0.7rem',
        textAlign: 'center',
        minWidth: '15rem'
    }}>
      {props.children}
    </div>
  )
}

export default Container
