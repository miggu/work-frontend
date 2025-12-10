// This component is used to display a carousel of up to 24 popular styles, with 6 on show on desktop at any time.
// It will be primarily used on the homepage, but could be dropped in elsewhere.

import React from "react";

import CarouselHits from "../components/CarouselHits";

const LatestDrops = () => {
  return (
    <article className="popular-styles">
      <h2 className="alt-type event-page-hide">Popular Styles</h2>

        <CarouselHits
          slidesToShow={6}
          slidesToScroll={2}
          centerMode={false}
          count={12}
          arrows={true}
          className="carousel--small-slides"
          responsiveness="smallOnDesktop"
          hitProps={{ showUserInteraction: false ,carouselSmall: true}}
          mobile={{ slidesToShow: 2, slickGoToIndex: 1, arrows: true }}
        />

    </article>
  );
};

export default LatestDrops
