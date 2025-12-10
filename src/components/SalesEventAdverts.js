import React, { useContext, useState } from "react";
import moment from "moment";

import DataContext from "../context/Data";
import SalesAdvert from "./SalesAdvert";
import Slider from "react-slick";


import {
  AngleRightIcon,
  AngleLeftIcon,
  FatAngleRightIcon,
  FatAngleLeftIcon,

} from "./Slide/Icons";


const SalesEventAdverts = ({ adverts = [] }) => {
  const { affiliates: allAffiliates = {} } = useContext(DataContext);

  const [now] = useState(() => moment());

  const responsive = [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        dots: true,
        centerMode: true,
        centerPadding: 14,
        nextArrow: <AngleRightIcon />,
        prevArrow: <AngleLeftIcon />
      }
    }
  ];

  const settings = {
    dots: false,
    lazyLoad: true,
    infinite: false,
    arrows: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    initialSlide: 0,
    responsive: responsive,
    nextArrow: (<FatAngleRightIcon />),
    prevArrow: (<FatAngleLeftIcon />)
  };


  return (

    <Slider {...settings}>
      {adverts
        .filter(
          ({ dates: { start, end } }) =>
            moment(end * 1000).diff(now) > 0 &&
            moment(start * 1000).diff(now) < 0
        )
        .map(
          ({
            affiliate: { id, url: advertUrl } = {},
            voucher_code,
            images: {
              advert: {
                url: advertImgUrl,
                url_small: advertImgSmallUrl
              }
            } = {}
          }) => (
            <SalesAdvert
              affiliate={allAffiliates[id]}
              url_small={advertImgSmallUrl}
              url={advertImgUrl}
              advertUrl={advertUrl}
              key={advertImgUrl}
            />
          )
        )}
   </Slider>

  );
};

export default SalesEventAdverts;
