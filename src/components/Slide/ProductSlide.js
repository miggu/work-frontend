import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import moment from "moment";
import ResponsiveImage from "../ResponsiveImage";
import TrackingContext from "../../context/Tracking";
import UserInteraction from "../UserInteraction";
import { StockStatus, getConvertedStockStatus } from "../StockStatus";
import { ReleaseDate, DATE_LABELS } from '../ReleaseDate';

const getPath = ({ canonical_path, slug }) =>
  canonical_path ? canonical_path : `/products/${slug}/`;

const ProductSlide = ({ insightsFields = {}, ...props }) => {
  const {
    stock_status = "",
    date: { released = 0 } = {},
    release_time_specified,
    name,
    price: {
      regular: regularPrice,
      currency = "GBP",
      sale: discountPrice,
    } = {},
    images: {
      featured: {
        url = '',
        url_medium  = '',
      } = {},
      trending: {
        url: turl= '',
        url_medium: turl_medium = '',
      } = {},
    } = {},
    showUserInteraction,
  } = props;

  const { searchInsights } = useContext(TrackingContext);

  const link = {
    pathname: getPath(props),
    state: { hit: props, insightsFields },
  };

  const algoliaClickTrack = () =>
    searchInsights("clickedObjectIDsAfterSearch", {
      ...insightsFields,
      eventName: "product_clicked",
    });

  const hasSale = discountPrice !== undefined && discountPrice > 0;

  const [now] = useState(() => moment());

  const stock = getConvertedStockStatus(now, stock_status, released);

  return (
    <div
      className={`slide-container slide-container--product ${turl &&
        "slide-container--trending"}`}
    >
      <Link to={link} onClick={algoliaClickTrack}>
        <div className="slide-img">
          <ResponsiveImage
            url={turl || url}
            url_medium={turl || url}
            url_small={turl_medium || url_medium}
            priority={["url"]}
          />
        </div>
      </Link>

      <div className="slide-content">
        <h3 className="h2 slide-heading">
          <Link to={link} onClick={algoliaClickTrack}>
            {name.split("|")}
          </Link>
        </h3>

        <div className="slide-text" />

        <div className="slide-extras">
          <div>
            <div className="text--light-gray">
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
            <div className="text--heavy">
              <span
                className={`product-slide__price ${
                  hasSale ? "product__amount--strikethrough" : ""
                }`}
              >
                {regularPrice !== undefined &&
                  Number(regularPrice).toLocaleString(undefined, {
                    style: "currency",
                    currency,
                  })}
              </span>
              {hasSale && (
                <span className="product-slide___discount-price">
                  {Number(discountPrice).toLocaleString(undefined, {
                    style: "currency",
                    currency,
                  })}
                </span>
              )}
            </div>
          </div>
          <div className="slide-actions">
            {showUserInteraction && (
              <UserInteraction
                wrapperClass="post__user-interaction"
                {...props}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductSlide;
