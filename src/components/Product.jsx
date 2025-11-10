import React from 'react'

const Product = () => {
  return (
    <div>
      

{/* ===== Product List Section ===== */}
<section className="py-5">
  <div className="container">
    <div className="text-center mb-5">
      <h2 className="fw-bold text-uppercase text-warning">Our Products</h2>
      <p className="text-muted">Browse our best-selling items and latest arrivals</p>
    </div>
    <div className="row g-4">
      {/* Product 1 */}
      <div className="col-sm-6 col-md-4  col-lg-3 raw-mt-1">
        <div className="card product-card "  >
          <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"   className="card-img-top product-img productimg" alt="Sneakers" />
          <div className="card-body text-center">
            <h6 className="card-title fw-bold">Running Sneakers</h6>
            <p className="text-muted mb-1">₹2,499</p>
            <button className="btn btn-warning btn-sm w-100">
              <i className="bi bi-cart" /> Add to Cart
            </button>
          </div>
        </div>
      </div>
      {/* Product 2 */}
      <div className="col-sm-6 col-md-4 col-lg-3 raw-mt-1">
        <div className="card product-card">
          <img src='assets\shopping-hug-logo_48832-5207-removebg-preview.png' className="card-img-top product-img productimg" alt="Headphones" />
          <div className="card-body text-center">
            <h6 className="card-title fw-bold">Wireless Headphones</h6>
            <p className="text-muted mb-1">₹3,799</p>
            <button className="btn btn-warning btn-sm w-100">
              <i className="bi bi-cart" /> Add to Cart
            </button>
          </div>
        </div>
      </div>
      {/* Product 3 */}
      <div className="col-sm-6 md-md-4 col-lg-3 raw-mt-1">
        <div className="card product-card">
          <img src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f"  className="card-img-top product-img productimg" alt="Smart Watch" />
          <div className="card-body text-center">
            <h6 className="card-title fw-bold">Smart Watch</h6>
            <p className="text-muted mb-1">₹4,299</p>
            <button className="btn btn-warning btn-sm w-100">
              <i className="bi bi-cart" /> Add to Cart
            </button>
          </div>
        </div>
      </div>
      {/* Product 4 */}
      <div className="col-sm-6 col-md-4 col-lg-3 raw-mt-2">
        <div className="card product-card">
          <img src="https://images.unsplash.com/photo-1618354691438-25bc04584c23"   className="card-img-top product-img productimg" alt="Backpack" />
          <div className="card-body text-center">
            <h6 className="card-title fw-bold">Leather Backpack</h6>
            <p className="text-muted mb-1">₹2,199</p>
            <button className="btn btn-warning btn-sm w-100">
              <i className="bi bi-cart" /> Add to Cart
            </button>
          </div>
        </div>
      </div>
      {/* Add More Products */}
      {/* Just copy a "col" block above and replace the image, title, and price */}
    </div>
  </div>
</section>






    </div>
  )
}

export default Product
