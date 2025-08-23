import React from "react";

function Brokerage() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-top text-center">
        <div className="col-8">
          <a href="" style={{ textDecoration: "none" }}>
            <h4 className="fs-6 text-primary">Brokerage calculator</h4>
          </a>
          <ul className="text-start mt-5 text-muted " style={{fontSize:"12px"}}>
            <li className="mb-2">
              Call & Trade and RMS auto-squareoff: Additional charges of ₹50 +
              GST per order.
            </li>
            <li className="mb-2">
              Digital contract notes will be sent via e-mail.
            </li>
            <li className="mb-2">
              Physical copies of contract notes, if required, shall be charged
              ₹20 per contract note. Courier charges apply.
            </li>
            <li className="mb-2">
              For NRI account (non-PIS), 0.5% or ₹100 per executed order for
              equity (whichever is lower).
            </li>
            <li className="mb-2">
              For NRI account (PIS), 0.5% or ₹200 per executed order for equity
              (whichever is lower).
            </li>
            <li className="mb-2">
              If the account is in debit balance, any order placed will be
              charged ₹40 per executed order instead of ₹20 per executed order.
            </li>
          </ul>
        </div>

        <div className="col-4">
          <a href="" style={{ textDecoration: "none" }}>
            <h4 className="fs-6 text-primary">List of charges</h4>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
