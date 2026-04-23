import { useState } from 'react'

import './App.css'
import Welcome from './components/Welcome'
import BomDia from './components/bomDia'
import Pai from './components/pai'
import Descricao from './components/Descricao'
import Cachorro from './components/Cachorro'
import Counter from './components/Counter'
import UserInfoForm from './components/UserInfoForm'
import Button from './components/Button'
import PaiFunction from './components/PaiFunction'
import LoginButton from './components/LoginButton'
import MsgAlerta from './components/MsgAlerta'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Welcome />
      <BomDia />
      <Pai />
      <Descricao nome="João" idade={19} />
      <Cachorro nome="Rodolfo" raca="Vira-Lata" />
      <Counter />
      <UserInfoForm />
      <Button />
      <PaiFunction />
      <LoginButton loggedId={false} ></LoginButton>
      <MsgAlerta menssagem={""}/>
    </>
  )
}

export default App
