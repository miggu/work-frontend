import React from 'react';

import { connectStateResults } from "react-instantsearch-dom";

const StateResults = ({ searchResults }) => {
  const nbHits = searchResults && searchResults.nbHits;

  return (
   <>
      <div> ({nbHits})</div>
   </>
  );
};

const CustomStateResults = connectStateResults(StateResults);


export default CustomStateResults;