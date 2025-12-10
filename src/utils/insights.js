
const getInsightsFields = (searchResults = {}, hit = {}) => {
  const { index, queryID } = searchResults;
  const { __position: position, objectID } = hit;
  return {
    index, queryID,
    ...(objectID ? { objectIDs: [objectID] } : {}),
    ...(position ? { positions: [position] } : {}),
  };
};

export { getInsightsFields };
