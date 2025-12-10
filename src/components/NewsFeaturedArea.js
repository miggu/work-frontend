import React from "react";
import ResponsiveImage from "./ResponsiveImage";
import Vimeo from "./PageBuilder/Vimeo"


const NewsFeaturedArea = ({
  featured_video,
  featured_video : { id } = {},
  featuredAlt,
  featuredUrl,
  featuredUrlSmall,
  featuredUrlMedium,
  caption,
  name
}) => {
  const FeaturedImage = () => (
    <ResponsiveImage
      alt={featuredAlt || name}
      url={featuredUrl}
      url_medium={featuredUrlMedium}
      responsiveness="largeOnDesktop"
      className="post__thumb-container hc-rwd-img"
      ampProps={{ width: 1600, height: 900, layout: 'responsive' }}
      />
  );

  return id ? (
    <section className="site-container full-bleed-image post-full-bleed no-padding-mobile">
      <div className="post__media">
        <Vimeo wrapperClass="vimeo-in-feature" {...featured_video} />
      </div>
    </section>
  ) : (
    <section className="site-container full-bleed-image post-full-bleed no-padding-mobile">
      <figure className="post__media">
        {featuredUrl && <FeaturedImage />}
        <figcaption className="post__featured-caption">{caption}</figcaption>
      </figure>
    </section>
  );
};

export default NewsFeaturedArea;
