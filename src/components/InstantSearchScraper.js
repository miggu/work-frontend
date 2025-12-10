import React, { useContext, Fragment } from "react";

import { InstantSearch, Index as DefaultIndex } from "react-instantsearch-dom";
import { Configure } from "react-instantsearch-dom";
import AlgoliaContext from "../context/Algolia";

const useIndexName = indexKey => {
  const {
    indexes: { [indexKey]: indexName }
  } = useContext(AlgoliaContext);
  return indexName;
};

const makeIndex = indexKey => props => {
  const indexName = useIndexName(indexKey);
  return indexName ? (
    <DefaultIndex indexName={indexName} {...props} />
  ) : (
    <Fragment children={props.children} key={props.key} />
  );
};

const makeConfigure = indexKey => props =>
  useIndexName(indexKey) ? (
    <Configure {...props} />
  ) : (
    <Fragment children={props.children} key={props.key} />
  );

export default props => {
  const {
    indexes: { scraper },
    ...context
  } = useContext(AlgoliaContext);

 return scraper ? <InstantSearch {...context} indexName={scraper} {...props} /> : <Fragment children={props.children} key={props.key}/>;

};


export const ScraperConfigure = makeConfigure("scraper");
export const ScraperIndex = makeIndex("scraper"); 
