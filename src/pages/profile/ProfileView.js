import React, { useContext } from "react";
import { Link, Redirect } from 'react-router-dom';
import Icon from '../../components/Icon'
import Breadcrumb from "../../components/Breadcrumb";
import ProfileContext from "../../context/ProfileContext";

import useClevertapEvent from '../../hooks/useClevertapEvent';

const linkList = [
  {
    text: "Reminders",
    link: "profile/reminders",
    icon: "reminder"
  },
  {
    text: "Liked",
    link: "profile/liked",
    icon: "like"
  },
  // {
  //   text: 'Favourite Brands & Styles',
  //   link: "profile/favourite-brands",
  //   icon: "favourite"
  // },
  {
    text: "Recently Viewed",
    link: "profile/recently-viewed",
    icon: "recent"
  },
  {
    text: "My Account",
    link: "profile/my-account",
    icon: "account"
  },
  {
    text: "Shoe Size",
    link: "profile/shoe-size",
    icon: "foot"
  }
];

const ProfileView = props => {
  const { loggedInStatus, logout } = useContext(ProfileContext);

  const page_data = {
    "Page": "My Profile",
    "Slug": "/profile/"
  }
  useClevertapEvent( 'Page View', page_data );

  const breadcrumbItems = [
    { pathname: '/profile', name: 'My Profile' },
  ];

  return !loggedInStatus ? (
    <Redirect to="/login" />
  ) : (
    <article className="site-article hc-bb hc-fill-height my-account-view">
      <section className="site-container less-padding-top no-padding-bottom">
        <Breadcrumb items={breadcrumbItems} />
      </section>
      <section className="site-container no-padding-top">
        <div className="page-title hc-tac">
          <h1>My Profile</h1>
        </div>
        <div className="profile flex flex--rows">
          <div className="sm-2 lg-3 link-list--mobile-hide">
            <Link to="/reset-password">
              <p>Change password</p>
            </Link>

            <p
              style={{ cursor: "pointer", textDecoration: "underline" }}
              onClick={() => logout()}
            >
              Logout
            </p>
          </div>
          <div className="sm-12 lg-6">
            <div className="link-list">
              {linkList.map(link => (
                <Link
                  to={link.link}
                  key={link.text}
                  className="link-list--item"
                >
                  {link.text}
                  <Icon
                    className="link-list--icon"
                    name={link.icon}
                    width="20"
                    height="20"
                    viewBox="0 0 30 30"
                    fill="transparent"
                    stroke="#4D4D4F"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};

export default ProfileView;
