import React, { useContext } from "react";
import { Link, Redirect } from 'react-router-dom';

import ProfileContext from "../../context/ProfileContext";
import Breadcrumb from "../../components/Breadcrumb";
import CollectionToHits from "../../components/Profile/CollectionsToHits";

const NotFoundComponent = () => (
  <div className="my-account-view__no-results">
    <h2 className="my-account-view__no-results-title">
      No recently viewed items yet.
    </h2>
    <p className="my-account-view__no-results-text">
      {'You haven\'t viewed anything yet. '
      + 'Take a look at some of the heat coming soon.'}
    </p>
    <div className="action-box">
      <Link className="btn btn--outlined " to="/release-dates/">
        View more drops
      </Link>
    </div>
  </div>
);

const RecentlyViewed = () => {
  const { loggedInStatus, recentlyViewedItems = [] } = useContext(ProfileContext);

  const breadcrumbItems = [
    { pathname: "/profile", name: "My Profile" },
    { pathname: "/profile/recently-viewed", name: "Recently Viewed" }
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
          <h1 className="">Recently Viewed</h1>
        </div>
        <div className="liked">
          <CollectionToHits
            collection={recentlyViewedItems}
            notFoundComponent={NotFoundComponent} />
        </div>
      </section>
    </article>
  );
};

export default RecentlyViewed;
