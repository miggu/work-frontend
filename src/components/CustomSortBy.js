import React from "react";
import { connectSortBy } from "react-instantsearch-dom";

const SortBy = ({ items, refine }) => {
  return (
    <div className="sort-holder">
      <ul>
        {items.map((item, key) => (
          <li key={key}>
            <span
              className={item.isRefined ? "selected btn btn--sizes" : "btn btn--sizes btn--white"}
              onClick={event => {
                event.preventDefault();
                refine(item.value);
              }}
            >
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

const CustomSortBy = connectSortBy(SortBy);

export default CustomSortBy;
