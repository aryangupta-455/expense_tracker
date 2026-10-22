export default function TransactionList({show}) {
  console.log(show)
  return (
    <div>
      <h4>Transaction List</h4>
        <ul>
          {show.map((transaction) => (
            <li key={transaction.id}>
             Title:{transaction.title}
            </li>
          ))}
        </ul>
    </div>
  )
}