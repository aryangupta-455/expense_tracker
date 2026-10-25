import './transactionList.css';

export default function TransactionList({showList = [] , onDeleteProp}) {
  return (
    <div>
      <div className="transction_list mb-2 ms-2">
        <h2 className="my-1 rounded">Transaction List</h2>
            <div className="table-container">
              <table className="transaction-table rounded-1">
                <thead>
                  <tr>
                    <th>Sr No. </th>
                    <th>Title</th>
                    <th>Type</th>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {showList.map((transactions , index) => (
                    <tr key={transactions.id}>
                      <td>{index + 1}</td>
                      <td>{transactions.title}</td>
                      <td>{transactions.type}</td>
                      <td>{transactions.category}</td>
                      <td>{transactions.amount}</td>
                      <td><button className='btn btn-danger' onClick={() => onDeleteProp(transactions.id)}>Delete</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
      </div>
    </div>
  )
}