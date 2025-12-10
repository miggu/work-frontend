import React from 'react';
import ResponsiveImage from '../ResponsiveImage';

const ImageFullBleed = ({

  image: {
    alt = '',
    url = '',
    url_medium = '',
    caption = ''
  }

}) => {
  return (
    <figure className="page-builder__imagefullbleed">

      <ResponsiveImage
        alt={alt}
        url={url}
        url_small={url_medium}
        responsiveness="largeOnDesktop"
        ampProps={{ width: 1600, height: 900, layout: "responsive" }}
        priority={["url"]}
        />

      <figcaption>{caption}</figcaption>
    </figure>
  );
};

export default ImageFullBleed
