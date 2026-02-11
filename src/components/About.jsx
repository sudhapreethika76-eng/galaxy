
import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.avif';


import image7 from '../assets/images/bimg3.avif';

import image8 from '../assets/images/pimg1.jpg';
import image9 from '../assets/images/pimg2.avif';
import image10 from '../assets/images/pimg3.jpg';



import image19 from '../assets/images/vimg1.avif';


import image1 from '../assets/images/cimg1.avif';
import image2 from '../assets/images/cimg2.jpg';
import image3 from '../assets/images/cimg3.avif';
import image4 from '../assets/images/cimg4.jpg';
import image5 from '../assets/images/cimg5.jpg';

import image11 from '../assets/images/limg1.jpg';
import image12 from '../assets/images/limg2.jpg';
import image13 from '../assets/images/limg3.avif';









import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function About() {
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
            to="/Contact"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
      
      
      
          



 <section class="py-5">
  <div class="container">
    <div class="row align-items-center">

    
      <div class="col-lg-6">
        <div class="about-images">

          <div class="img-box img1">
            <img src={image7} class="img-fluid" alt=""/>
          </div>

          <div class="img-box img2">
            <img src={image8} class="img-fluid" alt=""/>
          </div>

          <div class="img-box img3">
            <img src={image9} class="img-fluid" alt=""/>
          </div>

          <div class="img-box img4">
            <img src={image10} class="img-fluid" alt=""/>
          </div>

        </div>
      </div>

      
      <div class="col-lg-6">
        <h2 class="text-muted mb-2">ABOUT GALAXY</h2>

        <h4 class="fw-bold">
          Your Journey to <span class="text-warning">Effortless Elegance</span>
        </h4>

        <p class="text-muted mt-3">
          Discover smart gadgets designed to simplify your lifestyle.
          From audio wearables to smart accessories, we bring innovation,
          quality and comfort together for everyday use.
        </p>

        
        <div class="stats-box mt-4 d-flex justify-content-between text-center">
          <div>
            <h4 class="fw-bold">24+</h4>
            <small>Categories</small>
          </div>

          <div>
            <h4 class="fw-bold">2500+</h4>
            <small>Products</small>
          </div>

          <div>
            <h4 class="fw-bold">99%</h4>
            <small>Satisfied Customers</small>
          </div>
        </div>

        <p class="mt-4 fw-semibold">— Galaxy Showroom Team</p>
      </div>

    </div>
  </div>
</section>


      

           
    
      
      <section class="py-5 bg-light">
  <div class="container">

    <div class="row align-items-center">


      <div class="col-lg-6">

        <h3 class="text-uppercase text-muted">Who We Are</h3>

        <h2 class="fw-bold mb-3">
          Discover Smart Technology <span class="text-primary">With Us</span>
        </h2>

        <p class="text-muted">
          Our gadgets showroom offers the newest innovations in smartphones,
          audio devices, wearables, and accessories. We focus on quality,
          performance, and affordability to make technology accessible to everyone.
        </p>

        <p class="text-muted">
          From everyday essentials to premium upgrades, we help customers
          stay connected, productive, and entertained with trusted brands.
        </p>


        <div class="row mt-4">

          

          <div class="col-sm-6 mb-3">
            <div class="d-flex">
              <div class="me-3">
                <span class="badge bg-primary p-2">✔</span>
              </div>
              <div>
                <h6>Trusted Brands</h6>
                <small class="text-muted">Only genuine products</small>
              </div>
            </div>
          </div>

          <div class="col-sm-6 mb-3">
            <div class="d-flex">
              <div class="me-3">
                <span class="badge bg-primary p-2">✔</span>
              </div>
              <div>
                <h6>Customer Support</h6>
                <small class="text-muted">Friendly in-store assistance</small>
              </div>
            </div>
          </div>

        </div>

        <a href="#" class="btn btn-primary mt-3">Visit Showroom</a>

      </div>

      
      <div class="col-lg-6 mt-4 mt-lg-0 text-center">
        <img src={image19} class="img-fluid rounded" alt="Gadgets"/>
      </div>

    </div>

  
    

  </div>
</section>

      





    <h3 class="fw-semibold mb-4">Our Loyal Customers</h3>

    
    <div class="d-flex justify-content-center gap-3 mb-4">
      <img src={image1} class="rounded-circle" width="60" height="60"/>
      <img src={image2} class="rounded-circle" width="60" height="60"/>
      <img src={image3} class="rounded-circle border border-3 border-dark" width="70" height="70"/>
      <img src={image4} class="rounded-circle" width="60" height="60"/>
      <img src={image5} class="rounded-circle" width="60" height="60"/>
    </div>

    
    <h4 class="fw-bold">The Best Thing I’ve Used for My Gadgets!</h4>
    <p class="text-muted w-75 mx-auto">
      Amazing product quality and fast delivery. I always find the latest tech here at the best price.
    </p>

    
    <div class="text-warning fs-5 mb-2">★★★★★ <span class="text-dark fs-6">5.0</span></div>

    <h6 class="fw-bold mb-0">Rahul Mehta</h6>
    <small class="text-muted">Happy Customer</small>

  
   



<section class="py-5">
  <div class="container">

  
    <div class="d-flex justify-content-between align-items-center mb-4">
      <div>
  
        <h2 class="fw-bold">Our Latest <span class="text-warning">News & Blogs</span></h2>
      </div>
      <a href="#" class="btn btn-success rounded-pill px-4">View All Blogs</a>
    </div>

  
    <div class="row g-4">

    
      <div class="col-md-4">
        <img src={image11} class="img-fluid rounded mb-3"/>
        <span class="badge bg-success mb-2">Tech</span>
        <p class="text-muted mb-1">Admin • 22 Jan 2025</p>
        
      </div>

      
      <div class="col-md-4">
        <img src={image12} class="img-fluid rounded mb-3"/>
        <span class="badge bg-success mb-2">Accessories</span>
        <p class="text-muted mb-1">Admin • 21 Jan 2025</p>
  
  
      </div>

      
      <div class="col-md-4">
        <img src={image13} class="img-fluid rounded mb-3"/>
        <span class="badge bg-success mb-2">Gadgets</span>
        <p class="text-muted mb-1">Admin • 20 Jan 2025</p>
        
        
      </div>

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

export default About;

      
      


        

      






  
    
    
    