import React from 'react'

import Hero from './Hero';
import Cards from './Cards'
import Education from './Education';
import ServicesProvide from './ServicesProvide';
import Testimonial from './Testimonial';

// import Navbar from '../../Navbar';
// import Footer from '../../footer';

function HomePage() {
    return (  
        <>
             {/* <Navbar /> */}
             <Hero />   
             <Cards />
             <Education />
             <ServicesProvide />
             <Testimonial />
             {/* <Footer /> */}
        </>
    );
}

export default HomePage;