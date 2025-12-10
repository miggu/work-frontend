import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import DataContext from '../context/Data';

import Hits from "../components/Hits";
import { Configure } from "react-instantsearch-dom";
import InstantSearch, { BrandIndex } from "../components/InstantSearch";

import Breadcrumb from "../components/Breadcrumb";
import Meta from "../components/Meta";

import useClevertapEvent from '../hooks/useClevertapEvent';
import TrackingContext from '../context/Tracking';

const brandsOptions = {
  filters: 'type:brand',
  hitsPerPage: 220,
  numericFilters: [
    'priority:999999 to 0'
  ]
};

const BrandFeedView = () => {

  const page_data = {
    "Page": "Brand Feed"
  }
  useClevertapEvent( 'Brand Feed View', page_data );

  const metaData = {
    title: `Latest Trainer Releases & Next Drops | The Sole Supplier`,
  };

  const breadcrumbItems = [
    { pathname: '/brands/', name: 'Brands' },
  ];

  return (
    <>

      <article className="site-article">
        <section className="site-container less-padding-top">
          <Meta {...metaData} />
          <Breadcrumb items={breadcrumbItems} />

          <div className="page-title hc-tac flex--align-middle">
            <h1>Brands</h1>
          </div>
        </section>
      </article>

      <article className="site-article">
        <section className="site-container all-brands-grid full-bleed-mobile padding-top">
          <InstantSearch>
            <BrandIndex>
              <Configure {...brandsOptions} />
              <div className="flex">
                <Hits hitComponent={SingleBrandLogo} />
              </div>
            </BrandIndex>
          </InstantSearch>
        </section>
      </article>
    </>
  );
};



const SingleBrandLogo = ({
  hit: {
    name,
    slug,
    type,
    images: {
      logo: { alt: logoAlt, url: logoUrl, url_small: logoUrlSmall } = {}
    } = {},
   }
}) => {

  const { brands = {} } = useContext(DataContext);

  const subbrands = Object.values(brands)
        .filter(({ parent, type }) =>
                parent === `brand:${slug}` && type === `sub-brand` )
        .sort(({ name: a }, { name: b }) => a < b ? -1 : 1);

  const [dropDownOpen, setDropDownOpen] = useState(false);

  const { clevertap } = useContext(TrackingContext);
  const ctBrandClickTrack = (type,name) => {
    const brand_click_data = {
      "Type": type,
      "Name": name
    }
    clevertap.event.push( 'Brand Clicked', brand_click_data );
  }

  return (

    <div className={`brand__item sm-6 md-4 cols-5 ${dropDownOpen && 'open'}  ${ subbrands.length !== 0 ? ( 'has-subbrand' ) : ( '' )}`}>

      <Link className="brand__link" to={{ pathname: `/release-dates/${slug}/` }}>
        <div className="brand__link-inner" onClick={() => ctBrandClickTrack("Brand",name)}>
          <div className="brand__logo">
            <img src={logoUrlSmall || logoUrl} alt={logoAlt} />
          </div>
          <h2><span>{name}</span></h2>
        </div>
      </Link>

      { subbrands.length !== 0 ? (
        <>
        <span onClick={() => { dropDownOpen ? setDropDownOpen(false) : setDropDownOpen(true) }}></span>
        <div className="subbrand__list">
          <ul>
            <SingleSubBrandLogo brand={slug} subbrands={subbrands} />
          </ul>
        </div>
        </>
      ) : ( '' )}

    </div>

  );
};



const SingleSubBrandLogo = ({
 brand, subbrands
}) => {



  const { clevertap } = useContext(TrackingContext);

  const ctBrandClickTrack = (type,name) => {
    const brand_click_data = {
      "Type": type,
      "Name": name
    }
    clevertap.event.push( 'Brand Clicked', brand_click_data );
  }

  return (

    <>

    {subbrands.map(({ name, slug}, i) => (

      <li key={i}>
        <Link className="subbrand__link" to={{ pathname: `/release-dates/${brand}/${slug}/` }}>
          <h3 onClick={() => ctBrandClickTrack("Sub Brand",name)}>{name}</h3>
        </Link>
      </li>

    ))}
    </>

  );
};

export default BrandFeedView;
