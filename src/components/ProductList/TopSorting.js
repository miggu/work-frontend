import React from 'react';

import env from '@beam-australia/react-env';
import CustomTopSortBy from '../CustomTopSortBy';

const ALGOLIA_INDEX = env("ALGOLIA_INDEX");

const items = [
  {
    value: `${ALGOLIA_INDEX}_order_menu_order`,
    label: "What's hot"
  },
  {
    value: `${ALGOLIA_INDEX}_order_release_date_asc`,
    label: "Upcoming releases"
  },
  {
    value: `${ALGOLIA_INDEX}_order_release_date_desc`,
    label: "Latest releases"
  },
  {
    value: `${ALGOLIA_INDEX}_order_price_desc`,
    label: "Price (high to low)"
  },
  {
    value: `${ALGOLIA_INDEX}_order_price_asc`,
    label: "Price (low to high)"
  }
];

const ProductListSorting = () => {
  return (
    <CustomTopSortBy
      defaultRefinement={`${ALGOLIA_INDEX}_order_menu_order`}
      items={items}
    />

  );
};

export default ProductListSorting;
