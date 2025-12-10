import React, { useState, useEffect, useContext } from 'react';
import { useHistory } from "react-router-dom";
import {
  SearchBox,
  connectStateResults,
  Configure
} from "react-instantsearch-dom";

import Hits from "../Hits";
import IfHits from "../../components/IfHits";
import ViewMore from "../ViewMore";
import InstantSearch from "../../components/InstantSearchDynamic";
import { Index } from "../../components/InstantSearch";
import Icon from "../Icon";

import TrackingContext from "../../context/Tracking";

import SearchResult from "../SearchResult";

import qs from "qs";

const options = {
  product: {
    filters: "type:product",
    hitsPerPage: 5,
    clickAnalytics: true
  },
  news: {
    filters: "type:article",
    hitsPerPage: 5,
    clickAnalytics: true
  },
  suggestion: {
    hitsPerPage: 7,
    clickAnalytics: true
  }
};

const RelatedSearches = connectStateResults(({ searchResults }) => {
  return searchResults && searchResults.nbHits ? (
    <span onClick={() => {}} className="search-panel__suggestions-message">
      Related searches
    </span>
  ) : null;
});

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

const RefinedResults = connectStateResults(
  ({ searchResults, wrapperClass, type, label, currentDisplay, displayType }) =>
    searchResults && (
      <li
        style={{ fontWeight: type === currentDisplay ? "bold" : "" }}
        className={`${wrapperClass}__list-item`}
        onClick={event => {
          displayType(type);
        }}
      >
        {label} ({searchResults.nbHits})
      </li>
    )
);

const ViewMoreProducts = connectStateResults(({ searchResults, ...props }) => {
  return searchResults && searchResults.nbHits ? <ViewMore {...props} /> : null;
});

const ViewMoreArticles = connectStateResults(({ searchResults, ...props }) => {
  return searchResults && searchResults.nbHits ? <ViewMore {...props} /> : null;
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

  const indexObject = { Root: ({ children }) => children, props: {} };

  return (
    <div
      className={`${wrapperClass}__content ${wrapperClass}__content--active`}
    >
      <div className="aux">
        <Icon
          onClick={close}
          name="close"
          width={18}
          height={18}
          viewBox="0 0 1792 1792"
          fill="#949495"
          className={`${wrapperClass}__closeme`}
        />
        <Index indexName="search_suggestions">
          <ul className={`${wrapperClass}__suggestions`}>
            <Configure {...options.suggestion} />
            <RelatedSearches />
            <Hits
              characterLimit={24}
              hitComponent={SearchSuggestion}
              hitProps={{
                onClick: e => {
                  setQuery(e.target.innerText || e.target.textContext);
                }
              }}
            />
            <ViewMore />
          </ul>
        </Index>

        <ul className={`${wrapperClass}__refine`}>
          <Index indexId="products" root={indexObject}>
            <IfHits>
              <RefinedResults
                label="New Releases"
                type="release-dates"
                wrapperClass={`${wrapperClass}__refine`}
                displayType={setDisplayState}
                currentDisplay={displayState}
              />
            </IfHits>
          </Index>
          <Index indexId="news" root={indexObject}>
            <IfHits>
              <RefinedResults
                label="News"
                type="article"
                wrapperClass={`${wrapperClass}__refine`}
                displayType={setDisplayState}
                currentDisplay={displayState}
              />
            </IfHits>
          </Index>
        </ul>

        <IfHits condition={noResults}>
        <AllResults />
        </IfHits>

        <div className={`${wrapperClass}__results`}>
          <div className={`${wrapperClass}__scroll-div scroll-div`}>
            <Index indexId="products">
              <Configure {...options.product} />
              <div
                id="release-dates"
                className={`${wrapperClass}__wrapper--products`}
              >
                <ul className={`${wrapperClass}__list`}>
                  <Hits
                    hitComponent={SearchResult}
                    hitProps={{ onClick: close }}
                  />
                  <ViewMoreProducts
                    to={searchLocationProducts}
                    onClick={close}
                  />
                </ul>
              </div>
            </Index>

            <Index indexId="news">
              <Configure {...options.news} />
              <div className={`${wrapperClass}__wrapper--news`} id="posts">
                <ul className={`${wrapperClass}__list`}>
                  <Hits
                    hitComponent={SearchResult}
                    hitProps={{ onClick: close }}
                  />
                  <ViewMoreArticles
                    to={searchLocationArticles}
                    onClick={close}
                  />
                </ul>
              </div>
            </Index>
          </div>
        </div>
      </div>
    </div>
  );
};

const SearchPanel = ({
  wrapperClass = "",
  closeSearch,
  setOverlay,
  active,
  setActive,
  classModifier = "in-modal"
}) => {
  useEffect(() => {
    const handler = ({ keyCode }) => keyCode === 27 && closeOnDesktop();
    document.addEventListener("keyup", handler, false);
    return () => document.removeEventListener("keyup", handler, false);
  });
  const history = useHistory();

  const [searchState, setSearchState] = useState({});
  const [displayState, setDisplayState] = useState("release-dates");

  const setQuery = query => {
    setSearchState({ ...searchState, query });
  };

  const { query } = searchState;

  const { clevertap } = useContext(TrackingContext);

  const ctSearchCloseTrack = result => {
    const search_click_data = {
      "Search Click": result
    };

    clevertap.event.push("Search Click", search_click_data);
  };

  const closeOnDesktop = result => {
    setActive(false);
    setOverlay(false);
    closeSearch();
    ctSearchCloseTrack(result);
  };

  const ctSearchOpenTrack = () => {
    const search_data = {
      Search: "Open"
    };

    clevertap.event.push("Search Overlay", search_data);
  };

  const openOnDesktop = () => {
    // sending up event to parent > parent for overlay / opensearch
    setActive(true);
    setOverlay(true);
    ctSearchOpenTrack();
  };

  const resultsProps = {
    wrapperClass,
    query,
    setQuery,
    displayState,
    setDisplayState,
    close: closeOnDesktop
  };

  return (
    <div
      className={`${wrapperClass} ${wrapperClass}--${displayState} ${wrapperClass}--${classModifier} ${
        active ? wrapperClass + "--" + classModifier + "__active" : ""
      }`}
    >
      <InstantSearch
        searchState={searchState}
        onSearchStateChange={setSearchState}
        indexName="search_suggestions"
      >
        <SearchBox
          autoFocus={active}
          className={`${wrapperClass}__searchbox`}
          onClick={openOnDesktop}
          translations={{ placeholder: "Search" }}
          reset={
            <Icon
              name="times-circle"
              width={15}
              height={15}
              viewBox="0 0 1792 1792"
              fill="#949495"
              className={`${wrapperClass}__ios-close`}
            />
          }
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
            history.push({pathname: '/release-dates/', search:  qs.stringify( { q:query })  }  );
            closeOnDesktop();
          }}
        />

        <span
          onClick={closeOnDesktop}
          className="cancel-aux"
          style={{
            position: "absolute",
            right: "45px",
            top: "35px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          Cancel
        </span>

        {active && <SearchPanelResults {...resultsProps} />}
      </InstantSearch>
    </div>
  );
};

export default SearchPanel;
