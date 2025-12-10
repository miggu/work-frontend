import React, { Fragment, useContext, useState } from 'react';
import { Configure } from 'react-instantsearch-dom';

import { Link, Redirect } from "react-router-dom";
import InstantSearch, { Index, BrandIndex } from '../components/InstantSearch';
import SingleHit from "../components/SingleHit";
import Breadcrumb from "../components/Breadcrumb";
import IfHits from '../components/IfHits';
import Hits from "../components/Hits";
import Result from "../components/Result";
import NotFound from '../components/NotFound';

import DataContext from '../context/Data';

import Image from '../components/Image';
import Meta from "../components/Meta";

import Paragraphs from "../components/PageBuilder/Paragraphs";

import useClevertapEvent from '../hooks/useClevertapEvent';
import useNonCanonical from '../hooks/useNonCanonical';

import {
  reduceTextByNumOfChars,
  getUrl,
} from '../utils/index';

import UserInteraction from '../components/UserInteraction';
import ProductList from '../components/ProductList';
import SubBrandList from "../components/SubBrandList";

const getProductsOptions = ({ slug }) => ({
  filters: `type:product AND (taxonomy.sub_brand:"sub-brand:${slug}" OR `
    + `taxonomy.collection:"collection:${slug}")`,
  hitsPerPage: 24,
  clickAnalytics: true
});

const getNewsOptions = ({ slug }) => ({
  filters: `type:article AND (taxonomy.sub_brand:"sub-brand:${slug}" OR `
    + `taxonomy.collection:"collection:${slug}")`,
  hitsPerPage: 3,
  clickAnalytics: true
});

const getSubBrandOptions = ({ slug }) => ({
  filters: `(type:"sub-brand" OR type:collection) AND slug:${slug}`,
  hitsPerPage: 1
});

const subBrandListingOptions = ({ brand }) => ({
  filters: `parent:"brand:${brand}"`,
  hitsPerPage: 80
});

const ViewMoreProducts = ({ slug }) => (
  <IfHits>
    <div className="action-box">
      <Link to={`/release-dates/?sub_brands[]=${slug}`}
            className="btn btn--outlined">
        {"View more products"}
      </Link>
    </div>
  </IfHits>
);

const SubBrandView = ({
  match: { params, params: { name, slug } },
  location,
}) => {
  const [searchState, setSearchState] = useState({});
  const { indices: {
    products: productsSearchState = {},
  } = {} } = searchState;

  return (
    <>
      <InstantSearch indexName="sub-brand" searchState={searchState} onSearchStateChange={setSearchState}>
        <BrandIndex indexId="sub-brand">
          <Configure {...getSubBrandOptions(params)} />
          <SingleHit hitComponent={SubBrandHeader}
                     hitProps={{ location, params }} />
        </BrandIndex>

        <Index indexId="products">
          <Configure {...getProductsOptions(params)} />
          <IfHits>
            <SubBrandProducts slug={slug} searchState={productsSearchState} />
          </IfHits>
        </Index>

        <Index indexId="news">
          <Configure {...getNewsOptions(params)} />
          <IfHits>
            <SubBrandNews slug={slug} />
          </IfHits>
        </Index>

        <BrandIndex indexId="sub-brand">
          <SingleHit hitComponent={SubBrandFooter} hitProps={{ location }}
                     notFoundComponent={Fragment} />
        </BrandIndex>

        <BrandIndex indexId="subbrandlist">
          <Configure {...subBrandListingOptions(params)} />
          <IfHits>
            <SubBrandList  />
          </IfHits>
        </BrandIndex>

      </InstantSearch>
    </>
  );
};

const getExcerpt = ([paragraph = []], ...rest) => reduceTextByNumOfChars(
  paragraph
    .map(particle => (typeof particle === 'object' ? particle.text : particle))
    .join(''),
  ...rest);

const stripPrefix = (prefix = '', value = '') => value.startsWith(prefix)
      ? value.replace(prefix, '') : undefined;

const SubBrandHeader = ({
  objectID,
  slug,
  name,
  parent,
  description = [],
  images: {
    logo: { alt: logoAlt, url: logoUrl } = {},
    featured: { url: thumbnail } = {}
  } = {},
  seo = {},
  location = {}, location: { pathname } = {},
  params: { brand: pathnameBrand } = {},
}) => {

  const sub_brand_data = {
    "Sub-Brand Name": name,
    "Sub-Brand Id": objectID,
    "Sub-Brand Slug": slug,
    "Sub-Brand Parent": parent
  }

  useClevertapEvent( 'Brand Viewed', sub_brand_data );

  const brandSlug = stripPrefix('brand:', parent);
  const canonicalPath = brandSlug ? `/release-dates/${brandSlug}/${slug}/` : undefined;

  const brandId = parent ? parent : pathnameBrand ? `brand:${pathnameBrand}` : '';
  const { brands: allBrands = {}, brands: {
    [brandId]: { name: brandName } = {},
  } = {} } = useContext(DataContext);

  const brandPath = brandSlug || pathnameBrand
        ? `/release-dates/${brandSlug || pathnameBrand}/` : undefined;

  const nonCanonical = useNonCanonical(pathname, canonicalPath);

  const metaData = {
    title: `Latest ${name} Trainer Releases & Next Drops | The Sole Supplier`,
    description: getExcerpt(description, 160),
    thumbnail,
    url: getUrl(pathname),
    ...seo,
  };

  const breadcrumbItems = [
    { pathname: '/brands/', name: 'Brands' },
    ...(brandPath && brandName ? [{ pathname: brandPath, name: brandName }] : []),
    { pathname, name },
  ];

  const FeaturedImage = () => (
    <Image src={thumbnail} alt={name}
           className="post__thumb-container hc-rwd-img"
           ampProps={{ width: 1600, height: 900, layout: 'responsive' }} />
  );

  if (Object.keys(allBrands).length > 0 && !brandName) return (<NotFound />);

  return nonCanonical ? (
    <Redirect to={{ ...location, pathname: canonicalPath }} />
  ) : (
    <>
      <article className="site-article">
        <section className="site-container less-padding-top less-padding-bottom">
          <Meta {...metaData} />
          <Breadcrumb items={breadcrumbItems} />
        </section>
      </article>

      <article className="site-article full-bleed-header">
        <section className="site-container full-bleed-image no-padding">
          <figure className="post__media">
          <FeaturedImage />
          </figure>
        </section>
        <section className="site-container no-padding">
          <div className="sub-brand-page-title flex--align-middle sm-12 lg-8">
            <h1 className="post__title h1">{`${brandName} ${name}`}</h1>
            <UserInteraction />
          </div>
        </section>
      </article>
    </>
  );
};

const SubBrandProducts = ({ slug, searchState }) => {
  return (
    <article className="site-article to-products">
      <section className="site-container">
        <ProductList
          searchState={searchState} showSorting={false}
          paginationComponent={() => <ViewMoreProducts slug={slug} />} />
      </section>
    </article>
  );
};

const SubBrandNews = ({ slug }) => {
  return (
    <article className="site-article hc-gray-bg to-news">
      <section className="site-container three-items">
        <div className ="flex flex__columns flex--center">
          <div className="sm-12 lg-8">
            <h2 className="alt-type">Latest news</h2>
            <div className="three-item-holder">
              <Hits hitComponent={Result} />
            </div>
            <div className="action-box">
              <Link to={`/news/?q=${slug}`} className="btn btn--outlined">
                {"View more news"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};

const SubBrandFooter = ({ description }) => {
  return (
    <article className="site-article hc-gray-bg">
      <section className="site-container site-container--brand no-padding-top">

        <div className ="flex flex__columns flex--center">
          <div className="sm-12 lg-8">
            <Paragraphs paragraphs={description} drop_cap={true} />
          </div>
        </div>

      </section >
    </article>
  );
};

export {
  getProductsOptions, getNewsOptions, getSubBrandOptions, subBrandListingOptions,
  SubBrandHeader, SubBrandProducts, SubBrandNews, SubBrandFooter,
};

export default SubBrandView;
