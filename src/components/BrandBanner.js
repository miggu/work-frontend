import React from "react";
import CarouselHits from "../components/CarouselHits";

const  BrandBanner = () => {

  return (
    <div className="banner-wrap">
      <div className="banner__selector hc-tac">
        
      </div>

      <br />

      <CarouselHits count={3} className="carousel--hero carousel--home" />
    </div>
  );
};

export default BrandBanner;
