import React from "react";
import { connectHits, connectStateResults, } from "react-instantsearch-dom";
import Carousel from "./Carousel";

import { getInsightsFields } from '../utils/insights';

const CarouselHits = connectHits(connectStateResults(({
  hits, searchResults, hitProps = {}, count = 3, slidesToShowDesktop = 3,
  ...props
}) => {

  const carouselHits = [...hits].splice(0, count)
        .map(hit => ({ ...hit, insightsFields: getInsightsFields(searchResults, hit), ...hitProps }));

  return (
    <Carousel
      slidesToShowDesktop={slidesToShowDesktop}
      data={carouselHits}
      {...props} />
  );
}))


export default CarouselHits
