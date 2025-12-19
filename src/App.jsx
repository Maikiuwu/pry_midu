import Card from './components/Card'
import { useState } from 'react'

function App() {
  const usersebas = { userName: 'sebas' }
  const [userName, setUserName] = useState('maiki')

  const handlenameChange = () => {
    setUserName('Stiven')
  }

  return (
    <>
      <Card userName={userName} initialIsFollowing={true} />
      <Card userName={userName} />
      <Card userName={userName} />
      <Card userName={userName} />
      <Card {...usersebas} />

      <button onClick={handlenameChange}>
        change name
      </button>
    </>
  )
}

export default App
