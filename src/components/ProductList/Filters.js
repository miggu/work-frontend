import React, { useContext } from 'react';
import DataContext from '../../context/Data';

import CustomRefinementList from '../CustomRefinementList';

const transform = (data = {}, field = 'name') => items => items.map(
  ({ label, ...item }) => ({
    label: label in data ? data[label][field] : label, ...item,
  }));

const ProductListFilters = ({defaultExpandFilters = false, showBrands = false, showSubBrands = false, showSalesEvents = false }) => {

  const { brands } = useContext(DataContext);

  return (
    <div className="filters">
      {showBrands ? (
        <CustomRefinementList
          attribute="taxonomy.brand"
          taxonomy="brand"
          limit={9999}
          transformItems={transform(brands)}
          defaultExpandFilters={defaultExpandFilters}
        />
      ) : null}

      {showSubBrands ? (
        <CustomRefinementList
          attribute="taxonomy.sub_brand"
          taxonomy="sub_brand"
          limit={9999}
          transformItems={transform(brands)}
          defaultExpandFilters={defaultExpandFilters}
        />
      ) : null}

  
    </div>
  );
};

export default ProductListFilters;
