import React, { useState, useContext } from 'react';
import { connectRefinementList } from "react-instantsearch-dom";
import DataContext from '../context/Data';

// We will want to move this somewhere shared I reckon.
const taxonomyDictionary = {
  brand : 'Brands',
  sub_brand: 'Sub-brand',
  sales_event : 'Sales Event',
  colour: 'Colour',
  type: 'Type',
  gender: 'Gender',
  fastening: 'Fastening',
  collections: 'Sub-brand',
  style: 'Style',
  material: 'Material',
  use: 'Use',
  season: 'Season',
  occasion: 'Occasion',
  stock_status: 'Status'
}

const RefinementList = ({
  invisible = false, 
  items,
  refine,
  taxonomy,
  defaultExpandFilters = true
}) => {
  const [dropDownOpen, setDropDownOpen] = useState(defaultExpandFilters)

  const { brands = {} } = useContext(DataContext);

  const renderItem = ({ label, value, isRefined }) => (
    <li key={value} className={`filter-label-${label}`}>
      <span 
         className={ isRefined ? 'selected' : '' }
         onClick={event => {
           event.preventDefault();
           refine(value);
        }}>
        { label in brands ? brands[label].name : label }
      </span>
    </li>
  );

  const getTaxNiceName = taxonomy => taxonomyDictionary[taxonomy];

  return invisible ? <></> : (
    <div className={`filter filter__${taxonomy} ${dropDownOpen && 'open'}`} >
      <h3 className="h4" onClick={() => { setDropDownOpen(currentDropDown => !currentDropDown) }}>
        {getTaxNiceName(taxonomy)}
      </h3>
      <ul>{items.map(renderItem)}</ul>
    </div>
  );
};

const CustomRefinementList = connectRefinementList(RefinementList);

export default CustomRefinementList;
