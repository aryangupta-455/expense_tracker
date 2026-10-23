import { Routes, Route } from 'react-router-dom'
import Home from '../components/home/Home';
import TransactionForm from '../components/transactionform/TransactionForm'
import TransactionList from '../components/transactionlist/TransactionList'
import Summary from '../components/summary/Summary';
import Help from '../components/help/Help';

export default function RoutesPath() {
  return (
    <div>
      <Routes>
        <Route path = "/" element = {<Home />}/>
        <Route path = "/transactionform" element = {<TransactionForm />}/>
        <Route path = "/transactionlist" element = {<TransactionList />}/>
        <Route path = "/summary" element = {<Summary />}/>
        <Route path = "/help" element = {<Help />}/>
      </Routes>
    </div>
  )
}
