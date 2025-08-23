import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-4" id="supportWrapper">
        <h4>Support Portal</h4>
        <a href="">Track Tickets</a>
      </div>

      <div className="row p-5 mx-5">
        {/* Left Column (Search Section) */}
        <div className="col-12 col-md-6 mb-4">
          <h3>Search for an answer or browse help topics to create a ticket</h3>
          <input
            className="form-control mt-3"
            style={{ width: "100%" }}
            placeholder="Eg. How do I activate F&O, why is my order getting rejected?"
          />
          <div className="mt-3 d-flex flex-wrap gap-3">
            <a href="">Track account opening</a>
            <a href="">Track segment activation</a>
            <a href="">Intraday margin</a>
            <a href="">Kite user manual</a>
          </div>
        </div>

        {/* Right Column (Featured Section) */}
        <div className="col-12 col-md-6">
          <h3>Featured</h3>
          <a href="">1. Current Takeovers and Delisting</a>
          <br />
          <a href="">2. Latest Intraday leverages</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
