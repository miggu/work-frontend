import React, { useState } from "react";
import moment from "moment";

import { Configure } from 'react-instantsearch-dom';
import InstantSearch, { Index } from "../components/InstantSearch";
import Pagination from '../components/Pagination';

import Meta from "../components/Meta";
import Breadcrumb from "../components/Breadcrumb";
import Advert from "../components/Advert";
import CarouselHits from "../components/CarouselHits";
import IfHits from "../components/IfHits";

import Hits from "../components/Hits";
import Result from "../components/Result";
import RaffleSlide from '../components/Slide/RaffleSlide';

import useLocationState from "../hooks/useLocationState";
import useClevertapEvent from '../hooks/useClevertapEvent';

import { getUrl } from "../utils";

const today = new Date();

const getMetaData = path => ({
  title: `Upcoming Sneaker Raffles ${today.getFullYear()} UK | The Sole Supplier`,
  description: `Click through for a full list of raffles, including everything from online to in-store and Instagram raffles`,
  url: getUrl(path)
});

const getActiveRaffleOptions = now => ({
  filters: "type:raffle",
  hitsPerPage: 10,
  numericFilters: [`date.close>${now.unix()}`]
});

const getPastRaffleOptions = now => ({
  filters: "type:raffle",
  hitsPerPage: 10,
  numericFilters: [`date.close<${now.unix()}`]
});

const toLocation = ({
  indices: { "past-raffles": { page = 1 } = {} } = {}
}) => ({
  search: {
    ...(page && page > 1 ? { page } : {})
  }
});

const fromLocation = ({ search: { page = 1 } = {} }) => ({
  indices: {
    "past-raffles": { page }
  }
});



const RaffleFeedView = () => {

  const page_data = {
    "Page": "Raffle Feed"
  }
  useClevertapEvent( 'Raffle List View', page_data );

  const NotFoundComponent = ({ type }) => (
    <div className="page-title hc-tac">
      <p
        style={{ fontSize: "16px", margin: "50px 0" }}
      >{`There are no current ${type} raffles at present! `}</p>
    </div>
  );

  const [
    searchState, setSearchState, createURL,
  ] = useLocationState(toLocation, fromLocation);

  const [now] = useState(() => moment());

  const breadcrumbItems = [{ pathname: "/raffles/", name: "Raffles" }];

  return (
    <InstantSearch
      indexName="past-raffles"
      searchState={searchState}
      onSearchStateChange={setSearchState}
      createURL={createURL}
    >
      <Meta {...getMetaData(createURL(searchState))} />

      <Index indexId="active-raffles">
        <Configure {...getActiveRaffleOptions(now)} />
        <article className="site-article">
          <section className="site-container less-padding-top less-padding-bottom">
            <Breadcrumb items={breadcrumbItems} />

            <div className="page-title hc-tac">
              <h1>Open Raffles</h1>

            </div>
            <Advert />
          </section>
        </article>

        <IfHits notFoundComponent={() => <NotFoundComponent type="open" />} >
          <article className="site-article hc-bb--mobile">
            <section className="site-container full-bleed-mobile less-padding-top">
              <CarouselHits
                count="20"
                className="carousel--mobile_hero"
                dots={true}
                centerMode={true}
                centerPadding="14px"
                />
              <div className="carousel--mobile_hero">
                <Hits hitComponent={RaffleSlide} />
              </div>
            </section>
          </article>
        </IfHits>
      </Index>

      <article className="site-article hc-bb">
        <section className="site-container ">
          <article className="news-stack news-stack-centered">
            <h2>Past Raffles</h2>
            <div className="flex flex__columns flex--center">
              <div className="sm-12 lg-8 main-col">
                <Index indexId="past-raffles">
                  <Configure {...getPastRaffleOptions(now)} />
                  <IfHits notFoundComponent={NotFoundComponent}>
                    <Hits hitComponent={Result} hitProps={{ pastRaffle: true }} />
                  </IfHits>
                  <div className="pagination">
                    <Pagination />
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

export default RaffleFeedView;
