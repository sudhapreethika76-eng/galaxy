import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.avif';



import image2 from '../assets/images/fimg1.avif';
import image3 from '../assets/images/fimg2.avif';









import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Contact() {
  return (
    <>
    
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'blue' }}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
            GALAXY
          </Link>

          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/products" className="nav-link text-white">Products</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/about" className="nav-link text-white">About Us</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/contact" className="nav-link text-white">Contact Us</Link>
              </li>
            
          
        

      

      {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        
        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
      

      
      
          


        
      
<section class="py-5 bg-light">
  <div class="container">

    
    <div class="text-center mb-5">
      <h2 class="fw-bold">Contact <span class="text-primary">Us</span></h2>
      <p class="text-muted">Have questions about our gadgets? We'd love to hear from you.</p>
    </div>

    <div class="row g-4">

      
      <div class="col-md-5">
        <div class="bg-white p-4 rounded shadow-sm h-100">

          <h5 class="fw-bold mb-3">Get In Touch</h5>

          <p class="mb-2"><strong>📍 Address:</strong><br></br>
            21 Tech Street, Chennai, India
          </p>

          <p class="mb-2"><strong>📞 Phone:</strong><br></br>
            +91 98765 43210
          </p>

          <p class="mb-2"><strong>📧 Email:</strong><br></br>
            support@gadgetworld.com
          </p>

          <p class="mb-0"><strong>🕒 Working Hours:</strong><br></br>
            Mon – Sat : 10:00 AM – 8:00 PM
          </p>

        </div>
      </div>

      
      <div class="col-md-7">
        <div class="bg-white p-4 rounded shadow-sm">

          <h5 class="fw-bold mb-3">Send a Message</h5>

          <form>
            <div class="row">
              <div class="col-md-6 mb-3">
                <input type="text" class="form-control" placeholder="Your Name"/>
              </div>
              <div class="col-md-6 mb-3">
                <input type="email" class="form-control" placeholder="Your Email"/>
              </div>
            </div>

            <div class="mb-3">
              <input type="text" class="form-control" placeholder="Subject"/>
            </div>

            <div class="mb-3">
              <textarea class="form-control" rows="5" placeholder="Your Message"></textarea>
            </div>

            <button type="submit" class="btn btn-primary px-4">
              Send Message
            </button>
          </form>

        </div>
      </div>

    </div>

  </div>
</section>







<section className="container my-5">

  <h5 className="text-center mb-4 fw-bold"> Follow us on Insta</h5>

  <div className="row g-3 justify-content-center">

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image2} className="img-fluid rounded" alt="Instagram 1"/>
    </div>

    
    <div className="col-6 col-sm-4 col-md-3">
      <img src={image3} className="img-fluid rounded" alt="Instagram 2"/>
    </div>

    

    

  </div>
  </section>
















      
          <footer class="bg-dark text-light pt-5">
  <div class="container">

    <div class="row gy-4">


      <div class="col-md-4">
        <h4 class="fw-bold text-warning">GadgetZone</h4>
        <p class="text-muted">
          Your one-stop destination for the latest smartphones, smart watches,
          earbuds, speakers, and accessories.
        </p>
      </div>

    
      <div class="col-md-2">
        <h6 class="fw-semibold mb-3">Quick Links</h6>
        <ul class="list-unstyled">
          <li><a href="#" class="text-decoration-none text-light">Home</a></li>
          <li><a href="#" class="text-decoration-none text-light">Products</a></li>
          <li><a href="#" class="text-decoration-none text-light">Offers</a></li>
          <li><a href="#" class="text-decoration-none text-light">Contact</a></li>
        </ul>
      </div>

    
      <div class="col-md-3">
        <h6 class="fw-semibold mb-3">Categories</h6>
        <ul class="list-unstyled">
          <li>Smartphones</li>
          <li>Smart Watches</li>
          <li>Earbuds</li>
          <li>Speakers</li>
        </ul>
      </div>

      
      <div class="col-md-3">
        <h6 class="fw-semibold mb-3">Contact Us</h6>
        <p class="mb-1">📍 Chennai, India</p>
        <p class="mb-1">📞 +91 98765 43210</p>
        <p class="mb-0">📧 support@gadgetzone.com</p>
      </div>

    </div>

    
    <hr class="border-secondary my-4"></hr>

    
    <div class="d-flex flex-column flex-md-row justify-content-between align-items-center pb-3">
      <p class="mb-2 mb-md-0 text-muted">
        © 2026 GadgetZone. All Rights Reserved.
      </p>

      <div>
        <a href="#" class="text-light me-3 text-decoration-none">Privacy Policy</a>
        <a href="#" class="text-light text-decoration-none">Terms & Conditions</a>
      </div>
    </div>

  </div>
</footer>






  
    
    
    
      

          
    </>
  );
}

export default Contact;

      
