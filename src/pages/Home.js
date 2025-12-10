import React, { useState, useEffect, useContext } from "react";

import { Link } from "react-router-dom";
import { Configure } from "react-instantsearch-dom";

import InstantSearch, { Index, BrandIndex } from "../components/InstantSearch";
import Hits from "../components/Hits";
import Result from "../components/Result";

import LatestDrops from "../components/LatestDrops";
import UpComingDrops from "../components/UpComingDrops";
import PopularStyles from "../components/PopularStyles";

import HomeSearchBanner from "../components/HomeSearchBanner";
import HomeBanner from "../components/HomeBanner";
import BrandLogoLink from "../components/BrandLogoLink";

import Meta from "../components/Meta";

import TrackingContext from "../context/Tracking";

import { getUrl } from "../utils";
import Advert from "../components/Advert";
import env from "@beam-australia/react-env";

import moment from "moment";

const ALGOLIA_INDEX = env("ALGOLIA_INDEX");
const ALGOLIA_BRANDS_INDEX = env("ALGOLIA_BRANDS_INDEX");

const carouselOptions = {
  filters: "type:product OR type:article",
  hitsPerPage: 3,
  clickAnalytics: true,
};

const productOptions = (userToken) => ({
  filters: "type:product",
  hitsPerPage: 6,
  clickAnalytics: true,
  userToken: userToken,
});

const upComingReleasesOptions = (userToken, now) => ({
  filters: "type:product",
  hitsPerPage: 12,
  numericFilters: [`date.released>${now.unix()}`],
  clickAnalytics: true,
  userToken: userToken,
});

const newsOptions = {
  filters: "type:article OR type:raffle",
  hitsPerPage: 5,
  clickAnalytics: true,
};

const brandsOptions = {
  filters: "type:brand",
  hitsPerPage: 8,
};

const subBrandsOptions = {
  filters: "type:sub-brand",
  hitsPerPage: 24,
};

const today = new Date();

const metaData = {
  title: `Sneaker News & Release Dates in ${today.getFullYear()} for the UK | The Sole Supplier`,
  description:
    "Find the latest sneaker news, release dates, prices and where to buy. " +
    "The Sole Supplier keeps you up to date with the latest footwear " +
    "rumours and releases.",
  url: getUrl(),
  schema_org: [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      url: getUrl(),
      sameAs: [
        "http://facebook.com/thesolesupplier",
        "https://www.instagram.com/thesolesupplier",
        "https://twitter.com/thesolesupplier",
        "https://www.youtube.com/user/thesolesupplier",
      ],
      "@id": getUrl("/#organization"),
      name: "The Sole Supplier",
      logo: getUrl("/logo.png"),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      url: getUrl(),
      potentialAction: {
        "@type": "SearchAction",
        target: getUrl("/release-dates/?q={search_term_string}"),
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

const Home = ({ location: { key: locationKey } = {} }) => {
  const { userToken } = useContext(TrackingContext);

  const [now] = useState(() => moment());

  const [resultsOpen, setResultsOpen] = useState(false);

  useEffect(() => {
    setResultsOpen(false);
  }, [locationKey]);

  return (

    <>
      <Meta {...metaData} />




      <InstantSearch>

        <article className="site-article hc-gray-bg hc-bb hc-pos-relative" id="home-banner--search">
          <section className={`site-container full-bleed less-padding-top no-padding-bottom hc-pos-unset`}>
            <HomeSearchBanner
            resultsOpen={resultsOpen}
            setResultsOpen={setResultsOpen} />
          </section>
        </article>

        <article className="site-article hc-gray-bg--mobile hc-bb" id="home-banner--slides">
          <section className="site-container full-bleed-mobile less-padding-top-mobile less-padding-bottom-mobile ">
            <Index id="carousel" indexName={`${ALGOLIA_INDEX}_order_sticky`}>
              <Configure {...carouselOptions} />
              <HomeBanner />
            </Index>
          </section>
        </article>

        <article
          className={`site-article hc-bb ${
            resultsOpen ? "desktop-hide-animate" : ""
          }`}
        >
          <section className="site-container">
            <Index
              indexId="products"
              indexName={`${ALGOLIA_INDEX}_order_menu_order`}
            >
              <Configure {...productOptions(userToken)} />
              <LatestDrops />
            </Index>
          </section>
        </article>

        <article className="site-article hc-bb">
          <section className="site-container full-bleed-mobile">
            <article className="upcoming-releases">
              <Index
                indexId="products_release_date_asc"
                indexName={`${ALGOLIA_INDEX}_order_release_date_asc`}
              >
                <Configure {...upComingReleasesOptions(userToken, now)} />
                <UpComingDrops />
              </Index>
            </article>
          </section>
        </article>

        <article className={`site-article hc-bb`}>
          <section className="site-container full-bleed-mobile">
            <article className="popular-subbrands">
              <BrandIndex
                indexId="subbrand"
                indexName={`${ALGOLIA_BRANDS_INDEX}_order_popular`}
              >
                <Configure {...subBrandsOptions} />
                <PopularStyles />
              </BrandIndex>
            </article>
          </section>
        </article>

        <article className="site-article hc-bb">
          <section className="site-container">
            <Index indexId="news">
              <Configure {...newsOptions} />
              <article className="news-stack">
                <h2 className="alt-type">{"Latest News"}</h2>
                <div className="flex flex__columns ">
                  <div className="sm-12 lg-8 main-col">
                    <Hits
                      hitComponent={Result}
                      hitProps={{ showUserInteraction: false }}
                    />

                    <div className="action-box">
                      <Link to="/news/" className="btn btn--outlined">
                        {"View more news"}
                      </Link>
                      <Link to="/raffles/" className="btn btn--outlined">
                        {"View more raffles"}
                      </Link>
                    </div>
                  </div>
                  <div className="sm-12 lg-4 main-col">
                    <Advert placement="home-news-feed" imageType="news_feed" />
                  </div>
                </div>
              </article>
            </Index>
          </section>
        </article>

        <article className="site-article">
          <section className="site-container">
            <article className="popular-brands">
              <h2 className="alt-type">Popular Brands</h2>
              <BrandIndex indexId="brand">
                <Configure {...brandsOptions} />
                <div className="flex flex--grid brands-area">
                  <Hits hitComponent={BrandLogoLink} />
                </div>
              </BrandIndex>
              <div className="action-box">
                <Link to="/brands/" className="btn btn--outlined">
                  {"View more brands"}
                </Link>
              </div>
            </article>
          </section>
        </article>
      </InstantSearch>
    </>
  );
};

export default Home;
