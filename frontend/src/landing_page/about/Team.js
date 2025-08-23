import React from "react";

function Team() {
  return (
    <div className="container my-5">
      {/* Heading */}
      <div className="row p-3 border-top">
        <h1 className="fs-3 text-center mt-5">People</h1>
      </div>

      {/* Team Section */}
      <div className="row p-3 text-muted align-items-center">
        {/* Left Column - Image */}
        <div className="col-12 col-md-6 p-3 text-center">
          <img
            src="media/images/nithinKamath.jpg"
            className="img-fluid rounded-circle"
            style={{ maxWidth: "200px" }}
            alt="Nithin Kamath"
          />
          <h4 className="mt-4">Nithin Kamath</h4>
          <h6 className="text-muted">Founder, CEO</h6>
        </div>

        {/* Right Column - Description */}
        <div className="col-12 col-md-6 p-3 text-center text-md-start">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade-long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>
            Playing basketball is his zen. Connect on{" "}
            <a href="#" className="text-decoration-none">
              Homepage
            </a>{" "}
            /{" "}
            <a href="#" className="text-decoration-none">
              TradingQnA
            </a>{" "}
            /{" "}
            <a href="#" className="text-decoration-none">
              Twitter
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
