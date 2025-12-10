//  ________         ____     __      ____               ___
// /_  __/ /  ___   / __/__  / /__   / __/_ _____  ___  / (_)__ ____
//  / / / _ \/ -_) _\ \/ _ \/ / -_) _\ \/ // / _ \/ _ \/ / / -_) __/
// /_/ /_//_/\__/ /___/\___/_/\__/ /___/\_,_/ .__/ .__/_/_/\__/_/
//                                        /_/  /_/
// v 2.0

import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import TagManager from 'react-gtm-module';
import * as Sentry from '@sentry/browser';
import env from '@beam-australia/react-env';
import { CookiesProvider } from "react-cookie";
import { Base64 } from 'js-base64';

import App from './App';
import * as serviceWorker from './serviceWorker';
import ProfileProvider from "./context/ProfileProvider";
import { TrackingProvider } from './context/Tracking';
import AlgoliaContext, { defaultAlgoliaContext } from './context/Algolia';
import { DataProvider } from './context/Data';
import ErrorBoundary from './components/ErrorBoundary';
import { logError } from './utils/sentry-client';
import loadPolyfill from './utils/polyfill';

loadPolyfill();

const gtmId = env('GTM');
if (gtmId) TagManager.initialize({ gtmId, preview: env('GTM_PREVIEW'), auth: env('GTM_AUTH') });

const clevertapId = env('CLEVERTAP_ACCOUNT_ID');

const enableAlgoliaAnalytics = env('ENABLE_ALGOLIA_ANALYTICS');
const algoliaAnalyticsCookieDuration = env('ALGOLIA_ANALYTICS_COOKIE_DURATION');
const algoliaAnalytics = {
  appId: env('ALGOLIA_APP_ID'),
  apiKey: env('ALGOLIA_SEARCH_API_KEY'),
  cookieDuration: algoliaAnalyticsCookieDuration
    ? Number(algoliaAnalyticsCookieDuration) : undefined,
  ...(enableAlgoliaAnalytics ? {} : { userHasOptedOut: true }),
};

const sentryDsn = env('SENTRY_DSN');
const { REACT_APP_RELEASE: release } = process.env; // Set at build time
if (sentryDsn) Sentry.init({ dsn: sentryDsn, release });
const errorHandler = sentryDsn ? logError : undefined;

const root = document.getElementById('root');
const state = root.getAttribute('data-state');
const resultsState = state ? JSON.parse(Base64.decode(state)) : undefined;

const app = (
  <ErrorBoundary errorHandler={errorHandler}>
    <Router>
      <HelmetProvider>
        <DataProvider>

          <ProfileProvider>

            <TrackingProvider clevertapId={clevertapId} algolia={algoliaAnalytics}>

              <CookiesProvider>
                <AlgoliaContext.Provider
                  value={{ resultsState, ...defaultAlgoliaContext }}>
                  <App />
                </AlgoliaContext.Provider>
              </CookiesProvider>

            </TrackingProvider>

          </ProfileProvider>

        </DataProvider>
      </HelmetProvider>
    </Router>
  </ErrorBoundary>
);

ReactDOM.render(app, root);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: http://bit.ly/CRA-PWA
serviceWorker.unregister();
