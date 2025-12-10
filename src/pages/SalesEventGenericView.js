import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { Configure } from "react-instantsearch-dom";
import InstantSearch, { Index, BrandIndex , useIndexName } from "../components/InstantSearch";
import SingleHit from "../components/SingleHit";

import Hits from "../components/Hits";
import Result from "../components/Result";

import Meta from "../components/Meta";

import LatestDrops from "../components/LatestDrops";

import SalesEventsTopRetailers from "../components/SalesEventTopRetailers.js";
import useClevertapEvent from "../hooks/useClevertapEvent";

import { reduceTextByNumOfChars, getUrl } from "../utils";

const salesEventOptions = ({ slug }) => ({
  filters: `type:sales-event AND slug:sale`,
  hitsPerPage: 1
});

const SalesEventGenericView = ({
  match: {
    params
  },
  location,
  location: { state }
}) => {
  const indexName = useIndexName("hot");

  const productSalesOptions = {
    filters: `type:product`,
    numericFilters: `price.sale > 0`,
    hitsPerPage: 6,
    clickAnalytics: true
  };

  const newsSaleOptions = {
    filters: `type:article AND taxonomy.sales_event:"sales-event:sale"`,
    hitsPerPage: 5,
    clickAnalytics: true
  }
  const toTopRetailers = useRef();
  const toTopDeals = useRef();
  const toOffers = useRef();

  const page_data = {
    Page: "Sales Event Generic",
    Slug: `/sale`
  };
  useClevertapEvent("Sales Event Generic View", page_data);

  const createAnchor = ref => e => {
    e.preventDefault();

    const yOffset = -67;
    const y = ref.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({top: y, behavior: 'smooth', block: "start"});

  };

  return (
    <InstantSearch>
      <BrandIndex indexId="brand">
        <Configure {...salesEventOptions(params)} />
        <SingleHit hitComponent={SalesEventHeader} hitProps={{ location }} />
      </BrandIndex>

      <article className="site-article hc-bb hc-tac">
        <section className="site-container no-padding-top">
          <button
            onClick={createAnchor(toTopRetailers)}
            className="btn btn--outlined"
          >
            Top Retailers
          </button>

          <button
            onClick={createAnchor(toTopDeals)}
            className="btn btn--outlined"
          >
            Top Deals
          </button>

          <button
            onClick={createAnchor(toOffers)}
            className="btn btn--outlined"
          >
            All Offers and round-ups
          </button>
        </section>
      </article>

      <article className="site-article hc-bb" ref={toTopRetailers}>
        <BrandIndex indexId="brand">
          <Configure {...salesEventOptions(params)} />
          <SingleHit hitComponent={SalesEventsTopRetailers} />
        </BrandIndex>
      </article>

      <article className="site-article hc-bb" ref={toTopDeals}>
        <section className="site-container event-page-container">
          <BrandIndex indexId="brand">
            <Configure {...salesEventOptions(params)} />
            <SingleHit hitComponent={SalesEventsProductsIntro} />
          </BrandIndex>
          <Index indexId="products" indexName={indexName}>
            <Configure {...productSalesOptions} />
            <LatestDrops
              itemsName="deals"
              viewMoreLinksTo={`/release-dates/?sale=on`}
            />
          </Index>
        </section>
      </article>

      <article className="site-article hc-bb" ref={toOffers}>
        <section className="site-container event-page-container">
          <article className="news-stack">
            <BrandIndex indexId="brand">
              <Configure {...salesEventOptions(params)} />
              <SingleHit hitComponent={SalesEventsNewsIntro} />
            </BrandIndex>

            <div className="flex flex__columns ">
              <div className="sm-12 lg-8 main-col">
                <Index indexId="news">
                  <Configure {...newsSaleOptions} />
                  <Hits
                    hitComponent={Result}
                    hitProps={{ showUserInteraction: false }}
                  />
                  <div className="action-box">
                    <Link to="/news/?sales_events[]=sale" className="btn btn--outlined">
                      {"View more offers"}
                    </Link>
                  </div>
                </Index>
              </div>
            </div>
          </article>
        </section>
      </article>
    </InstantSearch>
  );
};

const today = new Date();

const SalesEventHeader = ({
  slug,
  name,
  objectID,
  sections: { event_name, event_intro },
  images: { featured: { url, alt } = {} } = {},
  seo = {},
  location: { pathname } = {}
}) => {
  const event_data = {
    "Event Name": name,
    "Event Id": objectID,
    "Event Slug": slug
  };

  useClevertapEvent("Event Viewed", event_data);

  const metaData = {
    title: `Latest ${name} Trainer Releases & Next Drops in ${today.getFullYear()} | The Sole Supplier`,
    description: reduceTextByNumOfChars(event_intro, 160),
    url: getUrl(pathname),
    ...seo
  };

  return (
    <>
      <section className="site-container less-padding-top less-padding-bottom">
        <Meta {...metaData} />
      </section>

      <article className="site-article">
        <section className="site-container no-padding-top less-padding-bottom event-page-container">
          <img alt={alt || reduceTextByNumOfChars(event_intro)} src={url} />

          <div className="flex flex__columns flex--center hc-tac">
            <div className="sm-12 lg-8 event-text-block">
              <h1 className="alt-type alt-type-large ">{event_name}</h1>
              <p>{event_intro}</p>
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

const SalesEventsProductsIntro = ({
  sections: { products_intro } = {},
  ...props
}) => (
  <div className="flex flex__columns">
    <div className="sm-12 lg-6 event-text-block">
      <h2 className="alt-type">Latest Deals</h2>
      <p>{products_intro}</p>
    </div>
  </div>
);

const SalesEventsNewsIntro = ({ sections: { news_intro } = {}, ...props }) => (
  <div className="flex flex__columns">
    <div className="sm-12 lg-6 event-text-block">
      <h2 className="alt-type">More Offers</h2>
      <p>{news_intro}</p>
    </div>
  </div>
);

export default SalesEventGenericView;
