import { useState } from 'react'
import './App.css'
import TransactionForm from './components/transactionform/TransactionForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <TransactionForm/>
    </>
  )
}

export default App
