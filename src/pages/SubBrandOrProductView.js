import React, { Fragment, useState } from 'react';

import { Configure } from 'react-instantsearch-dom';
import InstantSearch, { Index, BrandIndex } from '../components/InstantSearch';
import SingleHit from '../components/SingleHit';
import IfHits from '../components/IfHits';

import SubBrandList from "../components/SubBrandList";

import useLocationFields from '../hooks/useLocationFields';

import { getProductOptions, ProductContent } from './ProductView';

import {
  getProductsOptions, getNewsOptions, getSubBrandOptions, subBrandListingOptions,
  SubBrandHeader, SubBrandProducts, SubBrandNews, SubBrandFooter,
} from './SubBrandView';

import NotFound from '../components/NotFound';

const SubBrandOrProductView = ({
  match, match: { params, params: { slug } },
  location,
  ...props
}) => {
  const { hit, hit: { type } = {}, insightsFields = {} } = useLocationFields(['hit']);

  const [searchState, setSearchState] = useState({});
  const { indices: {
    products: productsSearchState = {},
  } = {} } = searchState;

  const noResults = ({
    allSearchResults: {
      product: { nbHits: productHits } = {},
      'sub-brand': { nbHits: subBrandHits } = {},
    } = {},
  }) => productHits === 0 && subBrandHits === 0;

  const subBrandResults = ({
    searchResults,
    allSearchResults: {
      'sub-brand': { nbHits: subBrandHits } = {},
    } = {},
  }) => subBrandHits > 0 && searchResults && searchResults.nbHits > 0;

  if (type === 'product') return (
    <div>
      <ProductContent {...hit} hit={hit} location={location} insightsFields={insightsFields} />
    </div>
  );

  return (
    <InstantSearch indexName="sub-brand" searchState={searchState}
                   onSearchStateChange={setSearchState}>
      <Index indexId="product">
        <Configure {...getProductOptions(params)} />
        <SingleHit hitComponent={ProductContent} hitProps={{ location, insightsFields }}
                   notFoundComponent={Fragment} />
      </Index>
      <BrandIndex indexId="sub-brand">
        <Configure {...getSubBrandOptions(params)} />
        <SingleHit hitComponent={SubBrandHeader} hitProps={{ location, params }}
                   notFoundComponent={Fragment} />
      </BrandIndex>
      <Index indexId="products">
        <Configure {...getProductsOptions(params)} />
        <IfHits condition={subBrandResults}>
          <SubBrandProducts slug={slug} searchState={productsSearchState} />
        </IfHits>
      </Index>
      <Index indexId="news">
        <Configure {...getNewsOptions(params)} />
        <IfHits condition={subBrandResults}>
          <SubBrandNews slug={slug} />
        </IfHits>
      </Index>
      <BrandIndex indexId="sub-brand">
        <SingleHit hitComponent={SubBrandFooter} hitProps={{ location }}
                   notFoundComponent={Fragment} />
      </BrandIndex>
      <BrandIndex indexId="subbrandlist">
        <Configure {...subBrandListingOptions(params)} />
        <IfHits condition={subBrandResults}>
          <SubBrandList  />
        </IfHits>
      </BrandIndex>
      <IfHits condition={noResults}>
        <NotFound />
      </IfHits>
    </InstantSearch>
  );
};

export default SubBrandOrProductView;
