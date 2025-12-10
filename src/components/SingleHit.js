import React, { Fragment } from 'react';

import { connectStats, connectHits } from 'react-instantsearch-dom';
import NotFound from './NotFound';

const SingleHit =  connectStats(connectHits(({
  nbHits, hits: [hit], hitComponent: HitComponent, hitProps = {},
  notFoundComponent: NotFoundComponent = NotFound,
  loadingComponent: LoadingComponent = Fragment,
}) => (
  hit
    ? <HitComponent {...hit} hit={hit} {...hitProps} />
    : nbHits === 0
    ? <NotFoundComponent />
    : <LoadingComponent />)));

export default SingleHit;
