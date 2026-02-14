import React from "react";
import { Link } from "react-router-dom";


function Hero() {
  return (
    <section className="hero-section py-5">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Content */}
          <div className="col-lg-6">
            <h1 className="fw-bold display-5 text-dark mb-4">
              Transform Your <br />
              Business With <br />
              Powerful IT Solutions <br />
              & Professional Training
            </h1>

            <p className="text-muted fs-5 mb-4">
              At <strong>BeComfort IT Solutions</strong>, we deliver high-quality 
              IT services, web development, mobile apps, CRM solutions, digital marketing, 
              and practical online bidder training & industrial training to help 
              businesses and students grow with confidence.
            </p>

            <div className="d-flex gap-3">
              < Link to="/contact" className="btn btn-warning px-4 py-2">
                Get In Touch
              </Link>

              <Link to="/signup" className="btn btn-outline-warning px-4 py-2">
                Request Demo
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="col-lg-6 text-center">
            <img
              src="/media/banner-img1.png"
              alt="Hero"
              className="img-fluid"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
