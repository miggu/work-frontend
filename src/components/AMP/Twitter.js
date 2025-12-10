import React from 'react';
import { Helmet } from 'react-helmet-async';

const AmpTwitter = props => (
  <>
    <Helmet>
      <script
        async
        custom-element="amp-twitter"
        src="https://cdn.ampproject.org/v0/amp-twitter-0.1.js"
      />
    </Helmet>
    <amp-twitter {...props} class="twitter-amp-embed" />
  </>
);

export default AmpTwitter;
