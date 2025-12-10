import { createContext } from "react";
import Promise from 'bluebird';

const ProfileContext = createContext({
  profile: {
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    shoe_size: ""
  },
  collections: {
    reminder: [],
    like: [],
    followed: [],
    recentlyViewed: [],
    notification: []
  },
  login: () => Promise.reject(),
  facebookLogin: () => Promise.reject(),
  logout: () => Promise.reject(),
  register: () => Promise.reject(),
  confirm: () => Promise.reject(),
  sendResetPasswordRequest: () => Promise.reject(),
  resetPassword: () => Promise.reject(),
  updateProfile: () => Promise.reject(),
  sendInteraction: () => Promise.reject(),
  deleteItem: () => Promise.reject(),
  handleRecentlyViewed: () => Promise.reject(),
  clearProfileFields: () => Promise.reject(),
  deleteUserFromAuth: () => Promise.reject(),
  recentlyViewedItems: [],
  loggedInStatus: false,
  fbUser: false,
});

export default ProfileContext;
