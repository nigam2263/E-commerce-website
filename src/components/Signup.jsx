import React from 'react'

const Signup = () => {
  return (
    <div>
      
<div className="signup-container">
  <h3 className="text-center mb-4">Create an Account</h3>
  <form action="#" method="POST">
    <div className="mb-3">
      <label htmlFor="name" className="form-label">Full Name</label>
      <input type="text" className="form-control" id="name" placeholder="Enter your full name" required />
    </div>
    <div className="mb-3">
      <label htmlFor="email" className="form-label">Email address</label>
      <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
    </div>
    <div className="mb-3">
      <label htmlFor="username" className="form-label">Username</label>
      <input type="text" className="form-control" id="username" placeholder="Choose a username" required />
    </div>
    <div className="mb-3">
      <label htmlFor="password" className="form-label">Password</label>
      <input type="password" className="form-control" id="password" placeholder="Enter password" required />
    </div>
    <div className="mb-3">
      <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
      <input type="password" className="form-control" id="confirmPassword" placeholder="Confirm password" required />
    </div>
    <div className="d-grid mb-3">
      <button type="submit" className="btn btn-primary">Sign Up</button>
    </div>
    <p className="text-center">Already have an account? <a href="login.html">Login</a></p>
  </form>
</div>



    </div>
  )
}

export default Signup
