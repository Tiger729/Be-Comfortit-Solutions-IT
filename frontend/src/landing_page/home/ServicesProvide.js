import React from 'react';

function ServicesProvide() {
  return (
    <section className="py-5" style={{ backgroundColor: "#f4f6fb" }}>
      <div className="container">
        <div className="row align-items-center">

          {/* Left Side */}
          <div className="col-lg-6">
            <h2 className="fw-bold mb-4" style={{ fontSize: "40px" }}>
              Services We Provide
            </h2>

            <p className="text-muted mb-4">
              We always follow the latest Methodology to make the bridge between 
              our client ideas and our execution. That help to deliver the best 
              quality product and fulfil the client expectation on Time.
            </p>

            <p className="fw-semibold">We are specialized in:</p>

            <ul className="list-unstyled mt-3">
              <li className="mb-2">
                <i className="bi bi-check-circle-fill text-danger me-2"></i>
                Brand Identity Development
              </li>

              <li className="mb-2">
                <i className="bi bi-check-circle-fill text-danger me-2"></i>
                Website Design & Development
              </li>

              <li className="mb-2">
                <i className="bi bi-check-circle-fill text-danger me-2"></i>
                Ecommerce Development
              </li>

              <li className="mb-2">
                <i className="bi bi-check-circle-fill text-danger me-2"></i>
                Custom CRM Solution Development
              </li>

              <li className="mb-2">
                <i className="bi bi-check-circle-fill text-danger me-2"></i>
                Mobile Application Development
              </li>

              <li className="mb-2">
                <i className="bi bi-check-circle-fill text-danger me-2"></i>
                Digital Marketing
              </li>
            </ul>

            <button className="btn btn-danger px-4 py-2 mt-3 rounded-pill">
              FIND OUT MORE
            </button>
          </div>

          {/* Right Side Image */}
          <div className="col-lg-6 text-center mt-4 mt-lg-0">
            <img
              src="/media/webdevelopment.png"
              alt="developer"
              className="img-fluid"
              style={{ maxWidth: "400px" }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default ServicesProvide;
