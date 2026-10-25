import React from 'react'

export default function Summary({showSummary}) {
  const income_transactions = showSummary.filter((n) => n.type === "income");

  const expense_transactions = showSummary.filter((n) => n.type === "expense");

  const total_income = income_transactions.map((n) => n.amount).reduce((sum, trans) => sum+trans, 0);

  const total_expense = expense_transactions.map((n) => n.amount).reduce((sum, trans) => sum+trans, 0);

  const balance = total_income - total_expense;

  return (
    <div>
      <h4>Summary</h4>

      <div className="card my-1 p-1 ms-1">
        <p>Total Transaction: {showSummary.length}</p>
      </div>

      <div className='card mx-auto my-1 p-1 ms-1'>
        <p>Number of Expenses Transactions: {income_transactions.length}</p>
        <p>Your Income: {total_income}</p>
      </div>

      <div className='card mx-auto my-1 p-1 ms-1'> 
        <p>Number of Expenses Transactions: {expense_transactions.length}</p>
        <p>Your Expenses: {total_expense}</p>
      </div>

      <div className="card p-1 ms-1">
        <p step = "0.01">Balance: {balance}</p>
        {balance < 0 && <p>You are spending more than you earn...</p>}
      </div>
    </div>
  )
}




// export default function Summary({ showSummary }) {
//   return (
//     <div>
//       <h4>Summary</h4>
//       <p></p>
//     </div>
//   )
// }