import React, { useState } from 'react';
import { Configure } from "react-instantsearch-dom";

import InstantSearch from "../components/InstantSearch";
import SingleHit from "../components/SingleHit";
import PageBuilder from "../components/PageBuilder";
import InfoPanelRaffle from "../components/InfoPanelRaffle";
import ResponsiveImage from "../components/ResponsiveImage";
import ProductIntro from "../components/ProductIntro";

import Breadcrumb from "../components/Breadcrumb";
import Badge from "../components/Badge";
import Meta from "../components/Meta";

import moment from 'moment';
import useClevertapEvent from '../hooks/useClevertapEvent';
import useLocationFields from '../hooks/useLocationFields';

import {
  extractFirstParagraphFromContent,
  reduceTextByNumOfChars,
  getUrl,
} from "../utils";

const makeOptions = ({ id, slug }) => ({
  filters: (slug ? `slug:${slug}` : `objectID:${id}`) + " AND type:raffle",
  hitsPerPage: 1
});

const RaffleView = ({
  match: { params },
  location,
}) => {
  const { hit } = useLocationFields(['hit']);

  return (
    <>
      {hit ? (
        <div>
          <RaffleContent {...hit} hit={hit} location={location} />
        </div>
      ) : (
          <InstantSearch>
            <Configure {...makeOptions(params)} />
            <SingleHit hitComponent={RaffleContent} hitProps={{ location }} />
          </InstantSearch>
        )}
    </>
  );
};

const RaffleContent = ({
  tracking_id,
  related_product,
  objectID,
  name,
  slug,
  content = [],
  date: { close } = {},
  date,
  price,
  badge,
  location: { pathname } = {},
  currency = "GBP",
  hit = {},
  images: {
    featured = {},
    featured: { url_thumb: thumbnail, caption } = {},
  } = {},
  seo = {},
  ...props
}) => {

  const raffle_data = {
    "Raffle Name": name,
    "Raffle Id": tracking_id,
    "Raffle Closing Date": moment.utc(close * 1000).format()
  }

  useClevertapEvent( 'Raffle Viewed', raffle_data );

  const description = reduceTextByNumOfChars(
    extractFirstParagraphFromContent(content),
    300
  );

  const metaData = {
    title: `${name} | The Sole Supplier`,
    description,
    thumbnail,
    url: getUrl(`/raffles/${slug}/`),
    amp_url: getUrl(`/raffles/${slug}/amp/`),
    ...seo
  };

  const breadcrumbItems = [
    { pathname: '/raffles/', name: 'Raffles' },
    { pathname: `/raffles/${slug}/`, name },
  ];

  const [contentPanelOpen, setContentPanelOpen] = useState(false);

  return (
    <article
      className="raffle site-article"
      aria-labelledby="aria-raffle-title"
      aria-describedby="aria-raffle-desc"
    >
      <Meta {...metaData} />
      <section className="site-container less-padding-top less-padding-bottom">
        <Breadcrumb items={breadcrumbItems} />
      </section>
      {"url" in featured ? (
        <section className="site-container full-bleed-image no-padding">
          <figure className="post__media">
            <ResponsiveImage
              alt={name}
              {...featured}
              className="cta-card__raffle-image"
              ampProps={{ width: 1600, height: 900, layout: "responsive" }}
            />
            <figcaption className="raffle__featured-caption">{caption}</figcaption>
          </figure>
        </section>
      ) : (
        undefined
      )}

      <section className="site-container no-padding">
        <div className="raffle__body flex">
          <section className="raffle__trunk">
            <header className="raffle__header">
              {badge && <Badge badge={badge} wrapperClass="badge" />}
              <h1 className="h1 raffle__title" id="aria-raffle-title">
                {name && name.indexOf("|") > 0
                  ? name.substring(0, name.indexOf("|"))
                  : name}
              </h1>
            </header>

            <ProductIntro
              price={price}
              currency={currency}
              date={date}
              type="raffle"
            />

            <article className={`page-builder ${contentPanelOpen && "open"}`}>
              <div className="page-builder-content">
                <PageBuilder {...hit} />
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
          <section className="raffle__info-panel">
            <InfoPanelRaffle price={price} {...props} />
          </section>
        </div>
      </section>
    </article>
  );
};

export default RaffleView;
