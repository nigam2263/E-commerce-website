import React from 'react'

const Login = () => {
  return (
    <div>
      
<form>
  <div className="mb-3">
    <label htmlFor="loginEmail" className="form-label">Email address</label>
    <input type="email" className="form-control" id="loginEmail" placeholder="Enter your email" required />
  </div>
  <div className="mb-3">
    <label htmlFor="loginPassword" className="form-label">Password</label>
    <input type="password" className="form-control" id="loginPassword" placeholder="Enter your password" required />
  </div>
  <div className="d-flex justify-content-between mb-3">
    <div>
      <input type="checkbox" id="remember" />
      <label htmlFor="remember">Remember Me</label>
    </div>
    <a href="#" className="text-warning text-decoration-none">Forgot Password?</a>
  </div>
  <button type="submit" className="btn btn-warning w-100 fw-bold">Login</button>
</form>




    </div>
  )
}

export default Login
