import React from "react";

function Hero() {
  return (
    <div className="container p-4 p-md-5 mb-5">
      <div className="row text-center justify-content-center">
        {/* Hero Image */}
        <div className="col-12">
          <img
            src="media/images/homeHero.png"
            alt="Hero"
            className="img-fluid mb-4"
            style={{ maxWidth: "500px", width: "100%" }}
          />
        </div>

        {/* Heading */}
        <div className="col-12">
          <h1 className="mt-3 fs-2 fs-md-1">Invest in everything</h1>
        </div>

        {/* Description */}
        <div className="col-12 col-md-8">
          <p className="mt-3 fs-6 fs-md-5">
            Online platform to invest in stocks, derivatives, mutual funds,
            ETFs, bonds, and more.
          </p>
        </div>

        {/* Signup Button */}
        <div className="col-12">
          <button
            className="btn btn-primary fs-6 mt-3 px-4 py-2"
            style={{ maxWidth: "250px", width: "80%" }}
          >
            Signup Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
