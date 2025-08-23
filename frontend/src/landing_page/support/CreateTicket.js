import React from "react";

function CreateTicket() {
  return (
    <div className="container my-5">
      {/* Header */}
      <div className="row p-3 border-top">
        <h1 className="fs-4 text-center mt-4">
          To create a ticket, select a relevant topic
        </h1>
      </div>

      {/* Ticket Categories */}
      <div className="row ">
        <div className="col-12 col-sm-6 col-lg-4 p-3 p-md-4 p-lg-5 mb-3 text-center text-md-start">
          <h4>
            <i className="fa fa-plus-circle" aria-hidden="true"></i>
            &nbsp; Account Opening
          </h4>
          {[
            "Online Account Opening",
            "Offline Account Opening",
            "Company, Partnership and HUF Account Opening",
            "NRI Account Opening",
            "Charges at Zerodha",
            "Zerodha IDFC FIRST Bank 3-in-1 Account",
            "Getting Started",
          ].map((item, idx) => (
            <div key={idx}>
              <a
                href="#"
                className="d-block text-decoration-none"
                style={{ lineHeight: "2" }}
              >
                {item}
              </a>
            </div>
          ))}
        </div>

        <div className="col-12 col-sm-6 col-lg-4 p-3 p-md-4 p-lg-5 mb-3 text-center text-md-start">
          <h4>
            <i className="fa fa-user" aria-hidden="true"></i>
            &nbsp; Your Zerodha Account
          </h4>
          {[
            "Login Credentials",
            "Account Modification and Segment Addition",
            "DP ID and bank details",
            "Your Profile",
            "Transfer and conversion of shares",
          ].map((item, idx) => (
            <div key={idx}>
              <a
                href="#"
                className="d-block text-decoration-none"
                style={{ lineHeight: "2" }}
              >
                {item}
              </a>
            </div>
          ))}
        </div>

        <div className="col-12 col-sm-6 col-lg-4 p-3 p-md-4 p-lg-5 mb-3 text-center text-md-start">
          <h4>
            <i className="fa fa-user-circle" aria-hidden="true"></i>
            &nbsp; Your Zerodha Account
          </h4>
          {[
            "Margin/leverage, Product and Order types",
            "Kite Web and Mobile",
            "Trading FAQs",
            "Corporate Actions",
            "Sentinel",
            "Kite API",
            "Pi and other platforms",
            "Stockreports+",
            "GTT",
          ].map((item, idx) => (
            <div key={idx}>
              <a
                href="#"
                className="d-block text-decoration-none"
                style={{ lineHeight: "2" }}
              >
                {item}
              </a>
            </div>
          ))}
        </div>

        <div className="col-12 col-sm-6 col-lg-4 p-3 p-md-4 p-lg-5 mb-3 text-center text-md-start">
          <h4>
            <i className="fa fa-credit-card" aria-hidden="true"></i>
            &nbsp; Funds
          </h4>
          {[
            "Adding Funds",
            "Fund Withdrawal",
            "eMandates",
            "Adding Bank Accounts",
          ].map((item, idx) => (
            <div key={idx}>
              <a
                href="#"
                className="d-block text-decoration-none"
                style={{ lineHeight: "2" }}
              >
                {item}
              </a>
            </div>
          ))}
        </div>

        <div className="col-12 col-sm-6 col-lg-4 p-3 p-md-4 p-lg-5 mb-3 text-center text-md-start">
          <h4>
            <i className="fa fa-circle-o-notch" aria-hidden="true"></i>
            &nbsp; Console
          </h4>
          {[
            "Reports",
            "Ledger",
            "Portfolio",
            "60 Day Challenge",
            "IPO",
            "Referral Program",
          ].map((item, idx) => (
            <div key={idx}>
              <a
                href="#"
                className="d-block text-decoration-none"
                style={{ lineHeight: "2" }}
              >
                {item}
              </a>
            </div>
          ))}
        </div>

        <div className="col-12 col-sm-6 col-lg-4 p-3 p-md-4 p-lg-5 mb-3 text-center text-md-start">
          <h4>
            <i className="fa fa-circle-thin" aria-hidden="true"></i>
            &nbsp; Coin
          </h4>
          {[
            "Understanding Mutual Fund",
            "About Coin",
            "Coin App",
            "Starting an SIP",
            "General",
          ].map((item, idx) => (
            <div key={idx}>
              <a
                href="#"
                className="d-block text-decoration-none"
                style={{ lineHeight: "2" }}
              >
                {item}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
