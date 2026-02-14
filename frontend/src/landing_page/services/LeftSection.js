import React from "react";
// import brandImg from "../../assets/brand.png"; // apni image yaha rakho

function LeftSection() {
  return (
    <div className="py-5" style={{ backgroundColor: "#f8f9fa" }}>
      <div className="container">
        <div className="row align-items-center">

          {/* Left Content */}
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h2 className="fw-bold mb-4" style={{ color: "#0d1b3d" }}>
              Brand Identity
            </h2>

            <ul className="list-unstyled">
              <li className="mb-3 d-flex align-items-center">
                <span className="me-2 text-danger fs-5">✔</span>
                <span className="fs-5 text-success">Graphic Designs</span>
              </li>

              <li className="mb-3 d-flex align-items-center">
                <span className="me-2 text-danger fs-5">✔</span>
                <span className="fs-5 text-success">Logo Design</span>
              </li>

              <li className="mb-3 d-flex align-items-center">
                <span className="me-2 text-danger fs-5">✔</span>
                <span className="fs-5 text-success">Brochure & Flyer Design</span>
              </li>

              <li className="mb-3 d-flex align-items-center">
                <span className="me-2 text-danger fs-5">✔</span>
                <span className="fs-5 text-success">Responsive Website Design</span>
              </li>
            </ul>
          </div>

          {/* Right Image */}
          <div className="col-lg-6 text-center">
            <img
              src="/media/brand.webp"
              alt="Brand Identity"
              className="img-fluid"
              style={{ maxHeight: "450px" }}
            />
          </div>

        </div>
      </div>
    </div>
  );
}

export default LeftSection;
