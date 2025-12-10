
// This component is used to display a set of the latest 6 trainers on the page.
// It will be primarily used on the homepage, but could be dropped in elsewhere.
// ProductResult is output in the code below.

import React from "react";

import Hits from "../components/Hits";
import Result from "../components/Result";

import { Link } from "react-router-dom";

const LatestDrops = ({
  itemsName = "drops",
  viewMoreLinksTo = "/release-dates/"
}) => {
  return (
    <article className="latest-drops">
      <h2 className="alt-type event-page-hide">Latest {itemsName}</h2>

      <div className="flex flex--grid">
        <Hits hitComponent={Result} hitProps={{ showUserInteraction: false }} />
      </div>

      <div className="action-box">
        <Link to={viewMoreLinksTo} className="btn btn--outlined">
          {`View more ${itemsName}`}
        </Link>
      </div>
    </article>
  );
};

export default LatestDrops;
