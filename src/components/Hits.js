import React, { Fragment } from 'react';
import {
  connectStats, connectHits, connectStateResults,
} from 'react-instantsearch-dom';

import { getInsightsFields } from '../utils/insights';

const CustomHits = connectStats(connectHits(connectStateResults(({
  searchResults,
  nbHits, hits, hitComponent: HitComponent, hitProps = {}, offset = 0,
  notFoundComponent: NotFoundComponent = Fragment,
  loadingComponent: LoadingComponent = Fragment,
  transform = hits => hits,
  ...props
}) => {
  return nbHits === undefined
    ? <LoadingComponent />
    : nbHits === 0
    ? <NotFoundComponent />
    : transform(hits)
    .slice(offset)
    .map(hit => (
      <HitComponent
        {...hit} hit={hit}
        key={hit.objectID}
        insightsFields={getInsightsFields(searchResults, hit)}
        {...hitProps}
        />
    ));
})));

export default CustomHits;
