import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import moment from "moment";
import UserInteraction from "../UserInteraction";
import ResponsiveImage from "../ResponsiveImage";
import TrackingContext from '../../context/Tracking';
import { StockStatus, getConvertedStockStatus } from "../StockStatus";
import { ReleaseDate, DATE_LABELS } from '../ReleaseDate';

const getPath = ({ canonical_path, slug }) =>
  canonical_path ? canonical_path : `/products/${slug}/`;

const ProductResult = ({
  insightsFields = {},
  release_time_specified,
  stock_status,
  name,
  objectID,
  price: { currency = "GBP", regular, sale } = {},
  images: {
    featured: {
      url: featuredUrl, url_medium: featuredUrlMedium, url_small: featuredUrlSmall
    } = {},
  } = {},
  date: { released = 0 } = {},
  forceCheckActive = false,
  showUserInteraction = false,
  showPriceAndStock = true,
  headerAs = "h3",
  extraClass,
  responsiveness = "none",
  type,
  ...props
}) => {

  const { searchInsights } = useContext(TrackingContext);

  const algoliaClickTrack = e => {
    if (insightsFields.queryID ) {
      searchInsights('clickedObjectIDsAfterSearch', {...insightsFields, eventName: 'product_clicked_on_search'});
    } else if ( insightsFields.objectID ){
      searchInsights("clickedObjectIDs", { ...insightsFields,  eventName: "product_clicked"});
    }
  }

  const link = { pathname: getPath(props), state: { props, insightsFields } };

  const [now] = useState(() => moment());

  const stock = getConvertedStockStatus(now, stock_status, released);

  return (
    <article
      className={`card ${extraClass}`}
      aria-labelledby={`aria-product-title--${objectID}`}
    >
      <Link
        className="card__main-link"
        rel="product" to={link}
        onClick={algoliaClickTrack}
      >
      <div className="card__image-link card__image-link--product">

        <ResponsiveImage
          forceCheckActive={forceCheckActive}
          responsiveness="none"
          alt={name}
          url={featuredUrlSmall || featuredUrl}
          url_medium={featuredUrlSmall}
          url_small={featuredUrlSmall || featuredUrl}
          className="card__image hc-rwd-img product-thumb" />

      </div>

      <section className={`card__content card__content--product`}>
        <header>
          <h3
            className={`card__header product-title ${headerAs}`}
            rel="product"
            id={`aria-product-title--${objectID}`}
          >
            <div className="card__header--product-link">
              {name && name.split("|")}
            </div>
          </h3>
        </header>

        {showPriceAndStock && (
          <div className="card__content--product-link" >
            {regular !== 0 && regular !== undefined && (
              <>
                {regular !== 0 && regular !== undefined && (
                  <span
                    className={`product__amount ${
                      sale !== undefined ? "product__amount--strikethrough" : ""
                    }`}
                  >
                    {" "}
                    {Number(regular).toLocaleString(undefined, {
                      style: "currency",
                      currency
                    })}
                  </span>
                )}

                {sale !== 0 && sale !== undefined && (
                  <span className={`product__amount product__amount-sale`}>
                    {Number(sale).toLocaleString(undefined, {
                      style: "currency",
                      currency
                    })}
                  </span>
                )}

                {" ∙ "}
              </>
            )}
            <>
              {released > 0 && stock === 'coming-soon' ? (
                <ReleaseDate
                  date={released}
                  time={release_time_specified}
                  dateLabel={DATE_LABELS.COMING_SOON}
                  isFullDate
                />
              ) : (
                <StockStatus
                  stockStatus={stock}
                />
              )}
            </>
          </div>
        )}
      </section>
      {showUserInteraction && (
        <UserInteraction
          wrapperClass="post__user-interaction"
          {...props}
        />
      )}
      </Link>
    </article>
  );
};

export default ProductResult;
