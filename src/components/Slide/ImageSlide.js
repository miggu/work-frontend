import React from 'react';
import ResponsiveImage from '../ResponsiveImage';

const ImageSlide = ({
  url,
  url_medium,
  alt
}) => (

  <div className="carousel__wrapper">

    <ResponsiveImage
      alt={alt}
      url={url}
      url_medium={url_medium}
      responsiveness="largeOnDesktop"
      ampProps={{ width: 1200, height: 675, layout: "responsive" }}
      className="carousel__img"
    />

  </div>
);

export default ImageSlide;
