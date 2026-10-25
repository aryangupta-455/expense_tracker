import { Routes, Route } from 'react-router-dom'
import { useState } from 'react';
import Home from '../components/home/Home';
import TransactionForm from '../components/transactionform/TransactionForm';
import TransactionList from '../components/transactionlist/TransactionList'
import Summary from '../components/summary/Summary';
import Help from '../components/help/Help';

export default function RoutesPath() {
  const [transactions, setTransactions] = useState([]);

  const addTransaction = (newTransaction) => {
    setTransactions((currentTransactions) => [...currentTransactions, newTransaction]);
  };

  return (
    <div>
      <Routes>
        <Route path = "/" element = {<Home />}/>
        <Route path = "/transactionform" element = {<TransactionForm onAdd={addTransaction} />}/>
        <Route path = "/transactionlist" element = {<TransactionList showList={transactions} />}/>
        <Route path = "/summary" element = {<Summary showSummary = {transactions}/>}/>
        <Route path = "/help" element = {<Help />}/>
      </Routes>
    </div>
  )
}
