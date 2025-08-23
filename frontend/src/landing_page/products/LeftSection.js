import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row g-5 align-items-center">
        {/* Image Section */}
        <div className="col-12 col-md-6 text-center">
          <img src={imageURL} className="img-fluid" alt={productName} />
        </div>

        {/* Text Section */}
        <div className="col-12 col-md-6 ps-md-5">
          <h1 className="fs-3">{productName}</h1>
          <p>{productDescription}</p>

          <div className="mb-3">
            <a href={tryDemo} style={{textDecoration:"none"}}>Try Demo →</a>
            <a href={learnMore} style={{textDecoration:"none"}} className="ms-4">
              Learn more →
            </a>
          </div>

          <div className="mt-4">
            <a href={googlePlay}>
              <img
                src="media/images/googlePlayBadge.svg"
                className="img-fluid"
                alt="Google Play"
              />
            </a>
            <a href={appStore} className="ms-3">
              <img
                src="media/images/appstoreBadge.svg"
                className="img-fluid"
                alt="App Store"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
