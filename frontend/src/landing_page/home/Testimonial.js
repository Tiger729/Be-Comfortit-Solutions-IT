import React from "react";

function Testimonial() {
  return (
    <section className="py-5 position-relative" style={{ background: "#f4f6fb" }}>
      <div className="container position-relative">

        {/* Watermark Text */}
        <h1
          className="position-absolute top-50 start-50 translate-middle fw-bold"
          style={{
            fontSize: "120px",
            color: "#000",
            opacity: "0.03",
            zIndex: 0,
            whiteSpace: "nowrap"
          }}
        >
          Becomfort
        </h1>

        {/* Heading */}
        <div className="text-center mb-5 position-relative" style={{ zIndex: 1 }}>
          <h2 className="fw-bold">Testimonial</h2>
          <div
            style={{
              width: "80px",
              height: "3px",
              backgroundColor: "#0d1b2a",
              margin: "10px auto"
            }}
          ></div>
        </div>

        {/* Carousel */}
        <div
          id="testimonialCarousel"
          className="carousel slide position-relative"
          data-bs-ride="carousel"
          style={{ zIndex: 1 }}
        >
          <div className="carousel-inner">

            {/* Slide 1 */}
            <div className="carousel-item active">
              <div className="row g-4">

                {/* Card 1 */}
                <div className="col-lg-6">
                  <div className="bg-white p-4 shadow rounded h-100 testimonial-card">
                    <div className="text-danger fs-2 mb-2">❝</div>

                    <p className="text-muted">
                      Becomfort was amazing. I needed someone that could help
                      update a site I built. They made it look incredible and
                      professional.
                    </p>

                    <div className="d-flex align-items-center mt-3">
                      <img
                        src="/media/Himanshu.jpeg"
                        alt=""
                        className="rounded-circle me-3"
                        width="60"
                        height="60"
                      />
                      <h6 className="fw-bold mb-0">
                        Himanshu Kumar <br />
                        <small className="text-muted">Bihar</small>
                      </h6>
                    </div>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="col-lg-6">
                  <div className="bg-white p-4 shadow rounded h-100 testimonial-card">
                    <div className="text-danger fs-2 mb-2">❝</div>

                    <p className="text-muted">
                      I really enjoyed learning Business Development with
                      Becomfort IT Solutions. My mentor is intelligent and
                      supportive.
                    </p>

                    <div className="d-flex align-items-center mt-3">
                      <img
                        src="/media/Tiger.jpg"
                        alt=""
                        className="rounded-circle me-3"
                        width="60"
                        height="60"
                      />
                      <h6 className="fw-bold mb-0">
                        Tiger Kumar <br />
                        <small className="text-muted">India</small>
                      </h6>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Controls */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#testimonialCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon bg-dark rounded-circle p-3"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#testimonialCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon bg-dark rounded-circle p-3"></span>
          </button>
        </div>

      </div>

      {/* Custom Hover Effect */}
      <style>
        {`
          .testimonial-card {
            transition: 0.3s ease;
          }
          .testimonial-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 15px 30px rgba(0,0,0,0.1);
          }
        `}
      </style>

    </section>
  );
}

export default Testimonial;
