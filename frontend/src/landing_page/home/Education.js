import React from 'react'

function Education() {
    return ( 
        <div className="container py-5">
  <div className="row align-items-center">

    {/* Left Content */}
    <div className="col-md-6">
      <h2 className="fw-bold mb-4 coaching-title">
        Our Coaching Approach
      </h2>

      <p className="text-muted mb-5 fs-5">
        Our Business Development Executive Coaching approach includes following areas:
      </p>

      <ul className="list-unstyled coaching-list ">
        <li>✔ Portals Id's Creation (Upwork, Freelancer, Guru, PPH etc.)</li>
        <li>✔ Professional proposal writing as per Job requirements.</li>
        <li>✔ Clients dealing approach & Client Relationship management.</li>
        <li>✔ Timeline and Budget estimation as per Project Requirements.</li>
        <li>✔ Project Hiring & Project Management as per business needs.</li>
        <li>✔ Testing etc.</li>
      </ul>

      <button className="btn btn-danger px-4 py-2 mt-3">
        READ MORE
      </button>
    </div>

    {/* Right Image */}
    <div className="col-md-6 text-center">
      <img 
        src="/media/Tiger.png"
        alt="Coaching"
        className="img-fluid rounded shadow coaching-img"
      />
    </div>

  </div>
</div>

     );
}

export default Education;