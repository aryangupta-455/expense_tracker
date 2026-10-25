import { Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react';
import Home from '../components/home/Home';
import TransactionForm from '../components/transactionform/TransactionForm';
import TransactionList from '../components/transactionlist/TransactionList'
import Summary from '../components/summary/Summary';
import Help from '../components/help/Help';

export default function RoutesPath() {
  const [transactions, setTransactions] = useState(() => {
      const text = localStorage.getItem("transactions");
      const read_text = JSON.parse(text);
      return read_text ? read_text : [];
  });

  useEffect(() => {
   localStorage.setItem("transactions", JSON.stringify(transactions));
  },[transactions])

  const addTransaction = (newTransaction) => {
    setTransactions((currentTransactions) => [...currentTransactions, newTransaction]);
  };

  const onDelete = (id) => {
      setTransactions((currentTransactions) => 
        currentTransactions.filter((t) => t.id !== id));
  }

  return (
    <div>
      <Routes>
        <Route path = "/" element = {<Home />}/>
        <Route path = "/transactionform" element = {<TransactionForm onAdd={addTransaction} />}/>
        <Route path = "/transactionlist" element = {<TransactionList showList={transactions} onDeleteProp  = {onDelete}/>}/>
        <Route path = "/summary" element = {<Summary showSummary = {transactions}  />}/>
        <Route path = "/help" element = {<Help />}/>
      </Routes>
    </div>
  )
}
