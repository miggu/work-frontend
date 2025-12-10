import React, { useState, useContext } from 'react';
import Icon from "../Icon";
import env from "@beam-australia/react-env";

import { Configure } from 'react-instantsearch-dom';

import TrackingContext from "../../context/Tracking";

import Pagination from '../Pagination';
import Hits from '../Hits';
import Result from '../Result';

import Filters from './Filters';
import MobileSorting from './MobileSorting';
import TopSorting from './TopSorting';
import NoSorting from './NoSorting';

import moment from "moment";

const ALGOLIA_INDEX = env("ALGOLIA_INDEX");

const filterHits = (searchState, now, userToken) => ({


  ...( searchState && searchState.sortBy === `${ALGOLIA_INDEX}_order_release_date_asc`
    ? {
      numericFilters: [`date.released>${now.unix()}`],
      clickAnalytics: true,
    }
    : searchState && searchState.sortBy === `${ALGOLIA_INDEX}_order_release_date_desc`
    ? {
      numericFilters: [`date.released<${now.unix()}`],
      clickAnalytics: true,
    }
    : searchState && searchState.sortBy === `${ALGOLIA_INDEX}_order_menu_order`
    ? {
      clickAnalytics: true,
      userToken
    }
    : {} )


});

const NotFoundComponent = () => (
  <p className="hc-tac h3" style={{ margin: '0 auto', textAlign: 'center' }}>
    No results found.
  </p>
);

const ProductList = ({
  searchState, topfilter = '',
  defaultExpandDesktopFilters = true,
  showBrands = false, showSubBrands = false, showSorting = false, showSalesEvents = false, showFilters = true,
  paginationComponent: PaginationComponent = Pagination,
  notFoundComponent = NotFoundComponent,
}) => {

  const [now] = useState(() => moment())

  const [isOpen, setIsOpen] = useState( false )


  const { userToken } = useContext(TrackingContext);

  return (
    <>
      <div className="product-feed">
        <p
          className="mobile-filters-filtering-bar"
          onClick={() => setIsOpen(isOpen => !isOpen)}
        >
          <span className="header alt-type">Filter footwear</span>
          <Icon
            className="mobile-filtering-filtering-bar--button"
            name="sliders"
            width="35"
            height="35"
            viewBox="0 0 960 560"
            stroke="#4D4D4F"
            fill="#4D4D4F"
          />
        </p>

        <div
          className={`sm-12 lg-12 mobile-filters-filtering ${
            isOpen ? "mobile-filters-filtering--is-open" : ""
          }`}
        >
          {showBrands || showSubBrands ? (
            <Filters
              showBrands={showBrands}
              showSubBrands={showSubBrands}
              showSalesEvents={showSalesEvents}
              defaultExpandFilters={defaultExpandDesktopFilters}
            />
          ) : null}
        </div>

        <div className="sm-12 lg-12 mobile-filters-sorting hc-only-mobile">
          { showFilters &&
          <MobileSorting />
          }
        </div>

        <div className="sm-12 desktop-top-sort hc-only-desktop">
          { showFilters ? (
            <TopSorting />
          ) : (
            <NoSorting />
          )}
        </div>

        <div className="desktop-flex">
          <div className="sm-12 lg-2 desktop-filters">
            {showBrands || showSubBrands ? (
              <Filters
                defaultExpandFilters={defaultExpandDesktopFilters}
                showBrands={showBrands}
                showSubBrands={showSubBrands}
                showSalesEvents={showSalesEvents}
              />
            ) : null}
          </div>

          <div
            className={
              showSorting
                ? `lg-10 product-feed-grid`
                : `lg-12 product-feed-grid product-feed-grid-4col`
            }
          >
            <div className="product-feed-inner">
              <div className="flex flex--grid">
                <Configure {...filterHits(searchState, now, userToken)} />

                <Hits
                  hitComponent={Result}
                  notFoundComponent={notFoundComponent}
                  hitProps={{ showUserInteraction: false , forceCheckActive: false  }}
                />
              </div>
            </div>

            <div className="pagination">
              <PaginationComponent />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductList;
