import React from 'react'

const Contect = () => {
  return (
    <div>
      
{/* Contact Section */}
<div className="container contact-container">
  <h3 className="text-center mb-4">Contact Us</h3>
  <p className="text-center text-muted mb-4">
    We'd love to hear from you! Please fill out the form below and we'll get in touch soon.
  </p>
  <form action="#" method="POST">
    <div className="row g-3">
      <div className="col-md-6">
        <label htmlFor="name" className="form-label">Your Name</label>
        <input type="text" className="form-control" id="name" placeholder="Enter your name" required />
      </div>
      <div className="col-md-6">
        <label htmlFor="email" className="form-label">Your Email</label>
        <input type="email" className="form-control" id="email" placeholder="Enter your email" required />
      </div>
    </div>
    <div className="mt-3">
      <label htmlFor="subject" className="form-label">Subject</label>
      <input type="text" className="form-control" id="subject" placeholder="Enter subject" required />
    </div>
    <div className="mt-3">
      <label htmlFor="message" className="form-label">Message</label>
      <textarea className="form-control" id="message" rows={5} placeholder="Type your message..." required defaultValue={""} />
    </div>
    <div className="d-grid mt-4">
      <button type="submit" className="btn btn-primary">Send Message</button>
    </div>
  </form>
  {/* Map Section */}
  <div className="map-container mt-5">
    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0194470579614!2d-122.41941508468286!3d37.77492927975973!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808d8d88d3c9%3A0xb8a3d6f111b2b83a!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1633624842119!5m2!1sen!2sus" width="100%" height={300} style={{border: 0}} allowFullScreen loading="lazy">
    </iframe>
  </div>
</div>






    </div>
  )
}

export default Contect
