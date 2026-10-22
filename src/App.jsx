import { useState } from 'react'
import './App.css'
import TransactionForm from './components/transactionform/TransactionForm'
import Navbar from './components/navabr/Navbar'
import RoutesPath from './routes/RoutesPath'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '80px' }}>
        <RoutesPath />
      </main>
    </>
  )
}

export default App
