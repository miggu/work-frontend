import React from 'react';
import ResponsiveImage from '../ResponsiveImage';

const ImageStandard= ({ image: { alt, url , caption ="" } }) => {
  return (
    <figure className="page-builder__imagestandard">

      <ResponsiveImage
        alt={alt}
        url={url}
        responsiveness="none"
        ampProps={{ width: 1600, height: 900, layout: "responsive" }}
        priority={["url"]}
        />

        <figcaption>{caption}</figcaption>
    </figure>
  );
};

export default ImageStandard;
