import React from 'react';
import useClevertapEvent from '../hooks/useClevertapEvent';

import { Configure } from 'react-instantsearch-dom';
import InstantSearch from '../components/InstantSearch';
import SingleHit from '../components/SingleHit';
import PageBuilder from '../components/PageBuilder';

const getPrivacyPolicyOptions = () => ({
  filters: "objectID:'page:privacy-policy'",
  hitsPerPage: 1
});

const PrivacyPolicy = () => {
  return (
    <InstantSearch>
      <Configure {...getPrivacyPolicyOptions()} />
      <SingleHit hitComponent={PrivacyPolicyContent} />
    </InstantSearch>
  );
};

const PrivacyPolicyContent = ({
  content,
}) => {
  const pageData = {
    'Page': 'Privacy Policy',
    'Slug': '/privacy-policy/',
  };
  useClevertapEvent('Page View', pageData);

  return (
    <div className="site-container static-pages">
      <div className="article col-md-8">
        <div className="article__copy">
          <h1 className="post__title post__title--static">Privacy Policy</h1>
          <PageBuilder content={content} />
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
