import React , { useMemo , useContext } from "react";

import {
  SearchBox,
  Configure,
  connectSearchBox,
} from "react-instantsearch-dom";
import InstantSearch from "../components/InstantSearch";
import Advert from "../components/Advert";
import Breadcrumb from "../components/Breadcrumb";
import Meta from "../components/Meta";
import Icon from "../components/Icon";
import env from "@beam-australia/react-env";

import ProductList from '../components/ProductList';
import useLocationState from '../hooks/useLocationState';
import useClevertapEvent from '../hooks/useClevertapEvent';

import TrackingContext from "../context/Tracking";

import { getUrl } from '../utils';
import qs from "qs";


const ALGOLIA_INDEX = env("ALGOLIA_INDEX");

const getMetaData = path => ({
  title: "Sneaker Release Dates | The Sole Supplier",
  description: (
    "The Sole Supplier finds the best new and upcoming sneaker releases online "
      + "and shows you where to buy them at the best possible prices."),
  url: getUrl(path),
});


const stripPrefix = prefix => value => value.startsWith(prefix)
      ? value.replace(prefix, '') : value;

const getIndexSuffix = index => {
  const getSuffix = stripPrefix(`${ALGOLIA_INDEX}_order_`);
  const suffix = getSuffix(index);
  return suffix === 'menu_order' ? undefined : suffix;
};

const getIndex = suffix => suffix
  ? `${ALGOLIA_INDEX}_order_${suffix}` : `${ALGOLIA_INDEX}_order_menu_order`;

const serialiseList = (name, prefix, list = []) => (
  list.length > 0 ? { [name]: list.map(stripPrefix(prefix)) } : {});

const deserialiseList = (name, prefix, list = []) => (
  list.length > 0 ? { [name]: list.map(value => `${prefix}${value}`) } : {});

const toLocation = ({
  refinementList: {
    "taxonomy.brand": brands,
    "taxonomy.sub_brand": sub_brands,
    "taxonomy.sales_events": sales_events,
    "taxonomy.gender": genders,
    "taxonomy.colour.primary": colours
  } = {},
  query,
  configure : { numericFilters =  {} } = {},
  page,
  sortBy
}) => ({
  search: {
    ...serialiseList("brands", "brand:", brands),
    ...serialiseList("sub_brands", "sub-brand:", sub_brands),
    ...serialiseList("sales_events", "sales-event:", sales_events),
    ...serialiseList("genders", "gender:", genders),
    ...serialiseList("colours", "colour:", colours),
    ...(query ? { q: query } : {}),
    ...(numericFilters ? { sale: numericFilters } : {} ),
    ...(page && page > 1 ? { page } : {}),
    ...(sortBy && sortBy !== `${ALGOLIA_INDEX}_order_menu_order`
      ? { sort: getIndexSuffix(sortBy) }
      : {})
  }
});

const fromLocation = ({ search: {
  brands, sub_brands, sales_event, genders, colours,
  q: query, page = 1, sort
} = {} }) =>  ({
  refinementList: {
    ...deserialiseList('taxonomy.brand', 'brand:', brands),
    ...deserialiseList('taxonomy.sub_brand', 'sub-brand:', sub_brands),
    ...deserialiseList('taxonomy.sales_event', 'sales-event:', sales_event),
    ...deserialiseList('taxonomy.gender', 'gender:', genders),
    ...deserialiseList('taxonomy.colour.primary', 'colour:', colours),
  },
  query, page,
  sortBy: getIndex(sort),
});


const NoShowCustomSearchBox = () => <></>; 

const CustomSearchBox = connectSearchBox(NoShowCustomSearchBox);

const ProductFeed = ({ location: { search: querystring } }) => {

const { sale } = useMemo(() => qs.parse(querystring.slice(1)), [querystring]);

  const { userToken } = useContext(TrackingContext);

  const productOptions = userToken =>  ({
    filters: "type:product",
    hitsPerPage: 36,
    userToken,
    clickAnalytics: true,
    ...(sale ? { numericFilters: "price.sale > 0" } : {})
  })


  const [
    searchState, setSearchState, createURL,
  ] = useLocationState(toLocation, fromLocation);


  const page_data = {
    "Page": "Products Feed",
    "Slug": "/release-dates/"
  }
  useClevertapEvent( 'Release Date View', page_data );

  const breadcrumbItems = [
    { pathname: '/release-dates/', name: 'Shop Footwear' },
  ];


  return (
    <InstantSearch
      searchState={searchState}
      onSearchStateChange={setSearchState}
      createURL={createURL}
    >
      <Configure {...productOptions(userToken)} />
      <Meta {...getMetaData(createURL(searchState))} />
      <article className="site-article">
        <section className="site-container less-padding-top no-padding-bottom">
          <Advert placement="release-dates" imageType="release_dates" />
          <Breadcrumb items={breadcrumbItems} />

          {searchState.query ? (
            <div className="page-with-search-result">
              <div className="page-title hc-tac">
                <h1>Your search results</h1>
              </div>
              <SearchBox
                autoFocus={false}
                translations={{ placeholder: "Search" }}
                searchAsYouType={false}
                reset=""
                submit={
                  <Icon
                    name="search"
                    width={15}
                    height={15}
                    viewBox="0 0 1792 1792"
                    fill="#B7B7B8"
                  />
                } 
              />
            </div>
          ) : (
            <div className="page-title hc-tac">
              <h1>
                {sale === "on" ? "The Sole Supplier SALE" : "Shop Footwear"}
              </h1>
              <p className="page-description">
                The Sole Supplier finds the best new and upcoming sneaker
                releases online and shows you where to buy them at the best
                possible prices.
              </p>
            </div>
          )}
          <CustomSearchBox />
        </section>
        <section className="site-container less-padding-top-mobile">
          <ProductList
            defaultExpandDesktopFilters={true}
            searchState={searchState}
            showBrands={true}
            showSubBrands={true}
            showSalesEvents={true}
            showSorting={true}
            showFilters={sale !== "on"}
          />
        </section>
      </article>
    </InstantSearch>
  );
};

export default ProductFeed;
