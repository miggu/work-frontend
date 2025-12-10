import React, {
  useState, useRef, useContext, useEffect, useCallback,
} from 'react';
import Promise from "bluebird";

import useLocalStorage from "../hooks/useLocalStorage";
import env from "@beam-australia/react-env";
import axios from "axios";

import ProfileContext from "./ProfileContext";

const JWT_ACCESS_TOKEN = "JWT_ACCESS_TOKEN";
const JWT_REFRESH_TOKEN = "JWT_REFRESH_TOKEN";
const TSS_FB_USER = "TSS_FB_USER";
const TSS_RECENTLY_VIEWED = "TSS_RECENTLY_VIEWED";

const AuthApi = axios.create({
  baseURL: env("AUTH_URL"),
  withCredentials: true,
  validateStatus: status => status >= 200 && status < 300
});

const ProfileApi = axios.create({
  baseURL: env("PROFILE_URL"),
  withCredentials: true,
  validateStatus: status => status >= 200 && status < 300
});

export { AuthApi, ProfileApi };

const ProfileProvider = ({ children }) => {
  const [
    refreshToken, // eslint-disable-line no-unused-vars
    setRefreshToken, deleteRefreshToken, refreshTokenRef, updatedRefreshToken,
  ] = useLocalStorage(JWT_REFRESH_TOKEN);

  const [
    accessToken, // eslint-disable-line no-unused-vars
    setAccessToken, deleteAccessToken, accessTokenRef,
  ] = useLocalStorage(JWT_ACCESS_TOKEN);

  const [fbUser, setFbUser, deleteFbUser] = useLocalStorage(TSS_FB_USER);

  const [recentlyViewedItems, setRecentlyViewedItems] = useLocalStorage(TSS_RECENTLY_VIEWED, []);

  const defaultValues = useContext(ProfileContext);

  const loggedInStatus = !!refreshTokenRef.current;

  const { profile: defaultProfile } = defaultValues;

  const [profile, setProfile] = useState(defaultProfile);

  const { collections: defaultCollections } = defaultValues;

  const [ collections, setCollections ] = useState(defaultCollections);

  const login = useCallback(
    fields => Promise.resolve(AuthApi.post("/login", fields))
      .then(({ data: {refresh: { token } } }) => token)
      .tap(setRefreshToken),
    [setRefreshToken]);

  const facebookLogin = useCallback(
    fields => Promise.resolve(AuthApi.post("/login/facebook", fields))
      .then(({ data: { refresh: { token } } }) => token)
      .tap(setRefreshToken)
      .tap(() => setFbUser(true)),
    [setRefreshToken, setFbUser]);

  const logout = useCallback(
    () => (Promise.resolve(
      refreshTokenRef.current ? AuthApi.delete("/logout", {
        headers: { Authorization: `Bearer ${refreshTokenRef.current}` }
      }) : undefined)
      .catch(() => {})
      .tap(deleteRefreshToken)
      .tap(deleteAccessToken)
      .tap(deleteFbUser)),
    [refreshTokenRef, deleteRefreshToken, deleteAccessToken, deleteFbUser]);

  const register = useCallback(
    fields => Promise.resolve(AuthApi.post("/register", fields)),
    []);

  const confirm = useCallback(
    fields => Promise.resolve(AuthApi.post("/confirm", fields))
      .then(({ data: { refresh: { token } } }) => token)
      .tap(setRefreshToken),
    [setRefreshToken]);

  const getProfile = useCallback(
    () => Promise.resolve(ProfileApi.get("/profile", {
      headers: { Authorization: `Bearer ${accessTokenRef.current}` }
    })).then(({ data }) => data).tap(setProfile),
    [accessTokenRef, setProfile]);

  const loadCollections = useCallback(collections => {
    const obj = {};
    collections.forEach(({ type, value }) => {
      obj[type]
        ? (obj[type] = [...obj[type], ...[value]])
        : (obj[type] = [value]);
    });

    setCollections(prevState => ({
      ...prevState,
      ...obj
    }));
  }, [setCollections]);

  const getUserCollections = useCallback(
    () => Promise.resolve(ProfileApi.get(`/collections/`, {
      headers: { Authorization: `Bearer ${accessTokenRef.current}` }
    })).then(({ data }) => loadCollections(data)),
    [accessTokenRef, loadCollections]);

  const getAccessToken = useCallback(
    () => Promise.resolve(AuthApi.post(
      "/access", { audience: ["profile"] },
      { headers: { Authorization: `Bearer ${refreshTokenRef.current}` } }
    ))
      .tap(({ data: { refresh: { token } } }) => setRefreshToken(token))
      .then(({ data: { access: { token } } }) => token)
      .tap(setAccessToken)
      .tapCatch(() => logout()),
    [refreshTokenRef, setRefreshToken, setAccessToken, logout]);

  const sendResetPasswordRequest = useCallback(
    fields => Promise.resolve(AuthApi.post("/password", fields)),
    []);
  const resetPassword = useCallback(
    fields => Promise.resolve(AuthApi.put("/password", fields)),
    []);

  const retryWithAccessToken = useCallback(
    f => (...args) => Promise
      .resolve(
        refreshTokenRef.current
          ? f(...args) : Promise.reject(new Error('Not logged in')))
      .catch(
        error => !error.response || error.response.status !== 401
          ? Promise.reject(error) : getAccessToken().then(() => f(...args))),
    [refreshTokenRef, getAccessToken]);

  const sendInteraction = retryWithAccessToken(
    (objectID, interaction) =>
      Promise.resolve(
        ProfileApi.put(
          `/collections/item/${interaction}/${objectID}`,
          {},
          { headers: { Authorization: `Bearer ${accessTokenRef.current}` } }
        )
      ).tap(() =>
        interaction === "like" || interaction === "reminder"
          ? setCollections(({ [interaction]: collection = [], ...state }) => ({
              [interaction]: [objectID, ...collection],
              ...state
            }))
          : undefined
      )
  );

  const deleteItem = retryWithAccessToken(
    (objectID, interaction) =>
      Promise.resolve(
        ProfileApi.delete(`/collections/item/${interaction}/${objectID}`, {
          headers: { Authorization: `Bearer ${accessTokenRef.current}` }
        })
      ).then(() =>
        setCollections(({ [interaction]: collection = [], ...state }) => ({
          [interaction]: collection.filter(item => item !== objectID),
          ...state
        }))
      )
  );

   const clearProfileFields = retryWithAccessToken(
    () =>
      Promise.resolve(
        ProfileApi.put(
          "/profile",
          {},
          {
            headers: { Authorization: `Bearer ${accessTokenRef.current}` }
          }
        )
      ))

  const deleteUserFromAuth = useCallback(
    () => Promise.resolve(AuthApi.delete("/register", {
      headers: { Authorization: `Bearer ${refreshTokenRef.current}` }
    })),
    [refreshTokenRef]);

  const updateProfile = retryWithAccessToken(
    profile =>
      Promise.resolve(
        ProfileApi.patch("/profile", profile, {
          headers: { Authorization: `Bearer ${accessTokenRef.current}` }
        })
      )
        .then(({ data }) => data)
        .tap(setProfile)
  );

  const setDefaultProfileFields = retryWithAccessToken(
    () => getProfile()
      .tap(({ email_consent_granted }) => email_consent_granted === undefined
           ? updateProfile({ email_consent_granted: true })
           : Promise.resolve()));

  const handleRecentlyViewed = useCallback(objectID => {
    setRecentlyViewedItems((recentlyViewedItems = []) => [
      ...recentlyViewedItems.filter(item => item !== objectID),
      objectID,
    ]);
  }, [setRecentlyViewedItems]);

  const postLogin = useCallback(
    () => getAccessToken()
      .tap(setDefaultProfileFields)
      .tap(getUserCollections)
      .catch(() => {}),
    [getAccessToken, setDefaultProfileFields, getUserCollections]);

  const postLoginRef = useRef(postLogin);

  useEffect(() => {
    postLoginRef.current = postLogin;
  }, [postLogin]);

  useEffect(() => {
    if (refreshTokenRef.current && updatedRefreshToken !== false)
      postLoginRef.current();
  }, [refreshTokenRef, updatedRefreshToken]);


  const contextValues = {
    ...defaultValues,
    profile,
    collections,
    login,
    facebookLogin,
    logout,
    register,
    confirm,
    sendResetPasswordRequest,
    resetPassword,
    updateProfile,
    sendInteraction,
    deleteItem,
    handleRecentlyViewed,
    clearProfileFields,
    deleteUserFromAuth,
    recentlyViewedItems,
    loggedInStatus,
    fbUser,
  };

  return (
    <ProfileContext.Provider value={contextValues}>
      {children}
    </ProfileContext.Provider>
  );
};

export default ProfileProvider;
