import React from "react";

function Footer() {
  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-4">
        <div className="row mt-5 gy-4">
          {/* Logo and copyright */}
          <div className="col-12 col-md-6 col-lg-3">
            <img
              src="media/images/logo.svg"
              style={{ width: "60%", maxWidth: "150px" }}
              alt="logo"
            />
            <p className="mb-3 small">
              © 2010 - 2025, Zerodha Broking Ltd. All rights reserved.
            </p>
          </div>

          {/* Company section */}
          <div className="col-6 col-md-3">
            <p className="fw-bold mb-3">Company</p>
            <a href="About" className="d-block mb-2 text-decoration-none">About</a>
            <a href="Philosophy" className="d-block mb-2 text-decoration-none">Philosophy</a>
            <a href="Press & media" className="d-block mb-2 text-decoration-none">Press & media</a>
            <a href="Careers" className="d-block mb-2 text-decoration-none">Careers</a>
            <a href="Zerodha Cares (CSR)" className="d-block mb-2 text-decoration-none">Zerodha Cares (CSR)</a>
            <a href="Zerodha.tech" className="d-block mb-2 text-decoration-none">Zerodha.tech</a>
            <a href="Open source" className="d-block mb-2 text-decoration-none">Open source</a>
          </div>

          {/* Support section */}
          <div className="col-6 col-md-3">
            <p className="fw-bold mb-3">Support</p>
            <a href="Contact us" className="d-block mb-2 text-decoration-none">Contact us</a>
            <a href="Support portal" className="d-block mb-2 text-decoration-none">Support portal</a>
            <a href="How to file a complaint?" className="d-block mb-2 text-decoration-none">How to file a complaint?</a>
            <a href="Status of your complaints" className="d-block mb-2 text-decoration-none">Status of your complaints</a>
            <a href="Bulletin" className="d-block mb-2 text-decoration-none">Bulletin</a>
            <a href="Circular" className="d-block mb-2 text-decoration-none">Circular</a>
            <a href="Z-Connect blog" className="d-block mb-2 text-decoration-none">Z-Connect blog</a>
            <a href="Downloads" className="d-block mb-2 text-decoration-none">Downloads</a>
          </div>

          {/* Account section */}
          <div className="col-6 col-md-3">
            <p className="fw-bold mb-3">Account</p>
            <a href="Open demat account" className="d-block mb-2 text-decoration-none">Open demat account</a>
            <a href="Minor demat account" className="d-block mb-2 text-decoration-none">Minor demat account</a>
            <a href="NRI demat account" className="d-block mb-2 text-decoration-none">NRI demat account</a>
            <a href="Commodity" className="d-block mb-2 text-decoration-none">Commodity</a>
            <a href="Bulletin" className="d-block mb-2 text-decoration-none">Bulletin</a>
            <a href="Dematerialisation" className="d-block mb-2 text-decoration-none">Dematerialisation</a>
            <a href="Fund transfer" className="d-block mb-2 text-decoration-none">Fund transfer</a>
            <a href="MTF" className="d-block mb-2 text-decoration-none">MTF</a>
            <a href="Referral program" className="d-block mb-2 text-decoration-none">Referral program</a>
          </div>
        </div>

        {/* Disclaimer text */}
        <div className="mt-5 text-muted small" style={{ fontSize: "11px" }}>
          <p className="mb-3">
            Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration
            no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha
            Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Commodity
            Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025; SEBI
            Registration no.: INZ000038238 Registered Address: Zerodha Broking
            Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public
            School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India.
            For any complaints pertaining to securities broking please write to
            complaints@zerodha.com, for DP related to dp@zerodha.com. Please
            ensure you carefully read the Risk Disclosure Document as prescribed
            by SEBI | ICF
          </p>
          <p className="mb-3">
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of the grievances
          </p>
          <p className="mb-3">
            Smart Online Dispute Resolution | Grievances Redressal Mechanism
          </p>
          <p className="mb-3">
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>
          <p className="mb-3">
            Attention investors: 1) Stock brokers can accept securities as
            margins from clients only by way of pledge in the depository system
            w.e.f September 01, 2020. 2) Update your e-mail and phone number
            with your stock broker / depository participant and receive OTP
            directly from depository on your e-mail and/or mobile number to
            create pledge. 3) Check your securities / MF / bonds in the
            consolidated account statement issued by NSDL/CDSL every month.
          </p>
          <p className="mb-3">
            India's largest broker based on networth as per NSE. NSE broker
            factsheet
          </p>
          <p className="mb-3">
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary." Dear
            Investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please
            create a ticket here.
          </p>
        </div>
      </div>

      {/* Bottom links */}
      <div className="text-center mt-3 mb-4">
        <div
          className="d-flex flex-wrap justify-content-center"
          style={{ gap: "15px", fontSize: "12px" }}
        >
          <a href="nse" className="text-decoration-none text-muted">NSE</a>
          <a href="bse" className="text-decoration-none text-muted">BSE</a>
          <a href="mcx" className="text-decoration-none text-muted">MCX</a>
          <a href="terms" className="text-decoration-none text-muted">Terms & conditions</a>
          <a href="policies" className="text-decoration-none text-muted">Policies & procedures</a>
          <a href="privacy" className="text-decoration-none text-muted">Privacy policy</a>
          <a href="disclosure" className="text-decoration-none text-muted">Disclosure</a>
          <a href="investor-attention" className="text-decoration-none text-muted">For investor's attention</a>
          <a href="investor-charter" className="text-decoration-none text-muted">Investor charter</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
