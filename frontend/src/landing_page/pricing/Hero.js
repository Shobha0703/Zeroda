import React from "react";

function Hero() {
  return (
    <div className="container">
      {/* Heading Section */}
      <div className="row">
        <h1 className="text-center fs-3 mt-5">Charges</h1>
        <h3 className="fs-4 text-center mt-3 text-muted">
          List of all charges and taxes
        </h3>
      </div>

      {/* Pricing Cards */}
      <div className="row mt-5">
        <div className="col-12 col-md-6 col-lg-4 p-5 text-center">
          <img
            src="media/images/pricing0.svg"
            alt="Equity Delivery"
            className="img-fluid"
            style={{ maxWidth: "200px" }}
          />
          <h1 className="fs-3 mt-3">Free equity delivery</h1>
          <p className="text-muted mt-2">
            All equity delivery investments (NSE, BSE), are absolutely free — ₹
            0 brokerage.
          </p>
        </div>

        <div className="col-12 col-md-6 col-lg-4 p-5 text-center">
          <img
            src="media/images/intradayTrades.svg"
            alt="Intraday & F&O"
            className="img-fluid"
            style={{ maxWidth: "200px" }}
          />
          <h1 className="fs-3 mt-3">Intraday and F&O trades</h1>
          <p className="text-muted mt-2">
            Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>

        <div className="col-12 col-md-6 col-lg-4 p-5 text-center">
          <img
            src="media/images/pricing0.svg"
            alt="Mutual Funds"
            className="img-fluid"
            style={{ maxWidth: "200px" }}
          />
          <h1 className="fs-3 mt-3">Free direct MF</h1>
          <p className="text-muted mt-2">
            All direct mutual fund investments are absolutely free — ₹ 0
            commissions & DP charges.
          </p>
        </div>
      </div>

      <div className="row mt-5 text-center">
        <h2 className="">Open a Zerodha account</h2>
        <p className="text-muted mt-2">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades.
        </p>
        <div className="mt-3">
          <button className="btn btn-primary px-4 py-2">Signup for free</button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
