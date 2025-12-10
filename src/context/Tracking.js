import React, {
  createContext, useContext, useRef, useCallback, useEffect,
} from 'react';
import searchInsightsObject from 'search-insights';

import ProfileContext from "../context/ProfileContext";

import { useCookies } from "react-cookie";

import { makeId } from '../utils'

const getFunctionalInterface = instance => (name, ...args) => {
  if (typeof name === 'string' && typeof instance[name] === 'function')
    instance[name](...args);
};

const searchInsights = getFunctionalInterface(searchInsightsObject);

const clevertap = {
  account: [],
  event: [],
  profile: [],
  onUserLogin: [],
  notifications: [],
  privacy: [],
};

const defaultUserToken = makeId(16);
const TrackingContext = createContext({
  clevertap, searchInsights,
  userToken: defaultUserToken
});

export default TrackingContext;

const initClevertap = clevertap => {
  window.clevertap = clevertap;
  const wzrk = document.createElement('script');
  wzrk.type = 'text/javascript';
  wzrk.async = true;
  wzrk.src = (document.location.protocol === 'https:'
              ? 'https://d2r1yp2w7bby2u.cloudfront.net'
              : 'http://static.clevertap.com')
    + '/js/a.js';
  const s = document.getElementsByTagName('script')[0];
  s.parentNode.insertBefore(wzrk, s);
};

const useClevertap = clevertapId => {
  const {
    clevertap: defaultClevertap = {},
    clevertap: { account = [] } = {},
  } = useContext(TrackingContext);

  const getClevertap = useCallback(() => ({
    ...defaultClevertap,
    account: clevertapId ? [...account, clevertapId] : account,
  }), [defaultClevertap, account, clevertapId]);

  const clevertapRef = useRef(getClevertap());

  useEffect(() => {
    clevertapRef.current = getClevertap();
  }, [getClevertap]);

  useEffect(() => {
    if (clevertapId) initClevertap(clevertapRef.current);
  }, [clevertapId]);

  return clevertapRef.current;
};

const useSearchInsights = (initOptions = {}, userToken) => {

  useEffect(() => {
    searchInsights('init', initOptions);
  }, [initOptions]);

  useEffect(() => {
    searchInsights('setUserToken', userToken);
  }, [userToken]);

  return searchInsights;
};

export const TrackingProvider = ({
  clevertapId,
  algolia,
  children,
}) => {
  const clevertap = useClevertap(clevertapId);

  const { profile : { uid:profileUid } } = useContext(ProfileContext);
  const [{ clickRefUid:cookieRefUid }] = useCookies(["clickrefuid"]);
  const userToken = cookieRefUid || profileUid || defaultUserToken;

  const searchInsights = useSearchInsights(algolia, userToken);

  const value = {
    clevertap,
    searchInsights,
    userToken
  };

  return (
    <TrackingContext.Provider value={value}>
      {children}
    </TrackingContext.Provider>
  );
};
