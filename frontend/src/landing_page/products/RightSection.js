import React from "react";

function RightSection({ imageURL, productName, productDescription, learnMore }) {
  return (
    <div className="container mt-5">
      <div className="row g-5 align-items-center">
        {/* Text Section */}
        <div className="col-12 col-md-6">
          <h1 className="fs-3">{productName}</h1>
          <p>{productDescription}</p>
          <a href={learnMore} style={{textDecoration:"none"}}>
           Learn more →
          </a>
        </div>

        {/* Image Section */}
        <div className="col-12 col-md-6 text-center">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
