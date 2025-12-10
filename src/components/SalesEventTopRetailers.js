import React from "react";
import SalesEventAdverts from "./SalesEventAdverts";

const SalesEventsTopRetailers = ({
  sections: { retailer_intro } = {},
  adverts,
  ...props
}) => (

<section className="site-container event-page-container full-bleed-mobile ">
  <div className="">
    <div className="sm-12 lg-6 event-text-block">
      <h2 className="alt-type">Top Retailers</h2>
      <p className="text--small">{retailer_intro}</p>
    </div>

    <section className="site-article carousel--four-desktop">
      <SalesEventAdverts adverts={adverts} />
    </section>

  </div>
</section>

);

export default SalesEventsTopRetailers;
