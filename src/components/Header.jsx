import React from 'react'
import { Outlet } from 'react-router-dom'

const Header = () => {
  return (
    <div>
       

{/* Header Start */}
<nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
  <div className="container">
    <a className="navbar-brand fw-bold text-uppercase" href="#">
      <a alt="Logo" className="text-warning fw-bold me-2" /> Shop Hub</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item"><a className="nav-link active" href="/">Home</a></li>
        <li className="nav-item"><a className="nav-link" href="/product">Product</a></li>
        <li className="nav-item"><a className="nav-link" href="/about">About</a></li>
        <li className="nav-item"><a   className="nav-link" href="/Contect">Contect</a></li>
        <div className="d-flex gap-2">
        <a href="/login" className="btn btn-outline-light btn-s">Login</a>
        <a href="/signup" className="btn btn-outline-light btn-s">Sign Up</a>
        </div>
        
      </ul>
      
    </div>
  </div>
</nav>








{/* Header End */}


<Outlet/>



    </div>
  )
}

export default Header
