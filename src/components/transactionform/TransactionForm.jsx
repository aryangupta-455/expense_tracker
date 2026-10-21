import { useState } from 'react';
export default function TransactionForm() {

  const [state, setState] = useState();
  const handleSubmit = async (e) => {
    e.preventDefault();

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
                <input type="text" className='form-control' placeholder='Name of the transaction' />

                <label htmlFor="amount" className="form-label">Amount</label>
                <input type="number"  placeholder='Enter the amount' className='form-control'/>

                <label htmlFor="type" className="form-label">Type</label>
                <input type="text"  placeholder='Enter the Type' className='form-control'/>

                <label htmlFor="category" className="form-label">Category</label>
                <input type="text"  placeholder='Enter the Category' className='form-control'/>

                <button className='btn btn-primary' type='submit'>Add Transaction</button>
              </form>            
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
