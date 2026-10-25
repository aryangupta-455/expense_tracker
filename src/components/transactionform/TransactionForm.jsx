  import { useState } from 'react';
  export default function TransactionForm({onAdd}) {

    const [title, setTitle] = useState('');
    const [type, setType] = useState('');
    const [category, setCategory] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      const transaction = {id: Date.now(), title, type, category, amount: Number(amount)};
      console.log(title);
      console.log(amount);
      console.log(type);
      console.log(category);

      onAdd(transaction);
      setTitle("");
      setType("");
      setCategory("");
      setAmount("");
    }

    return (
      <div>
        <div className='container mt-4'>
          <div className='row justify-content-center'>
            <div className='col-12 col-md-6'>
              <h3 className='text-center mb-3'>Expense Tracker</h3>
              <div className='card p-2'>

                <form action="" onSubmit={handleSubmit}> 
                  <label htmlFor="title" className='form-label'>Title</label>
                  <input type="text" id='title' placeholder='Title of the transaction' 
                  className='form-control' value = {title} required 
                  onChange={(e) => setTitle(e.target.value)}/>

                  <label htmlFor="type" className="form-label">Type</label>
                  <select name="type" id='type' className='form-select' value = {type} onChange={(e) => setType(e.target.value)}>
                    <option value="" disabled>Choose the Type</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>

                  <label htmlFor="category" className="form-label">Category</label>
                  <select name = "category" id='category' className='form-select' value = {category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">Choose the Category</option>
                    <option value="Debt">Debt</option>
                    <option value="Food">Food</option>
                    <option value="bill">Bills</option>
                    <option value="Travel">Travel</option>
                    <option value="Shopping">Shopping</option>
                    <option value="personal">SkinCare</option>
                    <option value="Miscelenious">Miscelenious</option>
                    <option value="Others">Others</option>
                  </select>
                  
                  <label htmlFor="amount" className="form-label">Amount</label>
                  <input type="number" id='amount' placeholder='Enter the amount' 
                  className='form-control' value = {amount} required min={0.01} step={0.01}
                  onChange={(e) => setAmount(e.target.value)}/>

                  <button className='btn btn-primary mt-2' type='submit'>Add Transaction</button>
                </form>            
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
