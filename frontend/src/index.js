import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

import SignupPage from "./pages/SignupPage";


import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";



import Navbar from "./Navbar";
import Footer from "./footer";
import HomePage from "./landing_page/home/HomePage";
import AboutPage from "./landing_page/about/AboutPage";
import ServicesPage from './landing_page/services/ServicesPage';


import IndustrialPage from "./landing_page/industrial_training/IndustrialPage";

import ContactPage from "./landing_page/contact/ContactPage";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
 
    <Navbar />

    <Routes>
      <Route path="/" element={<HomePage />}></Route>
      <Route path="signup" element={<SignupPage />} />

      <Route path="/about" element={<AboutPage />}></Route>
      <Route path="/services" element={<ServicesPage />}></Route>
      <Route path="/industrial-training" element={<IndustrialPage />} />
      <Route path="/contact" element={<ContactPage />}></Route>

    </Routes>

     <Footer />
     
   </BrowserRouter>
);
