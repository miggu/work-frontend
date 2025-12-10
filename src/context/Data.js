import React, { useState, useContext, useEffect } from "react";
import { createContext } from "react";
import AlgoliaContext from "./Algolia";
import algoliasearch from "algoliasearch/lite";
import Promise from "bluebird";



const DataContext = createContext({});

export default DataContext;

const toDictionary = list =>
  Object.assign({}, ...list.map(item => ({ [item.objectID]: item })));

export const getData = ({
  appId,
  apiKey,
  indexes: { main: indexName, brands: brandsIndexName } = {}
}) => {
  const client = algoliasearch(appId, apiKey);

  return (
    Promise.resolve(
      client.search([
        {
          indexName: brandsIndexName,
          params: {
            hitsPerPage: 1000,
            attributesToRetrieve: [ "slug","name","type","parent","images.logo.url","images.colourways.url", "images.colourways.alt","popular_order"]
          }
        },
        {
          indexName,
          params: {
            facetFilters: ["type:affiliate"],
            hitsPerPage: 1000
          }
        }
      ])
    )
      .then(({ results }) => results)
      .map(({ hits }) => toDictionary(hits))
      .then(
        ([
          brands,
          affiliates
        ]) => ({
          brands,
          affiliates,
        })
      )
  );
};

export const DataProvider = ({ children }) => {
  const [data, setData] = useState({});

  const algoliaContext = useContext(AlgoliaContext);

  useEffect(() => {
    getData(algoliaContext).then(setData);
  }, [algoliaContext]);

  return <DataContext.Provider value={data}>{children}</DataContext.Provider>;
};
