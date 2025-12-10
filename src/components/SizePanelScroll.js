import React, { useContext } from "react";
import AlgoliaContext from "../context/Algolia";

import SingleHit from "./SingleHit";

import InstantSearch, {
  ScraperIndex as Index,
  ScraperConfigure as Configure
} from "../components/InstantSearchScraper";

import AffiliateList from "./AffiliateList";
import { processStyleCode } from "../utils";

const SizePanelScroll = ({
  affiliates = [],
  affiliate_feed = true,
  type: itemType,
  style_code,
  tracking_id,
  stock_status,
  product_name,
  sub_brand,
  brand,
  price,
  product_id,
  objectID,
  ...props
}) => {
  const algoliaContext = useContext(AlgoliaContext);

  const getIndexName = indexKey => {
    const {
      indexes: { [indexKey]: indexName }
    } = algoliaContext;
    return indexName;
  };

  const productOptions = {
    filters: `objectID:${processStyleCode(style_code)}`,
    hitsPerPage: 1
  };

  const DefaultAffiliates = props => (
    <AffiliateList
      {...props}
      sub_brand={sub_brand}
      brand={brand}
      product_id={product_id}
      product_name={product_name}
      itemType={itemType}
      defaultAffiliates={affiliates}
      tracking_id={tracking_id}
      objectID={objectID}
    />
  );

  const enableLiveData = affiliate_feed && getIndexName('scraper') &&
        style_code && itemType === 'product' &&
        stock_status !== 'tbc' && style_code !== 'TBC';

  const hitProps = { defaultAffiliates: affiliates, tracking_id, itemType, objectID };

  return enableLiveData ? (
    <div className="info-panel__scroll">
      <div className="info-panel__affiliates-list">
        <InstantSearch>
          <Index>
            <Configure {...productOptions} />
            <SingleHit
              hitComponent={AffiliateList}
              hitProps={hitProps}
              notFoundComponent={DefaultAffiliates}
              />
          </Index>
        </InstantSearch>
      </div>
    </div>
  ) : (
    <div className="info-panel__scroll">
      <div className="info-panel__affiliates-list">
        <DefaultAffiliates />
      </div>
    </div>
  );
};

export default SizePanelScroll;
