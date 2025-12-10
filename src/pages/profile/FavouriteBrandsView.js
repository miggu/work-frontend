import React from "react";

import InstantSearch, { BrandIndex } from "../../components/InstantSearch";

import Hits from "../../components/Hits";
import { SearchBox, Configure } from "react-instantsearch-dom";
import BrandCard from "../../components/BrandCard";
// import ProfileContext from "../../context/ProfileContext";

//import DataContext from "../../context/Data";

import Icon from "../../components/Icon"



const brandsAndSubBrandsOptions = {
  filters: "type:brand OR type:sub-brand",
  hitsPerPage: 500
};


const FavouriteBrandsView = () => {



 // const { brands = {} } = useContext(DataContext);



  //const [selectedBrand, setselectedBrand] = useState("")




  return (
    <div className="favourite-brands">
      <InstantSearch>
        <Configure {...brandsAndSubBrandsOptions} />
        <SearchBox
          className={`favourite-brands__searchbox`}
          translations={{
            placeholder: "Search"
          }}
          reset={
            <Icon
              name="times-circle"
              width={15}
              height={15}
              viewBox="0 0 1792 1792"
              fill="#949495"
            />
          }
          submit={
            <Icon
              name="search"
              width={15}
              height={15}
              viewBox="0 0 1792 1792"
              fill="#B7B7B8"
            />
          }
          onSubmit={event => {
            event.preventDefault();
          }}
        />

        <BrandIndex>
          <Hits hitComponent={BrandCard} />
        </BrandIndex>
      </InstantSearch>
    </div>
  );


}

export default FavouriteBrandsView;
