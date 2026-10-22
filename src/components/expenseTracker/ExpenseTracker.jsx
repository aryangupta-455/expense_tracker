import TransactionForm from "../transactionform/TransactionForm"
import TransactionList from "../transactionlist/TransactionList";
import { useState } from "react";
export default function ExpenseTracker() {
  const [transactions, setTransactions] = useState([]);

  const addTransaction = (newTransaction) => {
    setTransactions([...transactions, newTransaction])
  }
  return (
    <div>
      <TransactionForm onAdd = {addTransaction} />
      <TransactionList showList = {transactions} />
    </div>
  )
}

