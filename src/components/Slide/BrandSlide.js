import React, { useState } from "react";
import { Link } from "react-router-dom";
import UserInteraction from "../UserInteraction";
import ResponsiveImage from "../ResponsiveImage";
import { stripPrefix } from "../../utils"

const BrandSlide = props => {
  const {
    name, slug, parent,
    images: {
      featured: {
      alt: featuredAlt, url: featuredUrl, url_medium: featuredUrlMedium, url_small: featuredUrlSmall
      } = {},
      colourways = [],
    } = {},
    showUserInteraction=true,
    carouselSmall=true,
    pageBuilderClass = '',
    responsiveness = '',
  } = props;


  const brand = stripPrefix('brand:', parent);
  const url = brand ? `/release-dates/${brand}/${slug}/` :
        `/release-dates/${slug}/`;

  const [colourway] = useState( () => colourways[Math.floor(Math.random()*colourways.length)] );

  const chooseImageAlt = carouselSmall ? colourway && colourway.alt : featuredAlt || name;
  const chooseImageUrl = carouselSmall ? colourway && colourway.url : featuredUrlMedium || featuredUrl;
  const chooseImageUrlSmall = carouselSmall ? colourway && colourway.url_small : featuredUrlSmall;

  return (
    <div className="slide-container slide-container--brand">
      <Link to={url} className={pageBuilderClass}>
        <div className="slide-img">

          <ResponsiveImage
            alt={chooseImageAlt}
            url={chooseImageUrl}
            url_small={chooseImageUrlSmall}
            responsiveness={responsiveness}
            ampProps={{ width: 800, height: 450, layout: "responsive" }}
            priority={["url"]}
            />

        </div>
      </Link>
      <div className="slide-content">
        <h3 className={carouselSmall ? `h3 small-slide-heading` : `h2 slide-heading` }>
          <Link to={url} className={pageBuilderClass}>{name.split("|")}</Link>
        </h3>

        <div className="slide-text" />

        <div className="slide-actions">
          {showUserInteraction && <UserInteraction wrapperClass="post__user-interaction" {...props}  /> }
        </div>
      </div>
    </div>
  );
};

export default BrandSlide;
