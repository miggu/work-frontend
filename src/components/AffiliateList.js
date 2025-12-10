import React, { useContext, useState } from "react";
import moment from 'moment';
import DataContext from "../context/Data";
import Affiliate from './Affiliate';
import { translateSlug } from "../utils";

import env from "@beam-australia/react-env";

const reactAppScraperFields = env("SCRAPER_FIELDS");
const insertScraperAffiliates = env("SCRAPER_AFFILIATES");

const deepMerge = (a = {}, b = {}) => {
  const f = key =>
    key in a &&
    a[key] &&
    a[key].constructor === Object &&
    key in b &&
    b[key] &&
    b[key].constructor === Object;

  return Object.assign(
    {},
    a,
    b,
    ...Object.keys(b)
      .filter(f)
      .map(key => ({ [key]: deepMerge(a[key], b[key]) }))
  );
};

const filterObject = (object, filter) =>
  Object.assign(
    {},
    ...Object.keys(object)
      .filter(key => filter(key, object[key]))
      .map(key => ({ [key]: object[key] }))
  );

const affiliatePropsValid = ({
  id,
  url,
  price,
  discounted_price,
  currency,
  stock,
  normalized_sizes
}) =>
  (url === undefined || url.constructor === String) &&
  (price === undefined) === (currency === undefined) &&
  (price === undefined || price.constructor === Number) &&
  (discounted_price === undefined ? true : currency !== undefined) &&
  (discounted_price === undefined || discounted_price.constructor === Number) &&
  (currency === undefined ||
    (currency.constructor === String && currency.length === 3)) &&
  (stock === undefined || stock.constructor === Boolean) &&
  (normalized_sizes === undefined ||
    (normalized_sizes.constructor === Array &&
      (normalized_sizes.reduce((a, b) => a && b.constructor === Number, true) ||
        normalized_sizes.reduce(
          (a, b) => a && b.constructor === String,
          true
        ))));

const getStockLabel = stock => translateSlug(stock) || 'No Info';

const AffiliateList = ({
  affiliates: rawScraperAffiliates = [],
  defaultAffiliates = [],
  tracking_id,
  itemType,
  objectID
}) => {
  const { affiliates: allAffiliates = {} } = useContext(DataContext);
  const [
    affiliateCodeSentToClipBoard,
    setAffiliateCodeSentToClipBoard
  ] = useState();

  const [now] = useState(() => moment());

  const compareWhichHasMoreSizes = (
    { normalized_sizes: a = [] },
    { normalized_sizes: b = [] }
  ) => b.length - a.length;

  const scraperAffiliates = (
    rawScraperAffiliates
    .map(affiliate => filterObject(affiliate, (key, value) => value !== null))
    .map(({ retailer, discounted_price, release_timestamp,  ...rest }) => ({
        id: retailer,
        ...( discounted_price !== undefined ? { discount_code: { price: discounted_price } } : { } ),
        date: { released :release_timestamp},
        ...rest
      }))
      .sort(compareWhichHasMoreSizes));

  const defaultAffiliateIds = defaultAffiliates.map(({ id }) => id);

  const scraperAffiliateObject = Object.assign(
    {},
    ...scraperAffiliates.map(({ id, ...rest }) => ({ [id]: rest }))
  );

  const getStockByDate = (date = -1) => (
    date < 0 || now.diff(date * 1000) < 0 ? 'coming-soon' : 'in-stock');

  const getStock = ({
    stock, date: { released = -1 } = {}, normalized_sizes = [],
  }) => (
    stock === true || normalized_sizes.length > 0 ? 'in-stock' :
      stock === false ? 'sold-out' :
      stock === 'coming-soon' ? getStockByDate(released) :
      stock
  );

  const getCuratedPriority = ({ id }) =>
    id in allAffiliates && "config" in allAffiliates[id]
      ? allAffiliates[id].config.priority
      : 0;

  const getPriorityBySize = ({ normalized_sizes = [] }) => normalized_sizes.length;

  const getPriorityByAvailability = ({ stock }) => (
    stock === 'in-stock' ? 1 : stock === 'sold-out' ? -1 : 0);

  const getPriorityBySingleSupplier = ({ single_supplier }) =>
    single_supplier || 0;

  const sortByPriorityBySize = (a, b) =>
    getPriorityBySize(b) - getPriorityBySize(a);
  const sortByCuratedPriority = (a, b) =>
    getCuratedPriority(b) - getCuratedPriority(a);
  const sortByAvailablity = (a, b) => {
    return getPriorityByAvailability(b) - getPriorityByAvailability(a);
  };
  const sortBySingleSupplier = (a, b) => {
    return getPriorityBySingleSupplier(b) - getPriorityBySingleSupplier(a);
  };

  const getProductAvailability = stock => (
    stock === 'in-stock' ? 'available' :
      stock === 'sold-out' ? 'unavailable' : 'no-data');

  const getRaffleAvailability = (date = -1) => (
    date > 0 && now.diff(date * 1000) > 0 ? 'no-data' : 'available');

  const insertedAffiliates = insertScraperAffiliates
    ? scraperAffiliates
        .filter(({ id }) => !defaultAffiliateIds.includes(id))
        .filter(affiliatePropsValid)
    : [];

  const scraperFields = reactAppScraperFields
    ? reactAppScraperFields.split(",")
    : [];

  const getScraperProps = scraperAffiliate =>
    filterObject(scraperAffiliate, key => scraperFields.includes(key));

  const getAffiliateProps = affiliate => {
    const { id, close } = affiliate;

    const scraperProps = getScraperProps(
      id in scraperAffiliateObject ? scraperAffiliateObject[id] : {});

    const mergedAffiliate = deepMerge(affiliate, scraperProps)

    const discountCode = mergedAffiliate.discount_code;

    if (discountCode) {
      mergedAffiliate.discount_code.isOnGoingDiscount = true;

      if (discountCode.end) {
        const time = moment(discountCode.end * 1000);
        const timeDifference = time.diff(now);
        mergedAffiliate.discount_code.isOnGoingDiscount = timeDifference > 0;
      }
    }

    const stock = getStock(mergedAffiliate);

    const availability = itemType === 'raffle'
          ? getRaffleAvailability(close)
          : getProductAvailability(stock);

    return {
      ...mergedAffiliate, stock, stockLabel: getStockLabel(stock),
      availability,
    };
  };

  return [...defaultAffiliates, ...insertedAffiliates]
    .filter(({ id }) => id in allAffiliates)
    .map(getAffiliateProps)
    .sort(sortByPriorityBySize)
    .sort(sortByCuratedPriority)
    .sort(sortByAvailablity)
    .sort(sortBySingleSupplier)
    .map((props, i) => {
      const { id, url } = props;
      return (
        <Affiliate
          key={i}
          button_position={i}
          tracking_id={tracking_id}
          affiliate={allAffiliates[id]}
          product_url={url}
          wrapperClass="info-panel__card"
          size="small"
          itemType={itemType}
          objectID={objectID}
          setAffiliateCodeSentToClipBoard={setAffiliateCodeSentToClipBoard}
          affiliateCodeSentToClipBoard={affiliateCodeSentToClipBoard}
          showStockStatus
          {...props}
        />
      );
    });
};

export default AffiliateList;
