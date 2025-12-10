import React, { Fragment } from 'react';
import ProductResult from './ProductResult';
import ArticleResult from './ArticleResult';
import RaffleResult from './RaffleResult';
import AdvertResult from './AdvertResult';

const Result = ({ type,  ...props }) =>
  type === "product" ? (
    <ProductResult {...props} />
  ) : type === "article" ? (
    <ArticleResult  {...props} />
  ) : type === "raffle" ? (
    <RaffleResult {...props} />
  ) : type === "advert" ? (
    <AdvertResult {...props} />
  ) : (
    <Fragment />
  );

export default Result;
