import React ,{useEffect}from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.avif';
import image1 from '../assets/images/caimg3.jpg';



import image4 from '../assets/images/simg3.jpg';
import image5 from '../assets/images/bimg1.jpg';



import AOS from 'aos';
import 'aos/dist/aos.css';






import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Home() {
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
      <section
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${image1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '90vh',
        }}
      >
        <div className="bg-dark bg-opacity-50 p-5 rounded data-aos="fade-right
     data-aos-offset="300"
     data-aos-easing="ease-in-sine">
          <h5 className="display-4 fw-bold mb-2">Latest Gadgets for Your Smart Life</h5>
          <p className="lead mb-2">
            Explore Smartphones, Smart Watches, and Accessories at the Best Prices.
          </p>
          <Link to="/products" className="btn btn-light btn-lg rounded-pill px-4">
            View Products
          </Link>
        </div>
      </section>

      
      
          




      <section className="py-5">
  <div className="container">
    <div className="row g-4">



       {/* Card 1 */}
      <div className="col-md-6" data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="2000">
        <div className="d-flex align-items-center justify-content-between bg-light rounded-4 p-4 shadow-sm">

          <div>
            <span className="badge bg-warning text-dark mb-2">Flat 25% Discount</span>
            <h3 className="fw-bold">
              Special <span className="text-primary">Mobile Deals</span>
            </h3>
            <p className="text-muted">
              Upgrade to the latest smartphones with exclusive showroom offers.
            </p>
            <button className="btn btn-primary">Shop Now →</button>
          </div>

          <img
            src={image4}
            alt="Mobiles"
            className="img-fluid ms-3"
            style={{ maxWidth: "150px" }}
          />
        </div>
      </div>

      
      {/* Card 2 */}
      <div className="col-md-6"data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="2000">
        <div className="d-flex align-items-center justify-content-between bg-primary text-white rounded-4 p-4 shadow-sm">

          <div>
            <span className="badge bg-success mb-2">Flat 20% Discount</span>
            <h3 className="fw-bold">
              Save Big on <span className="text-warning">Accessories</span>
            </h3>
            <p className="text-white-50">
              Get amazing deals on earbuds, watches and premium gadgets.
            </p>
            <button className="btn btn-light">Shop Now →</button>
          </div>

          <img
            src={image5}
            alt="Accessories"
            className="img-fluid ms-3"
            style={{ maxWidth: "150px" }}
          />
        </div>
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

export default Home;
