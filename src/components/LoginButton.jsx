import React from 'react'
import Button from './Button'

const LoginButton = ({ loggedId }) => {
  return (
    <div>
        {loggedId ? <button>Sair</button> : <Button>Entrar</Button>}
    </div>
  )
}

export default LoginButton