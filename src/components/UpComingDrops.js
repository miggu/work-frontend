import React from 'react'
import CarouselHits from './CarouselHits'
import Result from "./Result";
import { Link } from "react-router-dom";


const UpComingDrops = () => {
  return (
    <article className="upcoming-drops">
      <h2 className="alt-type event-page-hide">Upcoming Releases</h2>
      <CarouselHits
        slidesToShow={6}
        slidesToScroll={2}
        centerMode={false}
        count={12}
        arrows={true}
        className="carousel--small-slides"
        hitProps={{ showUserInteraction: false, carouselSmall: true }}
        mobile={{ slidesToShow: 2, slickGoToIndex: 1, arrows: true }}
        slideComponent={Result}
      />
      <div className="action-box">
        <Link
          to="/release-dates/?sort=release_date_asc"
          className="btn btn--outlined"
        >
          {`View more drops`}
        </Link>
      </div>
    </article>
  );
}


export default UpComingDrops;