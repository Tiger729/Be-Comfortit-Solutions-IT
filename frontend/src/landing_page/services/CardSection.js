import React from "react";
import { FaRocket, FaChartLine, FaTools } from "react-icons/fa";


function CardSection() {
  return (
    <div className="services-wrapper py-5">
      <div className="container">
        <div className="row g-4">

          {/* Card 1 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="service-card text-center p-4 h-100">
              <div className="icon-wrapper mx-auto mb-4">
                <FaTools size={40} />
              </div>
              <h3 className="fw-bold">Build</h3>
              <p className="mt-3">
                Accelerate Website & App development with fully managed backend infrastructure
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="service-card text-center p-4 h-100">
              <div className="icon-wrapper mx-auto mb-4">
                <FaRocket size={40} />
              </div>
              <h3 className="fw-bold">Release & Monitor</h3>
              <p className="mt-3">
                Release with confidence and monitor performance and stability
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="service-card text-center p-4 h-100">
              <div className="icon-wrapper mx-auto mb-4">
                <FaChartLine size={40} />
              </div>
              <h3 className="fw-bold">Engage</h3>
              <p className="mt-3">
                Boost user engagement with rich analytics, A/B testing, and messaging campaigns
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default  CardSection;
