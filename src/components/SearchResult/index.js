import React, { Fragment } from 'react';
import ProductSearchResult from './ProductSearchResult';
import ArticleSearchResult from './ArticleSearchResult';

const SearchResult = ({ hit, hit: { type }, ...props }) =>
  type === "product" ? (
    <ProductSearchResult hit={hit} {...props} />
  ) : type === "article" ? (
    <ArticleSearchResult hit={hit} {...props} />
  ) : (
    <Fragment />
  );

export default SearchResult;
