

import { Outlet } from 'react-router-dom'

const Footer = () => {
  return (
    <div>



     {/* ======= Footer Section ======= */}
<footer className="bg-dark text-light pt-5 pb-4">
  <div className="container text-md-left">
    <div className="row text-md-left">
      {/* Column 1 */}
      <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
        <h5 className="text-uppercase mb-4 fw-bold text-warning">Shop Hub</h5>
        <p>
          Your one-stop online store for fashion, gadgets, and lifestyle products.
          Quality you trust, prices you love.
        </p>
      </div>
      
      {/* Column 3 */}
      <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">
        <h5 className="text-uppercase mb-4 fw-bold text-warning">Customer Service</h5>
        <p><a href="#" className="text-light text-decoration-none">Your Account</a></p>
        <p><a href="#" className="text-light text-decoration-none">Shipping</a></p>
        <p><a href="#" className="text-light text-decoration-none">Returns</a></p>
        <p><a href="#" className="text-light text-decoration-none">FAQs</a></p>
      </div>
      {/* Column 4 */}
      <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
        <h5 className="text-uppercase mb-4 fw-bold text-warning">Contact</h5>
        <p><i className="bi bi-house-fill text-warning" /> Delhi, India</p>
        <p><i className="bi bi-envelope-fill text-warning" /> support@shophub.com</p>
        <p><i className="bi bi-telephone-fill text-warning" /> +91 98765 43210</p>
       
        <div className="mt-3">
          <a href="#" className="text-light me-3"><i className="bi bi-facebook fs-4" /></a>
          <a href="#" className="text-light me-3"><i className="bi bi-twitter fs-4" /></a>
          <a href="#" className="text-light me-3"><i className="bi bi-instagram fs-4" /></a>
          <a href="#" ><i className="bi bi-linkedin fs-4" /></a>
        </div>
      </div>
    </div>
    <hr className="mt-4" />
    {/* Bottom Bar */}
    <div className="row d-flex justify-content-center">
      <div className="col-md-8 col-lg-8">
        <p className="text-center mt-3 mb-0">
          © 2025 <span className="text-warning fw-bold">Shop Hub</span>. All Rights Reserved.
        </p>
      </div>
    </div>
  </div>
</footer>


<Outlet/>


    </div>
  )
}

export default Footer
