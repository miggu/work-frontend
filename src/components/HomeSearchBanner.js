import React, { useState, useEffect } from 'react';
import {
  SearchBox,
  connectStateResults,
  Configure
} from "react-instantsearch-dom";

import Hits from "./Hits";
import IfHits from "./IfHits";
import ViewMore from "./ViewMore";
import InstantSearch from "./InstantSearchDynamic";
import { Index } from "./InstantSearch";
import Icon from "./Icon";
import ResponsiveImage from "./ResponsiveImage";

import SearchResult from "./SearchResult";
import Result from "./Result";

import BannerBackgroundMobile from "../assets/img/mobile-thumbnail-2.jpg";
import BannerBackgroundDesktop from "../assets/img/desktop-background-2.jpg";

import qs from "qs";

const options = {
  product: {
    clickAnalytics: true,
    filters: "type:product",
    hitsPerPage: 9
  },
  news: {
    clickAnalytics: true,
    filters: "type:article",
    hitsPerPage: 6
  },
  suggestion: {
    hitsPerPage: 5
  }
};

const RefinedResults = connectStateResults(
  ({ searchResults, wrapperClass, type, label, currentDisplay, displayType }) =>
    searchResults && (
      <span
        className={`${wrapperClass}__list-item`}
        onClick={event => {
          displayType(type);
        }}
      >
        {label} ({searchResults.nbHits})
      </span>
    )
);

const SearchSuggestion = ({ hit: { query, objectID }, onClick }) => {
  return (
    <li key={objectID} onClick={onClick} className="btn btn--tag btn--dark">
      {query}
    </li>
  );
};

const noResults = ({ allSearchResults }) => {
  const {
    products: { nbHits: productHits } = {},
    news: { nbHits: newsHits } = {}
  } = allSearchResults || {};

  return productHits === 0 && newsHits === 0;
}

const AllResults = connectStateResults(({ searchState, searchResults }) => {
  return searchResults && searchResults.nbHits !== 0 ? null : (
    <div className="search-panel__noresults">
      <p className="search-panel__noresults-searchterm">
        No results for “{searchState.query}”
      </p>
    </div>
  );
});

const ViewMoreProducts = connectStateResults(({ searchResults, ...props }) => {
  return searchResults && searchResults.nbHits ? <ViewMore message="View All Results" {...props} /> : null;
});

const ViewMoreArticles = connectStateResults(({ searchResults, ...props }) => {
  return searchResults && searchResults.nbHits ? <ViewMore message="View More News" {...props} /> : null;
});


const SearchPanelResults = ({
  wrapperClass = "",
  close = () => {},
  setQuery = () => {},
  query,
  displayState,
  setDisplayState
}) => {

  const searchLocationProducts = {
    pathname: "/release-dates/",
    search: qs.stringify({ q: query })
  };
  const searchLocationArticles = {
    pathname: "/news/",
    search: qs.stringify({ q: query })
  };

  const [showNews, setShowNews] = useState(false);

  const indexObject = { Root: ({ children }) => children, props: {} };

  return (

    <>


    <div className={`${wrapperClass}__results-wrap`}>

      <div className={`${wrapperClass}__results site-container ${showNews && 'show-news'}`}>

        <div className={`${wrapperClass}__results-header hc-desktop-hide`}>
          <h2 className="alt-type">Your results</h2>
          <div>
          <Index indexId="products" root={indexObject}>
            <IfHits>
            <button className={`${!showNews && 'active'}`} onClick={() => { setShowNews(false) }}>
            <RefinedResults
              label="Footwear"
              type="release-dates"
              wrapperClass={`${wrapperClass}__refine`}
              displayType={setDisplayState}
              currentDisplay={displayState}
            />
            </button>
            </IfHits>
          </Index>
          <Index indexId="news" root={indexObject}>
            <IfHits>
            <button className={`${showNews && 'active'}`} onClick={() => { setShowNews(true) }}>
            <RefinedResults
              label="News"
              type="article"
              wrapperClass={`${wrapperClass}__refine`}
              displayType={setDisplayState}
              currentDisplay={displayState}
            />
            </button>
            </IfHits>
          </Index>
          </div>
        </div>

        <div className="flex flex__columns">

          <div className="sm-6 lg-8">

            <Index indexId="products">
              <Configure {...options.product} />
              <div
                className={`${wrapperClass}__wrapper--products`}
              >
                <h2 className="alt-type hc-mobile-hide">Product Results</h2>
                <div className={`${wrapperClass}__list`}>
                  <Hits
                    hitComponent={Result}
                    hitProps={{ showUserInteraction: false, showPriceAndStock: false }}
                  />
                </div>
                <ViewMoreProducts
                  to={searchLocationProducts}
                  onClick={close}
                />
              </div>
            </Index>

          </div>
          <div className="sm-6 lg-4">

            <Index indexId="news">
              <Configure {...options.news} />
              <div className={`${wrapperClass}__wrapper--news`}>
                <h2 className="alt-type hc-mobile-hide">News Results</h2>
                <div className={`${wrapperClass}__list`}>
                  <Hits
                    hitComponent={SearchResult}
                    hitProps={{ onClick: close }}
                  />
                </div>
                <ViewMoreArticles
                  to={searchLocationArticles}
                  onClick={close}
                />
              </div>
            </Index>

          </div>

        </div>

      </div>

    </div>

    </>
  );
};




const HomeSearchBanner  = ({
  wrapperClass = "search-banner",
  closeSearch,
  setOverlay,
  active = false,
  setActive = false,
  setResultsOpen = () => {},
  resultsOpen = false
}) => {
  useEffect(() => {
    const handler = ({ keyCode }) => keyCode === 27;
    document.addEventListener("keyup", handler, false);
    return () => document.removeEventListener("keyup", handler, false);
  });


  const [searchState, setSearchState] = useState({});
  const [displayState, setDisplayState] = useState("release-dates");

  const setQuery = query => {
    setSearchState({ ...searchState, query });
  };

  const { query } = searchState;


  const resultsProps = {
    wrapperClass,
    query,
    setQuery,
    displayState,
    setDisplayState,
  };


  return (

    <InstantSearch
      searchState={searchState}
      onSearchStateChange={setSearchState}
    >

    <div className={`${wrapperClass}__wrap search-banner__results-${ resultsOpen ? "open" : "closed" }`} >

      <div className={`${wrapperClass}__group`}>

        <ResponsiveImage
          className="banner-bg-image"
          url={BannerBackgroundDesktop}
          url_medium={BannerBackgroundDesktop}
          url_small={BannerBackgroundMobile}
          ampProps={{ width: 1600, height: 900, layout: "responsive" }}
        />

        <div className={`${wrapperClass}__search-box`}>

          <div className={`${wrapperClass}__text`}>

            <h2>Search Trainers From 100+ Retailers</h2>
            <span>including latest pricing and availability</span>

          </div>

          <SearchBox
            autoFocus={false}
            translations={{ placeholder: "Search" }}
            onFocus={() => { setResultsOpen(true) }}
            onChange={() => { setResultsOpen(true) }}
            onReset={() => { setResultsOpen(false) }}
            reset="Cancel"
            submit={
              <Icon
                name="search"
                width={15}
                height={15}
                viewBox="0 0 1792 1792"
                fill="#B7B7B8"
              />
            }
            onSubmit={event => {
              event.preventDefault();
            }}
          />


        </div>


          <div className={`${wrapperClass}__suggestions-wrap`}>
            <Index indexName="search_suggestions">
              <ul className={`${wrapperClass}__suggestions`}>
                <Configure {...options.suggestion} />
                <Hits
                  characterLimit={24}
                  hitComponent={SearchSuggestion}
                  hitProps={{
                    onClick: e => {
                      setQuery(e.target.innerText || e.target.textContext);
                      setResultsOpen(true);
                    }
                  }}
                />
              </ul>
            </Index>

            <IfHits condition={noResults}>
            <AllResults />
            </IfHits>

          </div>


      </div>


      {resultsOpen && <SearchPanelResults {...resultsProps} />}

    </div>

    </InstantSearch>
  );
}

export default HomeSearchBanner
