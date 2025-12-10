import React, { Fragment } from 'react';
import { connectStateResults } from 'react-instantsearch-dom';

const IfHits = connectStateResults(({
  children,
  notFoundComponent: NotFoundComponent = Fragment,
  condition = ({ searchResults }) => searchResults && searchResults.nbHits > 0,
  ...props
}) => condition(props) ? children : <NotFoundComponent />);

export default IfHits;
