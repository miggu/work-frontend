import React, { useContext } from "react";
import { Link } from "react-router-dom";
import TrackingContext from '../../context/Tracking';

const getPath = ({ canonical_path, slug }) => canonical_path
      ? canonical_path : `/news/${slug}/`;

const ArticleSearchResult = ({
  onClick = () => {},
  insightsFields = {},
  hit, hit: {
    name,
    images: { featured: {
      alt: featuredAlt, url_small: featuredUrl, url_thumb: featuredThumbUrl,
    } = {} } = {},
    objectID,
  },
}) =>  {
  const image = featuredUrl ? (
    <img className="search-panel__image"
         src={featuredThumbUrl || featuredUrl} alt={featuredAlt || name} />
  ) : '';

  const { searchInsights } = useContext(TrackingContext);

  const algoliaClickTrack = () => searchInsights('clickedObjectIDsAfterSearch', {
    ...insightsFields,
    eventName: 'news_clicked_on_search',
  });

  const link = { pathname: getPath(hit), state: { hit, insightsFields } };

  return (
    <article
      className="search-panel__list-item"
      aria-labelledby={`aria-product-title--${objectID}`}
    >
      <Link
        onClick={(e) => { onClick(e); algoliaClickTrack(); }}
        to={link}
        className="search-panel__link"
        rel="article"
      >
        {image}
      </Link>

      <section className="search-panel__description">
        <h5
          className="search-panel__description-heading"
          rel="article"
          id={`aria-article-title--${objectID}`}
        >
          <Link
            onClick={(e) => { onClick(e); algoliaClickTrack(); }}
            to={link}
            className="search-panel__link"
            rel="article"
          >
            {name}
          </Link>
        </h5>
      </section>
    </article>
  );
};

export default ArticleSearchResult;
