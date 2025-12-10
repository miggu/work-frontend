import React, { useContext } from 'react';

import { createInstantSearch } from 'react-instantsearch-dom/server';
import { Index as DefaultIndex } from 'react-instantsearch-dom';

import AlgoliaContext from '../context/Algolia';

const { InstantSearch, findResultsState } = createInstantSearch();
export { findResultsState };

export const useIndexName = indexKey => {
  const { indexes: { [indexKey]: indexName } } = useContext(AlgoliaContext);
  return indexName;
}

const makeIndex = indexKey => props => (
  <DefaultIndex indexName={useIndexName(indexKey)} {...props} />
);

export default props => {
  const { indexes: { main }, ...context } = useContext(AlgoliaContext);
  return (
    <InstantSearch {...context} indexName={main} {...props} />
  );
};

export const Index = makeIndex('main');
export const BrandIndex = makeIndex('brands');
export const ScraperIndex = makeIndex('scraper');
