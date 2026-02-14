import React from "react";

function Hero() {
  return (
    <>
      <div
        className="d-flex align-items-center justify-content-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "60vh",
          position: "relative",
        }}
      >
        {/* Dark Overlay */}
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
        ></div>

        {/* Content */}
        <div className="position-relative container">
          <h1 className="display-3 fw-bold">Services</h1>
          <p className="mt-4 fs-5">
            We always follow the latest Methodology to make the bridge between
            our client ideas and our execution. That help to deliver the best
            quality product and fulfil the client expectation on Time.
          </p>
        </div>
      </div>
    </>
  );
}

export default Hero;
