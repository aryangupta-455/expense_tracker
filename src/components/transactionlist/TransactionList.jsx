export default function TransactionList({showList = []}) {
  
  return (
    <div>
      <h4>Transaction List</h4>
        <ul>
          {showList.map((transaction) => (
            <li key={transaction.id}>
             Title:{transaction.title}
            </li>
          ))}
        </ul>
    </div>
  )
}