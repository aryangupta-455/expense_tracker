import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '../components/home/Home';
import TransactionForm from '../components/transactionform/TransactionForm'
import TransactionList from '../components/transactionlist/TransactionList'
import Summary from '../components/summary/Summary';

export default function RoutesPath() {
  return (
    <div>
      <Routes>
        <Route path = "/" element = {<Home />}/>
        <Route path = "/transactionform" element = {<TransactionForm />}/>
        <Route path = "/transactionlist" element = {<TransactionList />}/>
        <Route path = "/summary" element = {<Summary />}/>
      </Routes>
    </div>
  )
}
