import React from 'react';

import env from '@beam-australia/react-env';
import CustomTopSortBy from '../CustomTopSortBy';

const ALGOLIA_INDEX = env("ALGOLIA_INDEX");

const NoSorting = () => {
  const item = [
    {
      value: `${ALGOLIA_INDEX}_order_menu_order`,
      label: "What's hot"
    }
  ];
  return (
    <CustomTopSortBy
      items={item}
      hideFilters
    />
  );
};

export default NoSorting;
