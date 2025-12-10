import React from "react";
import { connectSortBy } from "react-instantsearch-dom";

const TopSortBy = ({ items, hideFilters, refine }) => {
  return (
    <>
      <span className={`top-sort-by ${hideFilters ? "top-sort-by--hide-filters" : ""}`}>Filters</span>
      <ul className={`top-sort-by__items-list ${hideFilters ? "top-sort-by__items-list--hide-filters" : ""}`}>
        {items.map((item, key) => (
          <li key={key}>
            <h2>
              <span
                className={item.isRefined ? "selected" : ""}
                onClick={event => {
                  event.preventDefault();
                  refine(item.value);
                }}
              >
                {item.label}
              </span>
            </h2>
          </li>
        ))}
      </ul>
    </>

  );
};

const CustomTopSortBy = connectSortBy(TopSortBy);

export default CustomTopSortBy;
