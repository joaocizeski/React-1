import React from 'react'

function Button() {
    const handleClick = () => {
        console.log('Botão clicado');
    }
 
  return (
    <div>
      <button onClick={handleClick}>Eventos</button>
      <br />
      <button onClick={() => handleClick(5)}> Eventos 2</button>
    </div>
  )
}

export default Button