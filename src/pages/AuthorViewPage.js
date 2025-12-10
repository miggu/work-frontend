import React, { useState } from "react";
import { Redirect } from 'react-router-dom';

import { Configure } from 'react-instantsearch-dom';
import InstantSearch, { Index } from "../components/InstantSearch";
import Pagination from '../components/Pagination';
import SingleHit from "../components/SingleHit";

import Hits from "../components/Hits";
import Result from "../components/Result";

import Breadcrumb from "../components/Breadcrumb";
import Icon from "../components/Icon";

import Paragraphs from "../components/PageBuilder/Paragraphs";

import useClevertapEvent from '../hooks/useClevertapEvent';
import useNonCanonical from '../hooks/useNonCanonical';

const makeOptions = ({ id, slug }) => ({
  filters: (slug ? `slug:${slug}` : `objectID:${id}`) + " AND type:author",
  hitsPerPage: 1
});

const makeOptionsForFeed = ({ slug }) => ({
  filters: `type:article AND author.slug:${slug}`,
  hitsPerPage: 6,
  clickAnalytics: true
});

const AuthorViewPage = ({
  match: { params },
  location,
}) => {

  return (
    <InstantSearch>

      <Index id="a">
        <Configure {...makeOptions(params)} />
        <SingleHit hitComponent={AuthorContent} hitProps={{ location }} />
      </Index>

      <article className="site-article">
        <section className="site-container">

          <Index indexId="products">
            <Configure {...makeOptionsForFeed(params)} />
            <article className="news-stack news-stack-centered">
              <h2>{"Articles by"}</h2>
              <div className="flex flex__columns flex--center">
                <div className="sm-12 lg-8 main-col">
                  <Hits hitComponent={Result} />
                  <div className="pagination">
                    <Pagination />
                  </div>
                </div>
              </div>
            </article>
          </Index>

        </section>
      </article>

    </InstantSearch>
  );
};


const AuthorContent = ({
  tracking_id,
  slug,
  name,
  avatar,
  role,
  biography = {},
  social: { instagram_user: instagramUser, facebook } = {},
  location = {}, location: { pathname } = {},
}) => {

  //

  const page_data = {
    "Page": name,
    "Slug": slug,
    "Author Id": tracking_id
  }
  useClevertapEvent( 'Author Page View', page_data );

  const [authorPanelOpen, setAuthorPanelOpen] = useState(false)

  const canonicalPath = `/news/author/${slug}/`;

  const nonCanonical = useNonCanonical(pathname, canonicalPath);

  const Avatar = () => (
    <img src={avatar} alt={name} className="author__avatar hc-rwd-img" />
  );

  const InstagramLink = () => (
    <li>
      <Icon name="instagram" width="22" height="22"
        viewBox="0 0 1792 1792" fill="#aaaaaa" title="Follow on Instagram" />
      <a className="social-insta" href={`https://www.instagram.com/${instagramUser}`}>
        {instagramUser}
      </a>
    </li>
  );

  const FacebookLink = () => (
    <li>
      <Icon name="facebook" width="22" height="22"
        viewBox="0 0 1792 1792" fill="#aaaaaa" title="Follow on Facebook" />
      <a className="social-fb" href={facebook}>{name} on Facebook</a>
    </li>
  );

  const breadcrumbItems = [
    { pathname: `/news/author/${slug}/`, name },
  ];

  return nonCanonical ? (
    <Redirect to={{ ...location, pathname: canonicalPath }} />
  ) : (
    <>
      <article className="site-article">
        <section className="site-container no-padding">
          <Breadcrumb items={breadcrumbItems} />

          <div className="page-title-large hc-tac">
            <h1>{name}</h1>
          </div>
        </section>
      </article>
      <article className="site-article hc-bb">
        <section className="site-container no-padding-top flex flex--center">
          <div className="author__block md-8">
            <h2 className="author__role"> {role}</h2>
            <div className="flex">
              <div className="sm-12 md-6 lg-5">
                <div className="col">
                  {avatar && <Avatar />}
                  <div className="author__social">
                    <ul>
                      {instagramUser && <InstagramLink />}
                      {facebook && <FacebookLink />}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="sm-12 md-6 lg-7">
                <div className={`col author__bio ${authorPanelOpen && 'open'}`}>
                  <Paragraphs {...biography} />
                </div>
                <div className="action-box hc-only-mobile">
                  <button className="btn btn--outlined"
                    onClick={() => setAuthorPanelOpen(!authorPanelOpen)}>
                    Show more
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

export default AuthorViewPage;
