import './transactionList.css';

export default function TransactionList({showList = []}) {
  
  return (
    <div>
      <div className="transction_list my-5">
        <h2 className="my-1 rounded">Transaction List</h2>
            <div className="table-container">
              <table className="transaction-table rounded-1">
                <thead>
                  <tr>
                    <th>Sr No. </th>
                    <th>Title</th>
                    <th>Amount</th>
                    <th>Type</th>
                    <th>Category</th>
                  </tr>
                </thead>

                <tbody>
                  {showList.map((transaction , index) => (
                    <tr key={transaction.id}>
                      <td>{index + 1}</td>
                      <td>{transaction.title}</td>
                      <td>{transaction.amount}</td>
                      <td>{transaction.type}</td>
                      <td>{transaction.category}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
      </div>
    </div>
  )
}