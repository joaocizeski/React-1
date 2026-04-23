import React from 'react'

const MsgAlerta = ({ menssagem }) => {
  return (
    <div>
        {menssagem ? <div>Aviso: {menssagem}</div> : null}
    </div>
  )
}

export default MsgAlerta