import { useState } from 'react'
import Header from './components/Header'
import PizzaForm from './components/PizzaForm'
import Success from './components/Success'

function App() {
  const [siparisVerildi, setSiparisVerildi] = useState(false)

  if (siparisVerildi) {
    return (
      <>
        <Header />
        <Success />
      </>
    )
  }

  return (
    <>
      <Header />
      <PizzaForm onSiparisVer={setSiparisVerildi} />
    </>
  )
}

export default App
