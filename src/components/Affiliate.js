import React, { useContext } from 'react';
import { Link } from "react-router-dom";
import ExternalLink from "./ExternalLink";
import ResponsiveImage from "./ResponsiveImage";

import SizeSelectorRange from "./SizeSelectorRange";
import moment from "moment";
import { translateSlug } from "../utils";

import TrackingContext from "../context/Tracking";
import { CopyToClipboard } from 'react-copy-to-clipboard';

import StockStatus from "./StockStatus";
import { ReleaseDate, DATE_FORMAT } from './ReleaseDate';


// For styling purposes this would be referred to as cta-card

const Affiliate = ({
  product_id,
  brand: brands = [],
  sub_brand: subBrands = [],
  date: { released, published } = {},
  normalized_sizes,
  button_position,
  type,
  cta_copy,
  message,
  stock,
  stockLabel,
  availability,
  price,
  size = "small",
  wrapperClass = "",
  product_name = "",
  product_url = "",
  article_title = "",
  article_slug = "",
  affiliate,
  itemType,
  currency = "GBP",
  tracking_id,
  target = "_blank",
  selectedSize,
  discount_code: { text: discountedCodeMessage, price: discountedPrice, code:discountCode, isOnGoingDiscount: onGoing } = {},
  affiliate: {
    urls: { tracking: url_tracking = "" } = {},
    name = "",
    shipping = "",
    images: { website: { url: imageUrl } = {} } = {}
  } = {},
  setAffiliateCodeSentToClipBoard,
  affiliateCodeSentToClipBoard,
  path,
  id,
  objectID,
  close,
  campaign_id,
  showStockStatus,
  ...props
}) => {
  const { clevertap } = useContext(TrackingContext);

  const ctClickTrack = e => {
    if (article_title) {
      const buy_now_data = {
        "Article Title": article_title,
        "Article Slug": article_slug,
        "Publish Date": moment(published * 1000).format(),
        ...(name !== undefined ? { "Affiliate Name": name } : {}),
        ...(button_position !== undefined
          ? { "Button Position": button_position }
          : {})
      };

      clevertap.event.push("Buy Now Click", buy_now_data);
    } else {
      const stripPrefix = prefix => value =>
        value.startsWith(prefix) ? value.replace(prefix, "") : undefined;

      const affiliate_data = {
        "Product Name": product_name,
        "Product Url": product_url,
        "Product Id": product_id,
        "Affiliate Name": name,
        ...(price !== undefined ? { Price: price } : {}),
        ...(brands.length > 0
          ? {
              Brand: brands
                .map(stripPrefix("brand:"))
                .filter(x => x)
                .join(",")
            }
          : {}),
        ...(subBrands.length > 0
          ? {
              "Sub Brand": subBrands
                .map(stripPrefix("sub-brand:"))
                .filter(x => x)
                .join(",")
            }
          : {}),
        "Release Date": moment(released * 1000).format(),
        "Button Position": button_position
      };

      clevertap.event.push("Affiliate Viewed", affiliate_data);
    }
  };

  const buttonCtaText = (itemType, stock = "", date) =>
    itemType === "raffle" && Math.floor(Date.now() / 1000) < close && product_url
      ? "Enter"
      : itemType === "raffle" && product_url === ""
      ? "Closed"
      : itemType === "raffle" && Math.floor(Date.now() / 1000) > close
      ? "Closed"
      : itemType === "product" && (stock === "in-stock" || stock === true)
      ? "Buy now"
      : "Visit Site";

  return (
    <div className={`${wrapperClass} cta-card cta-card--${size}`}>
      <div className="cta-card__content">
        {affiliate && (
          <>
            {path ? (
              <Link className="cta-card__affiliate-logo" to={path}>
                {" "}
                <ResponsiveImage
                  url={imageUrl}
                  url_medium={imageUrl}
                  alt={name}
                  className="cta-card__affiliate-image"
                  ampProps={{ width: 1600, height: 900, layout: "responsive" }}
                />
              </Link>
            ) : (
              <ExternalLink
                tracking={url_tracking}
                url={path || product_url}
                className="cta-card__affiliate-logo"
                tracking_id={tracking_id}
                searchObjectID={objectID}
                affiliate={affiliate}
                button_position={button_position}
                onClick={ctClickTrack}
                campaign_id={campaign_id}
              >
                <ResponsiveImage
                  url={imageUrl}
                  url_medium={imageUrl}
                  alt={name}
                  className="cta-card__affiliate-image"
                  ampProps={{ width: 1600, height: 900, layout: "responsive" }}
                />
              </ExternalLink>
            )}
            <div className="cta-card__affiliate-info">
              <h4 className="cta-card__affiliate-title">{name}</h4>

              {itemType === "raffle" ? (
                <>

                  {type && (
                  <span className="cta-card__affiliate-raffle-location ">
                    {translateSlug(type)}
                  </span>
                  )}

                  {close && (
                  <span className="cta-card__affiliate-shipping">
                     <ReleaseDate date={close} dateFormat={DATE_FORMAT.D_MMM_HA} />
                  </span>
                  )}

                </>
              ) : (
                <>

                  {shipping && (
                  <span className="cta-card__affiliate-shipping">
                    {translateSlug(shipping)}
                  </span>
                  )}

                  {released && (
                    <span className="cta-card__affiliate-date">
                      {stock === "coming-soon" && released > 0 && <ReleaseDate date={released} dateFormat={DATE_FORMAT.D_MMM_HA} />}
                    </span>
                  )}

                  {showStockStatus && (
                    <StockStatus stockStatus={stock} showBackground />
                  )}
                </>
              )}
            </div>
            <div className="cta-card__affiliate-buy">
              <span
                className={`pay-price ${
                  (discountedPrice !== undefined && onGoing)
                    ? "product__amount--strikethrough"
                    : ""
                }`}
              >
                {price &&
                  currency &&
                  Number(price).toLocaleString(undefined, {
                    style: "currency",
                    currency: currency
                  })}
              </span>
              <span className="pay-price discounted">
                {(discountedPrice && onGoing) &&
                  Number(discountedPrice).toLocaleString(undefined, {
                    style: "currency",
                    currency: currency
                  })}
              </span>

              {path ? (
                <Link
                  to={path}
                  className={`cta-card__btn btn btn--medium btn--${availability}`}
                >
                  {buttonCtaText(itemType, stock, released)}{" "}
                </Link>
              ) : (
                <ExternalLink
                  affiliate={affiliate}
                  tracking={url_tracking}
                  tracking_id={tracking_id}
                  searchObjectID={objectID}
                  url={path || product_url}
                  wrapperClass={`cta-card__btn btn btn--medium btn--${availability}`}
                  target={target}
                  button_position={button_position}
                  onClick={ctClickTrack}
                  campaign_id={campaign_id}
                >
                  {cta_copy || buttonCtaText(itemType, stock, released)}
                </ExternalLink>
              )}
              {/* <div className="cta-card__affiliate-price">
              <span className="strike-through">£120</span>
              <span className="pay-price">£120</span>
            </div> */}
            </div>
          </>
        )}

        {message && (
          <span
            className={`${wrapperClass}__message cta-card cta-card--${size}`}
          >
            {message}
          </span>
        )}
      </div>
     { (discountedCodeMessage && onGoing) &&  <span
        style={{
          color: "#E27157",
          padding: "0 0 0 10px",
          fontSize: "14px"
        }}
      >
    <CopyToClipboard text={discountCode} onCopy={()=>{setAffiliateCodeSentToClipBoard(id)} }>
  <span style={{cursor: 'pointer'}} >Click here {discountedCodeMessage}</span>
  </CopyToClipboard>
         { affiliateCodeSentToClipBoard && affiliateCodeSentToClipBoard === id ?
         <span className="cta-card__voucher-copied ">Code copied to clipboard!</span> : "" }
      </span>}
      <SizeSelectorRange
        selectedSize={selectedSize}
        affiliateAvailableSizes={normalized_sizes}
      />
    </div>
  );
};

export default Affiliate;
