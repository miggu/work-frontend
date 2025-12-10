import React from "react";
import { Link } from "react-router-dom";
import ResponsiveImage from './ResponsiveImage';

const BrandLogoLink = ({
  hit,
  hit: { name, slug, images: { logo = {} } = {} , objectID }
}) => (
  <article aria-labelledby={`aria-brand-title--${objectID}`} className="card">
    <Link
      className=" card__image--brands-link"
      to={{ pathname: `/release-dates/${slug}/`, state: hit }}
    >
      <ResponsiveImage
        className="card__image--brands-image"
        alt={name}
        {...logo}
      />
    </Link>
  </article>
);

export default BrandLogoLink;
