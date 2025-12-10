import React from 'react';
import useClevertapEvent from '../hooks/useClevertapEvent';

import { Configure } from 'react-instantsearch-dom';
import InstantSearch from '../components/InstantSearch';
import SingleHit from '../components/SingleHit';
import PageBuilder from '../components/PageBuilder';

const getTermsAndConditionsOptions = () => ({
  filters: "objectID:'page:terms-conditions'",
  hitsPerPage: 1
});

const TermsAndConditions = () => {
  return (
    <InstantSearch>
      <Configure {...getTermsAndConditionsOptions()} />
      <SingleHit hitComponent={TermsAndConditionsContent} />
    </InstantSearch>
  );
};

const TermsAndConditionsContent = ({
  content,
}) => {
  const pageData = {
    'Page': 'Terms and Conditions',
    'Slug': '/terms-and-conditions/',
  };
  useClevertapEvent('Page View', pageData);

  return (
    <div className="site-container static-pages">
      <div className="article col-md-8">
        <div className="article__copy">
          <h1 className="post__title post__title--static">Terms &amp; Conditions</h1>
          <PageBuilder content={content} />
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
