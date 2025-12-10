import React, { useContext } from "react";

import { InstantSearch } from "react-instantsearch-dom";

import AlgoliaContext from "../context/Algolia";

export default props => {
  const { indexes: { main }, ...context } = useContext(AlgoliaContext);
  return (
    <InstantSearch {...context} indexName={main} {...props} />
  );
};
