import React, { useContext, useEffect, useState } from "react";
import moment from "moment";
import { Redirect, Link } from "react-router-dom";
import DataContext from "../context/Data";
import ProfileContext from "../context/ProfileContext";
import Hits from "../components/Hits";
import IfHits from "../components/IfHits";
import Result from "../components/Result";
import TrackingContext from '../context/Tracking';

import LatestProducts from "../components/LatestsProducts";

import { Configure } from "react-instantsearch-dom";
import InstantSearch, { Index, useIndexName } from '../components/InstantSearch';
import SingleHit from "../components/SingleHit";

import CarouselWithThumbs from "../components/CarouselWithThumbs";
import PageBuilder from "../components/PageBuilder";
import ProductIntro from "../components/ProductIntro";
import InfoPanelProduct from "../components/InfoPanelProduct";
import Breadcrumb from "../components/Breadcrumb";

import Meta from "../components/Meta";

import useClevertapEvent from "../hooks/useClevertapEvent";
import useLocationFields from '../hooks/useLocationFields';
import useNonCanonical from '../hooks/useNonCanonical';

import { extractFirstParagraphFromContent, reduceTextByNumOfChars, getUrl } from "../utils";

const getProductOptions = ({ slug }) => ({
  filters: `slug:${slug} AND (type:product OR type:product-redirect)`,
  hitsPerPage: 1,
  clickAnalytics: true
});

  const productsOptions = {
    filters: "type:product",
    hitsPerPage: 6,
    clickAnalytics: true
  };

const ProductView = ({
  match: { params },
  location, location: { state },
}) => {
  const { hit, insightsFields } = useLocationFields(['hit']);

  const productFound = ({
    allSearchResults : { product : { nbHits : productHits } = {} } = {},
  }) => hit || productHits === 1;

  const indexName = useIndexName("hot");

  return (
    <>
      {hit ? (
        <InstantSearch
          indexName="product"
        >
          <Index indexId="product">
            <ProductContent
              {...hit}
              hit={hit}
              location={location}
              insightsFields={insightsFields}
            />
          </Index>
          <Index indexId="latestProducts" indexName={indexName}>
            <Configure {...productsOptions} />
            <IfHits condition={productFound}>
              <LatestProducts>
                <Hits
                  hitComponent={Result}
                  hitProps={{ showUserInteraction: false }}
                />
              </LatestProducts>
            </IfHits>
          </Index>
        </InstantSearch>
      ) : (
        <InstantSearch
          indexName="product"
        >
          <Index indexId="product">
            <Configure {...getProductOptions(params)} />
            <SingleHit
              hitComponent={ProductContent}
              hitProps={{ location, insightsFields }}
            />
          </Index>
          <Index indexId="latestProducts" indexName={indexName}>
            <Configure {...productsOptions} />
            <IfHits condition={productFound}>
              <LatestProducts>
                <Hits
                  hitComponent={Result}
                  hitProps={{ showUserInteraction: false }}
                />
              </LatestProducts>
            </IfHits>
          </Index>
        </InstantSearch>
      )}
    </>
  );
};

const getAvailability = stock_status =>
  stock_status === "in-stock"
    ? "InStock"
    : stock_status === "sold-out"
    ? "SoldOut"
    : "LimitedAvailability";

const ProductContent = props => {
  const {
    tracking_id,
    objectID,
    gallery = [],
    name,
    style_code,
    stock_status,
    price,
    price: { regular: regularPrice, sale: salePrice, currency = "GBP" } = {},
    date = {},
    date: { released = 0 } = {},
    taxonomy: { brand: brands = [], sub_brand: subBrands = [] } = {},
    excerpt,
    canonical_path,
    location = {}, location: { pathname } = {},
    hit = {},
    content,
    insightsFields = {},
    images: {
      featured: {
        alt: featuredAlt,
        url: featuredUrl,
        url_thumb: thumbnail
      } = {}
    } = {},
    seo = {},
    release_time_specified = ""
  } = props;


  const [subBrand = ""] = subBrands;
  const [brand = ""] = brands;
  const { brands: allBrands = {} } = useContext(DataContext);

  const brandName = brand in allBrands ? allBrands[brand]["name"] : "";
  const subBrandName = subBrand in allBrands ? allBrands[subBrand]["name"] : "";
  const product_data = {
    "Product Name": name,
    "Product Id": tracking_id,
    "Style Code": style_code,
    "Release Date": moment.utc(released * 1000).format(),
    ...(brands.length > 0 ? { Brand: brands.join(",") } : {}),
    ...(subBrands.length > 0 ? { "Sub Brand": subBrands.join(",") } : {}),
    ...(regularPrice !== undefined ? { Price: regularPrice } : {})
  };

  useClevertapEvent("Product Viewed", product_data);

  const nonCanonical = useNonCanonical(pathname, canonical_path);

  const { handleRecentlyViewed } = useContext(ProfileContext);
  const { searchInsights } = useContext(TrackingContext);

  const defaultContent = [
    {
      paragraphs: [
        [
          `Find out how to get your hands on the ${name &&
            name.split("|")} in the ` +
            "where to buy section. Showing you the best sneaker stockists from " +
            "across the UK and Europe."
        ]
      ],
      type: "paragraphs"
    }
  ];

  const [{ paragraphs : [ [firstParagraph = "" ]] = [] } = {}] = defaultContent;

  const defaultExcerpt = reduceTextByNumOfChars(
    extractFirstParagraphFromContent(content), 250) || firstParagraph;

  const baseExcerpt = excerpt || defaultExcerpt;


  const schema_org = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name,
    sku: style_code,
    mpn: style_code,
    description: baseExcerpt,
    releaseDate: moment.utc(released * 1000).format(),
    image: gallery.length === 0 ? [featuredUrl] : gallery.map(({ url }) => url),
    brand: {
      "@type": "Thing",
      name: brandName
    },
    offers: {
      "@type": "AggregateOffer",
      url: getUrl(pathname),
      availability: getAvailability(stock_status),
      lowPrice: salePrice < regularPrice ? salePrice : regularPrice,
      highPrice: regularPrice > salePrice ? regularPrice : undefined,
      priceCurrency: currency
    }
  };

  useEffect(() => {
    handleRecentlyViewed(objectID);
  }, [handleRecentlyViewed, objectID]);

  const indexName = useIndexName('main');
  const { queryID } = insightsFields;

  useEffect(() => {
    if (!queryID) searchInsights('viewedObjectIDs', {
      index: indexName,
      objectIDs: [objectID],
      eventName: 'product_viewed',
    });
  }, [objectID, queryID, indexName, searchInsights]);

  const stripPrefix = prefix => value =>
    value.startsWith(prefix) ? value.replace(prefix, "") : undefined;

  const prodDataLayer = {
    ecommerce: {
      detail: {
        actionField: { list: "REPLACE" },
        products: [
          {
            name: name,
            id: style_code,
            price: salePrice < regularPrice ? salePrice : regularPrice,
            brand: brands
              .map(stripPrefix("brand:"))
              .filter(x => x)
              .join(","),
            subbrand: subBrands
              .map(stripPrefix("sub-brand:"))
              .filter(x => x)
              .join(","),
            position: 1
          }
        ]
      }
    }
  };

  const metaData = {
    title: `${name} - Where To Buy - ${style_code} | The Sole Supplier`,
    description:
      `Find out all the latest information on the ${name} | ${style_code} ` +
      "including release dates, prices and where to cop",
    thumbnail,
    schema_org,
    prodDataLayer,
    url: getUrl(pathname),
    ...seo
  };

  const brandSlug = stripPrefix("brand:")(brand);
  const subBrandSlug = stripPrefix("sub-brand:")(subBrand);

  const breadcrumbItems = [
    { pathname: "/release-dates/", name: "Shop Footwear" },
    ...(brandSlug
      ? [{ pathname: `/release-dates/${brandSlug}/`, name: brandName }]
      : []),
    ...(subBrandSlug
      ? [
          {
            pathname: `/release-dates/${brandSlug}/${subBrandSlug}/`,
            name: subBrandName
          }
        ]
      : []),
    { pathname, name }
  ];

  const baseContent = content || defaultContent;

  const carouselImages =
    featuredUrl && gallery.length === 0
      ? [{ item_type: "image", url: featuredUrl, alt: featuredAlt || name }]
      : gallery;

  const [contentPanelOpen, setContentPanelOpen] = useState(false);

  const viewMoreProductsFromBrandOrSubBrand = subBrandSlug ? (
    <Link to={`/release-dates/${brandSlug}/${subBrandSlug}/`}>
      {subBrandName} Release Dates
    </Link>
  ) : (
    <Link to={`/release-dates/${brandSlug}/`}>{brandName} here </Link>
  );

  return nonCanonical ? (
    <Redirect to={{ ...location, pathname: canonical_path }} />
  ) : (
    <article
      className="product site-article"
      aria-labelledby="aria-product-title"
      aria-describedby="aria-product-desc"
    >
      <Meta {...metaData} />

      <section className="site-container less-padding-top no-padding-bottom">
        <Breadcrumb items={breadcrumbItems} />
      </section>

      <div className="site-container no-padding-top no-padding-bottom">
        <div className="product__body flex">
          <section className="product__trunk">
            <div className="product__gallery">
              <CarouselWithThumbs
                gallery={carouselImages}
                className="carousel--product"
                padding="0"
              />
            </div>

            <header className="product__header">
              <h1 className="product__title h1" id="aria-product-title">
                {name && name.split("|")}
              </h1>
            </header>

            <ProductIntro
              objectID={objectID}
              stock_status={stock_status}
              price={price}
              style_code={style_code}
              date={date}
              release_time_specified={release_time_specified}
            />

            <article className={`page-builder ${contentPanelOpen && "open"}`}>
              <div className="page-builder-content">
                <PageBuilder {...{ ...hit, content: baseContent }} />
                <span className="product__viewmoreofbrand">
                  <p>
                    You can find more {viewMoreProductsFromBrandOrSubBrand} here
                  </p>
                </span>
              </div>
              <div className="desktop-hide read-more">
                <span className="lin-gradient"></span>
                <span
                  className="read-more-text hc-only-mobile"
                  onClick={() => {
                    contentPanelOpen
                      ? setContentPanelOpen(false)
                      : setContentPanelOpen(true);
                  }}
                >
                  Read more
                </span>
              </div>
            </article>
          </section>
          <section className="product__info-panel">
            <InfoPanelProduct
              product_name={name}
              product_id={tracking_id}
              sub_brand={subBrands}
              brand={brands}
              style_code={style_code}
              stock_status={stock_status}
              price={regularPrice}
              {...props}
            />
          </section>
        </div>
      </div>
    </article>
  );
};

export { getProductOptions, ProductContent };
export default ProductView;
