import React from "react";
import { Configure, connectSearchBox } from 'react-instantsearch-dom';

import InstantSearch from "../components/InstantSearch";
import Pagination from '../components/Pagination';

import Hits from "../components/Hits";
import Result from "../components/Result";
import Advert from "../components/Advert";

import Breadcrumb from "../components/Breadcrumb";
import CarouselHits from "../components/CarouselHits";
import Meta from "../components/Meta";

import CustomRefinementList from "../components/CustomRefinementList";

import useLocationState from '../hooks/useLocationState';
import useClevertapEvent from '../hooks/useClevertapEvent';


import { getUrl } from '../utils';

const today = new Date();

const getMetaData = path => ({
  title: `Sneaker News ${today.getFullYear()} | The Sole Supplier`,
  description:
    "Discover the latest cutting edge news, rumours and culture from the " +
    "footwear scene. Covering top brands including Nike, Converse, " +
    "adidas and Yeezy.",
  url: getUrl(path),
});

const serialiseList = (name, prefix, list = []) =>
  list.length > 0 ? { [name]: list.map(stripPrefix(prefix)) } : {};

const deserialiseList = (name, prefix, list = []) =>
  (list.length > 0 ? { [name]: list.map(value => `${prefix}${value}`) } : {});


const newsOptions = {
  filters: "type:article",
  hitsPerPage: 8,
  clickAnalytics: true
};

const stripPrefix = prefix => value =>
  value.startsWith(prefix) ? value.replace(prefix, "") : value;

const toLocation = ({
  refinementList: {
    "taxonomy.brand": brands,
    "taxonomy.sub_brand": sub_brands,
    "taxonomy.sales_event": sales_events,
  } = {},
  query,
  page,
}) => ({
  search: {
    ...serialiseList("brands", "brand:", brands),
    ...serialiseList("sub_brands", "sub-brand:", sub_brands),
    ...serialiseList("sales_events", "sales-event:", sales_events),
    ...(query ? { q: query } : {}),
    ...(page && page > 1 ? { page } : {}),
  },
});

const fromLocation = ({
  search: { brands, sub_brands, sales_events, q: query, page = 1 } = {},
}) => ({
  refinementList: {
    ...deserialiseList("taxonomy.brand", "brand:", brands),
    ...deserialiseList("taxonomy.sub_brand", "sub-brand", sub_brands),
    ...deserialiseList("taxonomy.sales_event", "sales-event:", sales_events),
  },
  query,
  page,
});

const NoShowCustomSearchBox = () => <></>;

const CustomSearchBox = connectSearchBox(NoShowCustomSearchBox);



const NewsFeedView = ({ location: { search: querystring } }) => {

  const [searchState, setSearchState, createURL] = useLocationState(toLocation, fromLocation);

  const page_data = {
    Page: "News Feed"
  };
  useClevertapEvent("News Feed View", page_data);


  const carouselSize = 3;

  const { query, refinementList : { "taxonomy.sales_event":salesEvent } } = searchState;

  const breadcrumbItems = [{ pathname: "/news/", name: "News" }];

  const hideHero = query || salesEvent



  return (
    <InstantSearch
      searchState={searchState}
      onSearchStateChange={setSearchState}
      createURL={createURL}
    >
      <Configure {...newsOptions} />
      <Meta {...getMetaData(createURL(searchState))} />
      <section className="site-container less-padding-top less-padding-bottom">
        <Breadcrumb items={breadcrumbItems} />
      </section>
      <article className="site-article">
        <section className="site-container no-padding" />
      </article>

      <article className="site-article hc-bb">
        <section className="site-container full-bleed-mobile less-padding-top">
          {query ? (
            <div className="page-title hc-tac">
              {" "}
              <h1>
                News Search for:{" "}
                <span style={{ color: "#949495" }}>{query}</span>
              </h1>
            </div>
          ) : salesEvent ? (
            <div className="page-title hc-tac">
              <h1>Sales And Offers</h1>
              <p className="page-description">
                We bring you the latest offers and discount codes available
                from the UK’s best trainers and sportswear retailers including
                Nike, adidas, Footlocker and more. Be sure to download our app
                and sign up to our newsletter and you’ll never miss an offer!
              </p>
            </div>
          ) : (
            <CarouselHits
              count={carouselSize}
              className="carousel--hero"
              breakpoint={768}
              responsiveness="largeOnDesktop"
              hitProps={{ showSocialShare: false }}
            />
          )}
        </section>
      </article>

      <article className="site-article hc-bb">
        <section className="site-container">
          <article className="news-stack">
            <div className="flex flex__columns flex--center">
              <div className="sm-12 lg-8 main-col">
                <Hits
                  hitComponent={Result}
                  offset={hideHero || carouselSize}
                  hitProps={{ showUserInteraction: false }}
                />
                <CustomSearchBox />
                <CustomRefinementList
                  attribute="taxonomy.sales_event"
                  taxonomy="sales_event"
                  limit={9999}
                  invisible
                />

                <div className="pagination">
                  <Pagination />
                </div>
              </div>
              <div className="sm-12 lg-4 sidebar-col">
                <Advert placement="news-feed" imageType="news_feed" />
              </div>
            </div>
          </article>
        </section>
      </article>
    </InstantSearch>
  );
};

export default NewsFeedView;
