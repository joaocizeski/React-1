import React from 'react'
import FilhoFunction from './FilhoFunction';
 
const PaiFunction = () => {
 
    const handleChildClick = () => {
        console.log('Filho clicado!');
    }
 
  return (
    <div>
      <button onClick={handleChildClick}>Clicar no Filho</button>
      <FilhoFunction onChildClick={handleChildClick} />
    </div>
  )
}
 
export default PaiFunction