import './Navbar.css'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

export default function Navbar() {
    const navigate = useNavigate();
  return (

        <nav className="navbar navbar-expand-lg bg-body-tertiary p-0 fixed-top">
            <div className="container-fluid bg-warning rounded p-2">
                <a className="navbar-brand" href="#">ExpenseTracker <span className="bg-dark p-1 rounded text-light">ET</span></a>
                <button className="navbar-toggler" 
                        type="button" 
                        data-bs-toggle = "collapse" 
                        data-bs-target = "#navbarMenu" 
                        aria-expanded="false" 
                        aria-label="Toggle-navigation">
                        <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarMenu">
                    <ul className="navbar-nav mx-auto">
                        <li className='nav-item btn btn-link text-decoration-none mx-2 text-light fw-semibold' onClick={() => navigate("/")}>Home</li>
                        <li className='nav-item btn btn-link text-decoration-none mx-2 text-light fw-semibold' onClick={() => navigate("/transactionform")}>Add Transactions</li>
                        <li className='nav-item btn btn-link text-decoration-none mx-2 text-light fw-semibold' onClick={() => navigate("/transactionlist")}>Show Transactions</li>
                        <li className='nav-item btn btn-link text-decoration-none mx-2 text-light fw-semibold' onClick={() => navigate("/summary")}>Summary</li>
                    </ul>
                </div>
            </div>
        </nav>
  )
}
