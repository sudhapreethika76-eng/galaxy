import React from 'react';
import { Link } from 'react-router-dom';

import icon from '../assets/images/icon.avif';


import image2 from '../assets/images/simg1.avif';
import image3 from '../assets/images/simg2.jpg';
import image4 from '../assets/images/simg3.jpg';
import image5 from '../assets/images/bimg1.jpg';
import image6 from '../assets/images/bimg2.jpg';
import image7 from '../assets/images/bimg3.avif';

import image8 from '../assets/images/pimg1.jpg';
import image9 from '../assets/images/pimg2.avif';
import image10 from '../assets/images/pimg3.jpg';
import image11 from '../assets/images/pimg4.jpg';
import image12 from '../assets/images/pimg5.jpg';
import image13 from '../assets/images/pimg6.avif';
import image14 from '../assets/images/pimg7.jpg';
import image15 from '../assets/images/pimg8.jpg';
import image16 from '../assets/images/pimg9.jpg';
import image17 from '../assets/images/pimg10.jpg';










import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function Products() {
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
                   to="/"
                   className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                 ></Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
      

      
      
          


        <section className="py-5 bg-white">
  <div className="container text-center">
    <h2 className="text-muted mb-1" data-aos="flip-left">Our Categories</h2>
    <h4 className="mb-4">Shop By <span className="text-primary">Category</span></h4>

    <div id="categoryCarousel" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner">

    
        <div className="carousel-item active">
          <div className="row justify-content-center">

            <div className="col-6 col-md-2">
              <img src={image2} className="category-img" alt="Mobiles" />
              <h6 className="mt-3">Laptop</h6>
              <p className="text-muted small">20 Products</p>
            </div>

            <div className="col-6 col-md-2">
              <img src={image3} className="category-img" alt="Watch" />
              <h6 className="mt-3">Mouse</h6>
              <p className="text-muted small">15 Products</p>
            </div>

            <div className="col-6 col-md-2">
              <img src={image4} className="category-img" alt="Earbuds" />
              <h6 className="mt-3">Keyboard</h6>
              <p className="text-muted small">18 Products</p>
            </div>

            <div className="col-6 col-md-2">
              <img src={image5} className="category-img" alt="Speakers" />
              <h6 className="mt-3">Smartwatch</h6>
              <p className="text-muted small">10 Products</p>
            </div>

            <div className="col-6 col-md-2">
              <img src={image6} className="category-img" alt="Accessories" />
              <h6 className="mt-3">Speaker</h6>
              <p className="text-muted small">25 Products</p>
            </div>

          </div>
        </div>

        
        <div className="carousel-item">
          <div className="row justify-content-center">

            <div className="col-6 col-md-2">
              <img src={image7} className="category-img" alt="Chargers" />
              <h6 className="mt-3">Neckband Earphones</h6>
              <p className="text-muted small">12 Products</p>
            </div>

            <div className="col-6 col-md-2">
              <img src={image8} className="category-img" alt="Powerbank" />
              <h6 className="mt-3">Iphone</h6>
              <p className="text-muted small">9 Products</p>
            </div>

            <div className="col-6 col-md-2">
              <img src={image9} className="category-img" alt="Gaming" />
              <h6 className="mt-3">Oneplus12</h6>
              <p className="text-muted small">8 Products</p>
            </div>

            <div className="col-6 col-md-2">
              <img src={image10} className="category-img" alt="Tablet" />
              <h6 className="mt-3">Smart Watch</h6>
              <p className="text-muted small">6 Products</p>
            </div>

            <div className="col-6 col-md-2">
              <img src={image11} className="category-img" alt="Camera" />
              <h6 className="mt-3">Camera</h6>
              <p className="text-muted small">5 Products</p>
            </div>

          </div>
        </div>

      </div>

      
      <button className="carousel-control-prev" type="button" data-bs-target="#categoryCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon bg-primary rounded-circle p-3"></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#categoryCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon bg-primary rounded-circle p-3"></span>
      </button>
    </div>
  </div>
</section>


  

<section className="py-4">
  <div className="container">

    <h2 className="text-center mb-4 "data-aos="flip-left">
      Our <span className="text-primary">Products</span>
    </h2>

    <div className="row g-4">

      
      <div className="col-6 col-lg-3 text-center"data-aos="flip-up">
        <div className="p-3 border rounded">
          <img src={image7} className="img-fluid mb-2" alt="Mobile" />
          <h6 className="mb-1">Neckband Earphone</h6>
          <p className="text-muted small">₹79,999</p>
          <button className="btn btn-sm btn-primary">View</button>
        </div>
      </div>

      
      <div className="col-6 col-lg-3 text-center"data-aos="flip-up">
        <div className="p-3 border rounded">
          <img src={image8} className="img-fluid mb-2" alt="Watch" />
          <h6 className="mb-1">Iphone</h6>
          <p className="text-muted small">₹4,999</p>
          <button className="btn btn-sm btn-primary">View</button>
        </div>
      </div>

      
      <div className="col-6 col-lg-3 text-center"data-aos="flip-up">
        <div className="p-3 border rounded">
          <img src={image9} className="img-fluid mb-2" alt="Earbuds" />
          <h6 className="mb-1">Oneplus12</h6>
          <p className="text-muted small">₹2,499</p>
          <button className="btn btn-sm btn-primary">View</button>
        </div>
      </div>

    
      <div className="col-6 col-lg-3 text-center"data-aos="flip-up">
        <div className="p-3 border rounded">
          <img src={image10} className="img-fluid mb-2" alt="Speaker" />
          <h6 className="mb-1">SmartWatch</h6>
          <p className="text-muted small">₹1,999</p>
          <button className="btn btn-sm btn-primary">View</button>
        </div>
      </div>



      <div className="col-6 col-lg-3 text-center"data-aos="flip-up">
        <div className="p-3 border rounded">
          <img src={image11} className="img-fluid mb-2" alt="Earbuds" />
          <h6 className="mb-1">Camera</h6>
          <p className="text-muted small">₹2,499</p>
          <button className="btn btn-sm btn-primary">View</button>
        </div>
      </div>

    
      <div className="col-6 col-lg-3 text-center"data-aos="flip-up">
        <div className="p-3 border rounded">
          <img src={image12} className="img-fluid mb-2" alt="Speaker" />
          <h6 className="mb-1">Wireless Neckband</h6>
          <p className="text-muted small">₹1,999</p>
          <button className="btn btn-sm btn-primary">View</button>
        </div>
      </div>



      <div className="col-6 col-lg-3 text-center"data-aos="flip-up">
        <div className="p-3 border rounded">
          <img src={image13} className="img-fluid mb-2" alt="Earbuds" />
          <h6 className="mb-1">Wireless Headphone</h6>
          <p className="text-muted small">₹2,499</p>
          <button className="btn btn-sm btn-primary">View</button>
        </div>
      </div>

      
      <div className="col-6 col-lg-3 text-center"data-aos="flip-up">
        <div className="p-3 border rounded">
          <img src={image14} className="img-fluid mb-2" alt="Speaker" />
          <h6 className="mb-1">Wireless Earbuds</h6>
          <p className="text-muted small">₹1,999</p>
          <button className="btn btn-sm btn-primary">View</button>
        </div>
      </div>


      <div className="col-6 col-lg-3 text-center"data-aos="flip-up">
        <div className="p-3 border rounded">
          <img src={image15} className="img-fluid mb-2" alt="Earbuds" />
          <h6 className="mb-1">Powerbank</h6>
          <p className="text-muted small">₹2,499</p>
          <button className="btn btn-sm btn-primary">View</button>
        </div>
      </div>

      
      <div className="col-6 col-lg-3 text-center"data-aos="flip-up">
        <div className="p-3 border rounded">
          <img src={image16} className="img-fluid mb-2" alt="Speaker" />
          <h6 className="mb-1">Smart Fitness Band</h6>
          <p className="text-muted small">₹1,999</p>
          <button className="btn btn-sm btn-primary">View</button>
        </div>
      </div>

       <div className="col-6 col-lg-3 text-center"data-aos="flip-up">
        <div className="p-3 border rounded">
          <img src={image17} className="img-fluid mb-2" alt="Speaker" />
          <h6 className="mb-1">Speaker</h6>
          <p className="text-muted small">₹1,999</p>
          <button className="btn btn-sm btn-primary">View</button>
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

export default Products;
   
       






  
    
    
    