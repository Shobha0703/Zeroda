import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1 className="fs-3">The Zerodha Universe</h1>
        <p className="text-center mt-3">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        {/* Logos Grid */}
        <div className="col-12 col-md-4 p-3 mt-5">
          <img
            src="media/images/zerodhaFundhouse.png"
            className="img-fluid"
            style={{ maxWidth: "150px" }}
            alt="Zerodha Fundhouse"
          />
          <p className="text-small text-muted mt-3">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>

        <div className="col-12 col-md-4 p-3 mt-5">
          <img
            src="media/images/sensibullLogo.svg"
            className="img-fluid"
            style={{ maxWidth: "150px" }}
            alt="Sensibull"
          />
          <p className="text-small text-muted mt-3">
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
        </div>

        <div className="col-12 col-md-4 p-3 mt-5">
          <img
            src="media/images/tijori.svg"
            className="img-fluid"
            style={{ maxWidth: "150px" }}
            alt="Tijori"
          />
          <p className="text-small text-muted mt-3">
            Investment research platform that offers detailed insights on stocks,
            sectors, supply chains, and more.
          </p>
        </div>

        <div className="col-12 col-md-4 p-3 mt-5">
          <img
            src="media/images/streakLogo.png"
            className="img-fluid"
            style={{ maxWidth: "150px" }}
            alt="Streak"
          />
          <p className="text-small text-muted mt-3">
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>

        <div className="col-12 col-md-4 p-3 mt-5">
          <img
            src="media/images/smallcaselogo.png"
            className="img-fluid"
            style={{ maxWidth: "150px" }}
            alt="Smallcase"
          />
          <p className="text-small text-muted mt-3">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>

        <div className="col-12 col-md-4 p-3 mt-5">
          <img
            src="media/images/dittoLogo.png"
            className="img-fluid"
            style={{ maxWidth: "130px" }}
            alt="Ditto"
          />
          <p className="text-small text-muted mt-3">
            Personalized advice on life and health insurance. No spam and no
            mis-selling.
          </p>
        </div>
      </div>

      {/* Button Section */}
      <div className="row mt-5 mb-5">
        <div className="col text-center">
          <a href="/all-products" className="btn btn-primary btn-lg">
           Sign up for free
          </a>
        </div>
      </div>
    </div>
  );
}

export default Universe;
