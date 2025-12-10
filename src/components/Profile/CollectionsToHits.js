import React, { Fragment } from 'react';
import { Configure } from "react-instantsearch-dom";
import InstantSearch from '../InstantSearch';
import Hits from '../Hits';
import Result from '../Result';

const transform = collection => hits => {
  const hitsObject = Object.assign(
    {}, ...hits.map(hit => ({ [hit.objectID]: hit })));
  return collection.filter(item => item in hitsObject)
    .map(item => hitsObject[item]);
};

const CollectionsToHits = ({
  collection = [],
  hitComponent = Result,
  notFoundComponent: NotFoundComponent = Fragment,
}) => {
  if (collection.length === 0) return (
    <NotFoundComponent />
  );

  const options = {
    filters: collection.map(item => `objectID:'${item}'`).join(' OR '),
    hitsPerPage: 100,
    clickAnalytics: true
  };

  return (
    <InstantSearch>
      <Configure {...options} />
      <div className="flex flex--grid">
        <Hits hitComponent={Result} transform={transform(collection)} />
      </div>
    </InstantSearch>
  );
};

export default CollectionsToHits;
