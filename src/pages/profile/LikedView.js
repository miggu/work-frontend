import React, { useContext } from "react";
import { Link, Redirect } from 'react-router-dom';
import ProfileContext from "../../context/ProfileContext";
import CollectionToHits from "../../components/Profile/CollectionsToHits";
import Breadcrumb from "../../components/Breadcrumb";

import useClevertapEvent from '../../hooks/useClevertapEvent';

const NotFoundComponent = () => (
  <div className="my-account-view__no-results">
    <h2 className="my-account-view__no-results-title">
      No likes set yet
    </h2>
    <p className="my-account-view__no-results-text">
      {'You haven\'t set any likes for upcoming footwear. '
      + 'Take a look at some of the heat coming soon'}
    </p>
    <div className="action-box">
      <Link className="btn btn--outlined " to="/release-dates/">
        View more drops
      </Link>
    </div>
  </div>
);

const LikedView = () => {
  const {
    loggedInStatus, collections: { like: likes = [] } = {},
  } = useContext(ProfileContext);

  const page_data = {
    "Page": "Profile Likes",
    "Slug": "/profile/liked/"
  }
  useClevertapEvent( 'Page View', page_data );

  const breadcrumbItems = [
    { pathname: '/profile', name: 'My Profile' },
    { pathname: '/profile/liked', name: 'Liked' },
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
          <h1 className="">Liked</h1>
        </div>
        <div className="liked">
          <CollectionToHits
            collection={likes}
            notFoundComponent={NotFoundComponent} />
        </div>
      </section>
    </article>
  );
}

export default LikedView
