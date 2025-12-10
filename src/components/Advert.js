import React from "react";
import { Index } from "../components/InstantSearch";
import { Configure } from "react-instantsearch-dom";

import Hits from "../components/Hits";
import Result from "../components/Result";


const Advert = ({placement, imageType }) => {

 
  const advertOptions = {
    filters: `type:advert AND placement:${placement}`,
    hitsPerPage: 2
  };

  return (
    <Index indexId="advert">
      <Configure {...advertOptions} />
      <div className={`advert advert__holder advert__placement--${placement}`} >
        <div className="advert__size">
          <Hits hitComponent={Result} hitProps={{ imageType }} />
        </div>
      </div>
    </Index>
  );
};

export default Advert;
