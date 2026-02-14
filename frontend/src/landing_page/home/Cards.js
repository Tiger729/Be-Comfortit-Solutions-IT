import React from 'react'

function Cards() {
    return ( 
       <div className="container my-5">
  <div className="row">

    <div className="col-md-4">
      <div className="service-card text-center p-4">
        <div className="icon-circle mb-4">
          <img src="/media/skills.png" className='cont' />
        </div>
        <h4>Online Coaching (BDE/BDM)</h4>
        <p>
          We Provide Online Training to students and employees in the field of Business Development.It helps them to get a Job in BDE profile as an experienced candidate and to start their own business as a professional.
        </p>
      </div>
    </div>

    <div className="col-md-4">
      <div className="service-card text-center p-4">
        <div className="icon-circle mb-4">
         <img src="/media/search.png" className='cont' />
        </div>
        <h4>Business Development</h4>
        <p>
          We Offer the service to companies for growth and client development. we work on Project basis to meet the organizations goals. We work on the business id’s as well to get a business for their company.
        </p>
      </div>
    </div>

    <div className="col-md-4">
      <div className="service-card text-center p-4">
        <div className="icon-circle mb-4">
         <img src="/media/artificial-intelligence.png" className='cont' />
        </div>
        <h4>Web Services</h4>
        <p>
          We use the latest technologies to help you reach your IT objectives. We use the latest technologies to help you reach your IT objectives within today’s demanding time-frames.
        </p>
      </div>
    </div>

  </div>
</div>

     );
}

export default Cards;
