import React from 'react';
import { StaticRouter } from 'react-router-dom';
import { renderToString } from 'react-dom/server';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Base64 } from 'js-base64';

import Promise from 'bluebird';
import path from 'path';
import { readFileSync } from 'fs';
import moment from 'moment';
import * as Sentry from '@sentry/node';

import App from '../src/App';
import { findResultsState } from '../src/components/InstantSearch';
import ErrorBoundary from '../src/components/ErrorBoundary';
import InternalError from '../src/components/InternalError';
import ResponseContext from '../src/context/Response';
import AlgoliaContext, { defaultAlgoliaContext } from '../src/context/Algolia';
import DataContext, { getData } from '../src/context/Data';
import { logError } from '../src/utils/sentry-server';

const nonAmpFilePath = path.resolve(__dirname, '..', 'build', 'index.html');
const nonAmpHtmlData = readFileSync(nonAmpFilePath, 'utf8');

const ampFilePath = path.resolve(__dirname, '..', 'build', 'index-amp.html');
const ampHtmlData = readFileSync(ampFilePath, 'utf8');

const {
  DATA_CACHE_EXPIRY: dataCacheExpiry = '3600',
  SERVER_SENTRY_DSN: sentryDsn,
  SERVER_ALGOLIA_SEARCH_API_KEY: algoliaApiKey,
  REACT_APP_RELEASE: release,
} = process.env;

if (sentryDsn) Sentry.init({ dsn: sentryDsn, release });
const errorHandler = sentryDsn ? logError :
      (error, req) => console.error(error);

const getAlgoliaContext = (resultsState = undefined) => ({
  resultsState, ...defaultAlgoliaContext,
  ...(algoliaApiKey ? { apiKey: algoliaApiKey } : {}),
});

const cache = (app, expirySeconds, f) => {
  const {
    lastUpdate = moment(0), data: value,
  } = app.locals;

  const now = moment();
  return now.diff(lastUpdate) < expirySeconds * 1000 ?
    Promise.resolve(value) : f().tap(value => {
      app.locals.data = value;
      app.locals.lastUpdate = now;
    })
};

const cacheData = app => cache(
  app, Number(dataCacheExpiry), () => getData(getAlgoliaContext()));

export default (req, res, next) => Promise.try(async () => {
  const routerContext = {};
  const helmetContext = {};

  const htmlData = /\/amp\/?$/.test(req.url) ? ampHtmlData : nonAmpHtmlData;

  let status = 200;
  const setStatus = value => { status = value; };

  const data = await cacheData(req.app);

  const StaticApp = ({ url = req.url, resultsState, ...props }) => (
    <ErrorBoundary>
      <StaticRouter context={routerContext} location={url}>
        <HelmetProvider context={helmetContext}>
          <DataContext.Provider value={data}>
            <AlgoliaContext.Provider value={getAlgoliaContext(resultsState)}>
              <App {...props} />
            </AlgoliaContext.Provider>
          </DataContext.Provider>
        </HelmetProvider>
      </StaticRouter>
    </ErrorBoundary>
  );

  const renderApp = resultsState => renderToString(
    <ResponseContext.Provider value={{ setStatus }}>
      <StaticApp resultsState={resultsState} />
    </ResponseContext.Provider>
  );

  const renderError = () => renderToString(
    <ResponseContext.Provider value={{ setStatus }}>
      <InternalError />
    </ResponseContext.Provider>
  );

  const { error, appAsString, resultsState = null } = await Promise
        .try(() => findResultsState(StaticApp).then(resultsState => ({
          appAsString: renderApp(resultsState), resultsState,
        })))
        .catch(error => ({ error, appAsString: renderError() }));

  if (error) errorHandler(error, req);

  if ('url' in routerContext) {
    res.redirect(301, routerContext.url);
  }
  else {
    const { helmet } = helmetContext;
    const headTags = renderToString(
      <>
        {helmet.title.toComponent()}
        {helmet.meta.toComponent()}
        {helmet.link.toComponent()}
        {helmet.script.toComponent()}
      </>
    );

    res.status(status).send(
      htmlData
        .replace(
          '<div id="root"></div>',
          helmet.noscript.toString() +
            `<div id="root">${appAsString}</div>`
        )
        .replace(`</head>`, `${headTags}</head>`)
    );
  }
}).catch(next);
