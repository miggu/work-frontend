import React from 'react';
import useClevertapEvent from '../hooks/useClevertapEvent';

import { Configure } from 'react-instantsearch-dom';
import InstantSearch from '../components/InstantSearch';
import SingleHit from '../components/SingleHit';
import PageBuilder from '../components/PageBuilder';

const getCookiePolicyOptions = () => ({
  filters: "objectID:'page:cookie-policy'",
  hitsPerPage: 1
});

const CookiePolicy = () => {
  return (
    <InstantSearch>
      <Configure {...getCookiePolicyOptions()} />
      <SingleHit hitComponent={CookiePolicyContent} />
    </InstantSearch>
  );
};

const CookiePolicyContent = ({
  content,
}) => {
  const pageData = {
    'Page': 'Cookie Policy',
    'Slug': '/cookie-policy/',
  };
  useClevertapEvent('Page View', pageData);

  return (
    <div className="site-container static-pages">
      <div className="article col-md-8">
        <div className="article__copy">
          <h1 className="post__title post__title--static">Cookie Policy</h1>
          <PageBuilder content={content} />
        </div>
      </div>
    </div>
  );
};

export default CookiePolicy;
