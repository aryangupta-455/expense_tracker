import './Home.css'

export default function Home() {
  return (
     <div className="container py-5"> 
    <div className="p-5 mb-4 bg-light rounded-3"> 
      <div className="container-fluid py-3"> 
          <h1 className="display-5 fw-bold">Employee Management System </h1>
          <p className="col-md-8 fs-5 text-secondary"> 
            Manage Expenses on single place.
          </p>
          
          <Link to="/transactionform" className="btn btn-primary  btn-lg me-3"> Add Transaction </Link>
          <Link to="/help" className="btn btn-outline-secondary btn-lg"> Get Help </Link> 
      </div> 
    </div>

    <h2 className="mb-4">What You Can Do</h2>

    <div className="row g-4"> 
      <div className="col-md-4"> 
        <div className="card card_home h-100 shadow-sm"> 
          <div className="card-body"> 
            <h5 className="card-title">Transaction Form</h5> 
            <p className="card-text text-secondary"> Maintain transaction information in an organized and accessible way. </p> 
            <Link to="/transactionform" className="btn btn-outline-primary"> Add Transaction</Link> 
          </div> 
        </div> 
      </div>

      <div className="col-md-4"> 
        <div className="card card_home h-100 shadow-sm"> 
          <div className="card-body"> 
            <h5 className="card-title">Transaction List</h5> 
            <p className="card-text text-secondary"> Keep transaction's details accurate and up to date. </p> 
            <Link to="/transactionlist" className="btn btn-outline-primary"> Transaction List </Link> 
          </div> 
        </div> 
      </div>

      <div className="col-md-4"> 
        <div className="card card_home h-100 shadow-sm"> 
          <div className="card-body"> 
            <h5 className="card-title">Help</h5> 
            <p className="card-text text-secondary"> Get helps simplify employee management. </p> 
            <Link to="/about" className="btn btn-outline-primary"> Learn More </Link> 
          </div> 
        </div> 
      </div> 
    </div> 
  </div> 
); 
}
