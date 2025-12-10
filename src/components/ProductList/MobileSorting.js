import React from 'react';

import env from '@beam-australia/react-env';
import CustomSortBy from '../CustomSortBy';

const ALGOLIA_INDEX = env("ALGOLIA_INDEX");

const items = [
  {
    value: `${ALGOLIA_INDEX}_order_release_date_asc`,
    label: "Upcoming releases"
  },
  {
    value: `${ALGOLIA_INDEX}_order_release_date_desc`,
    label: "Latest releases"
  }
];

const ProductListSorting = ({defaultExpandFilters = false, showBrands = false, showSubBrands = false}) => {
  return (
    <div>
      <CustomSortBy defaultRefinement={`${ALGOLIA_INDEX}_order_menu_order`} items={items} />
    </div>
  );
};

export default ProductListSorting;
