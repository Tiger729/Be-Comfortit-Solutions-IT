import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";

function Footer() {
  return (
    <>
      {/* Top Contact Section */}
      <section className="py-4" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="container">
          <div className="row align-items-center">

            {/* Address */}
            <div className="col-md-6 mb-3 mb-md-0">
              <p className="mb-0 text-muted">
                <FaMapMarkerAlt className="me-2 text-danger" />
                Plot No E 260 (B) A, Phase 8B, Guru Kashi University, Talwandi Sabo,
                Bhatinda, Punjab 151302, India
              </p>
            </div>

            {/* Phone + Email */}
            <div className="col-md-6 text-md-end">
              <p className="mb-1 text-danger">
                <FaPhoneAlt className="me-2" />
                +91 7541848341
              </p>
              <p className="mb-0 text-danger">
                <MdEmail className="me-2" />
                tigerkumar1242004@gmail.com
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Bottom Copyright Section */}
      <section style={{ backgroundColor: "#5c636a" }} className="py-3">
        <div className="container">
          <div className="row align-items-center text-white">

            {/* Copyright */}
            <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
              © Becomfortitsolutions.com
            </div>

            {/* Social Icons */}
            <div className="col-md-6 text-center text-md-end">
              <a href="#" className="text-white me-3 fs-5">
                <FaFacebookF />
              </a>
              <a href="#" className="text-white me-3 fs-5">
                <FaInstagram />
              </a>
              <a href="#" className="text-white me-3 fs-5">
                <FaLinkedinIn />
              </a>
              <a href="#" className="text-white fs-5">
                <FaWhatsapp />
              </a>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Footer;
