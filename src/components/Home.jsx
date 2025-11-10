import React from 'react'

const Home = () => {
  return (
    <div>


{/* ========== E-Commerce Slider ========== */}
<div id="ecommerceCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval={4000}>
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#ecommerceCarousel" data-bs-slide-to={0} className="active" />
    <button type="button" data-bs-target="#ecommerceCarousel" data-bs-slide-to={1} />
    <button type="button" data-bs-target="#ecommerceCarousel" data-bs-slide-to={2} />
  </div>
  <div className="carousel-inner">
    {/* Slide 1 */}
    <div className="carousel-item active">
      <img src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80" className="d-block w-100" alt="Fashion Sale" />
      <div className="carousel-caption text-start d-none d-md-block bg-dark bg-opacity-50 p-4 rounded-3">
        <h2 className="fw-bold">Winter Collection 2025</h2>
        <p>Discover the latest trends with up to <strong>50% OFF</strong>.</p>
        <a href="#" className="btn btn-light btn-lg mt-2">Shop Now</a>
      </div>
    </div>
    {/* Slide 2 */}
    <div className="carousel-item">
      <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=80" className="d-block w-100" alt="Electronics Sale" />
      <div className="carousel-caption text-center d-none d-md-block bg-dark bg-opacity-50 p-4 rounded-3">
        <h2 className="fw-bold">Top Gadgets &amp; Accessories</h2>
        <p>Upgrade your tech with the latest deals.</p>
        <a href="#" className="btn btn-warning btn-lg mt-2">Shop Electronics</a>
      </div>
    </div>
    {/* Slide 3 */}
    <div className="carousel-item">
      <img src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1600&q=80" className="d-block w-100" alt="Home Decor" />
      <div className="carousel-caption text-end d-none d-md-block bg-dark bg-opacity-50 p-4 rounded-3">
        <h2 className="fw-bold">Decor That Defines You</h2>
        <p>Bring your home to life with elegant styles.</p>
        <a href="#" className="btn btn-primary btn-lg mt-2">Explore Decor</a>
      </div>
    </div>
  </div>
  {/* Controls */}
  <button className="carousel-control-prev" type="button" data-bs-target="#ecommerceCarousel" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" />
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#ecommerceCarousel" data-bs-slide="next">
    <span className="carousel-control-next-icon" />
  </button>
</div>
{/* ========== End E-Commerce Slider ========== */}


{/* ========== Product Section ========== */}
<section className="py-5 bg-light">
  <div className="container">
    <h2 className="text-center fw-bold mb-5">Featured Products</h2>
    <div className="row g-4">
      {/* Product 1 */}
      <div className="col-md-6 col-lg-3">
        <div className="card h-100 shadow-sm border-0">
          <img src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80" className="card-img-top" alt="Product 1" />
          <div className="card-body text-center">
            <h5 className="card-title">Smart Watch</h5>
            <p className="card-text text-muted">Track your health &amp; stay connected.</p>
            <h6 className="fw-bold text-primary">$129.99</h6>
          </div>
          <div className="card-footer bg-transparent border-0 text-center pb-4">
            <button className="btn btn-primary btn-sm me-2"><i className="bi bi-cart-plus" /> Add to Cart</button>
            <button className="btn btn-outline-secondary btn-sm">View</button>
          </div>
        </div>
      </div>
      {/* Product 2 */}
      <div className="col-md-6 col-lg-3">
        <div className="card h-100 shadow-sm border-0">
          <img src="https://images.unsplash.com/photo-1513709630908-7d53f180dde1?auto=format&fit=crop&w=800&q=80" className="card-img-top" alt="Product 2" />
          <div className="card-body text-center">
            <h5 className="card-title">Wireless Headphones</h5>
            <p className="card-text text-muted">Crystal-clear sound and long battery life.</p>
            <h6 className="fw-bold text-primary">$89.99</h6>
          </div>
          <div className="card-footer bg-transparent border-0 text-center pb-4">
            <button className="btn btn-primary btn-sm me-2"><i className="bi bi-cart-plus" /> Add to Cart</button>
            <button className="btn btn-outline-secondary btn-sm">View</button>
          </div>
        </div>
      </div>
      {/* Product 3 */}
      <div className="col-md-6 col-lg-3">
        <div className="card h-100 shadow-sm border-0">
          <img src="https://images.unsplash.com/photo-1606813902915-d09e8b1a9f1d?auto=format&fit=crop&w=800&q=80" className="card-img-top" alt="Product 3" />
          <div className="card-body text-center">
            <h5 className="card-title">Men’s Sneakers</h5>
            <p className="card-text text-muted">Comfortable, stylish, and durable.</p>
            <h6 className="fw-bold text-primary">$69.99</h6>
          </div>
          <div className="card-footer bg-transparent border-0 text-center pb-4">
            <button className="btn btn-primary btn-sm me-2"><i className="bi bi-cart-plus" /> Add to Cart</button>
            <button className="btn btn-outline-secondary btn-sm">View</button>
          </div>
        </div>
      </div>
      {/* Product 4 */}
      <div className="col-md-6 col-lg-3">
        <div className="card h-100 shadow-sm border-0">
          <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80" className="card-img-top" alt="Product 4" />
          <div className="card-body text-center">
            <h5 className="card-title">Leather Backpack</h5>
            <p className="card-text text-muted">Premium design for work or travel.</p>
            <h6 className="fw-bold text-primary">$149.99</h6>
          </div>
          <div className="card-footer bg-transparent border-0 text-center pb-4">
            <button className="btn btn-primary btn-sm me-2"><i className="bi bi-cart-plus" /> Add to Cart</button>
            <button className="btn btn-outline-secondary btn-sm">View</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
{/* ========== End Product Section ========== */}



{/* ========== More Product Section ========== */}
<section className="py-5 bg-light">
  <div className="container">
    <h2 className="text-center fw-bold mb-5">Our Best Sellers</h2>
    <div className="row g-4">
      {/* Product 1 */}
      <div className="col-md-6 col-lg-3">
        <div className="card h-100 border-0 shadow-sm">
          <img src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80" className="card-img-top" alt="Smart Watch" />
          <div className="card-body text-center">
            <h5 className="card-title">Smart Watch</h5>
            <p className="text-muted">Track fitness &amp; stay connected.</p>
            <h6 className="fw-bold text-primary">$129.99</h6>
          </div>
          <div className="card-footer text-center bg-white border-0">
            <button className="btn btn-primary btn-sm me-2"><i className="bi bi-cart" /> Add</button>
            <button className="btn btn-outline-dark btn-sm">View</button>
          </div>
        </div>
      </div>
      {/* Product 2 */}
      <div className="col-md-6 col-lg-3">
        <div className="card h-100 border-0 shadow-sm">
          <img src="https://images.unsplash.com/photo-1552321554-5a87c50b4d25?auto=format&fit=crop&w=800&q=80" className="card-img-top" alt="Shoes" />
          <div className="card-body text-center">
            <h5 className="card-title">Running Shoes</h5>
            <p className="text-muted">Lightweight comfort for daily wear.</p>
            <h6 className="fw-bold text-primary">$79.99</h6>
          </div>
          <div className="card-footer text-center bg-white border-0">
            <button className="btn btn-primary btn-sm me-2"><i className="bi bi-cart" /> Add</button>
            <button className="btn btn-outline-dark btn-sm">View</button>
          </div>
        </div>
      </div>
      {/* Product 3 */}
      <div className="col-md-6 col-lg-3">
        <div className="card h-100 border-0 shadow-sm">
          <img src="https://images.unsplash.com/photo-1588421357574-87938a86fa29?auto=format&fit=crop&w=800&q=80" className="card-img-top" alt="Lamp" />
          <div className="card-body text-center">
            <h5 className="card-title">Modern Lamp</h5>
            <p className="text-muted">Add a cozy touch to your room.</p>
            <h6 className="fw-bold text-primary">$39.99</h6>
          </div>
          <div className="card-footer text-center bg-white border-0">
            <button className="btn btn-primary btn-sm me-2"><i className="bi bi-cart" /> Add</button>
            <button className="btn btn-outline-dark btn-sm">View</button>
          </div>
        </div>
      </div>
      {/* Product 4 */}
      <div className="col-md-6 col-lg-3">
        <div className="card h-100 border-0 shadow-sm">
          <img src="https://images.unsplash.com/photo-1616627564667-1b7c8d7639d5?auto=format&fit=crop&w=800&q=80" className="card-img-top" alt="Perfume" />
          <div className="card-body text-center">
            <h5 className="card-title">Luxury Perfume</h5>
            <p className="text-muted">Long-lasting fragrance for every mood.</p>
            <h6 className="fw-bold text-primary">$54.99</h6>
          </div>
          <div className="card-footer text-center bg-white border-0">
            <button className="btn btn-primary btn-sm me-2"><i className="bi bi-cart" /> Add</button>
            <button className="btn btn-outline-dark btn-sm">View</button>
          </div>
        </div>
      </div>
      {/* Product 5 */}
      <div className="col-md-6 col-lg-3">
        <div className="card h-100 border-0 shadow-sm">
          <img src="https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=800&q=80" className="card-img-top" alt="Camera" />
          <div className="card-body text-center">
            <h5 className="card-title">DSLR Camera</h5>
            <p className="text-muted">Capture your memories in HD quality.</p>
            <h6 className="fw-bold text-primary">$499.99</h6>
          </div>
          <div className="card-footer text-center bg-white border-0">
            <button className="btn btn-primary btn-sm me-2"><i className="bi bi-cart" /> Add</button>
            <button className="btn btn-outline-dark btn-sm">View</button>
          </div>
        </div>
      </div>
      
      {/* Product 6 */}
      <div className="col-md-6 col-lg-3">
        <div className="card h-100 border-0 shadow-sm">
          <img src="https://images.unsplash.com/photo-1575936123452-b67c3203c357?auto=format&fit=crop&w=800&q=80" className="card-img-top" alt="Headphones" />
          <div className="card-body text-center">
            <h5 className="card-title">Noise-Cancel Headphones</h5>
            <p className="text-muted">Immersive sound experience.</p>
            <h6 className="fw-bold text-primary">$99.99</h6>
          </div>
          <div className="card-footer text-center bg-white border-0">
            <button className="btn btn-primary btn-sm me-2"><i className="bi bi-cart" /> Add</button>
            <button className="btn btn-outline-dark btn-sm">View</button>
          </div>
        </div>
      </div>
      {/* Product 7 */}
      <div className="col-md-6 col-lg-3">
        <div className="card h-100 border-0 shadow-sm">
          <img src="https://images.unsplash.com/photo-1622396481618-56c5c9ff52f7?auto=format&fit=crop&w=800&q=80" className="card-img-top" alt="Watch" />
          <div className="card-body text-center">
            <h5 className="card-title">Classic Analog Watch</h5>
            <p className="text-muted">Timeless elegance for any outfit.</p>
            <h6 className="fw-bold text-primary">$89.99</h6>
          </div>
          <div className="card-footer text-center bg-white border-0">
            <button className="btn btn-primary btn-sm me-2"><i className="bi bi-cart" /> Add</button>
            <button className="btn btn-outline-dark btn-sm">View</button>
          </div>
        </div>
      </div>
      {/* Product 8 */}
      <div className="col-md-6 col-lg-3">
        <div className="card h-100 border-0 shadow-sm">
          <img src="https://images.unsplash.com/photo-1616627451632-5f2e586dc8d4?auto=format&fit=crop&w=800&q=80" className="card-img-top" alt="Sofa" />
          <div className="card-body text-center">
            <h5 className="card-title">Comfort Sofa</h5>
            <p className="text-muted">Modern design for your living room.</p>
            <h6 className="fw-bold text-primary">$699.99</h6>
          </div>
          <div className="card-footer text-center bg-white border-0">
            <button className="btn btn-primary btn-sm me-2"><i className="bi bi-cart" /> Add</button>
            <button className="btn btn-outline-dark btn-sm">View</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
{/* ========== End Product Section ========== */}







    </div>
  )
}

export default Home
