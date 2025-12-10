import React from 'react';
import { Helmet } from 'react-helmet-async';

const AmpFacebook = props => (
  <>
    <Helmet>
      <script async custom-element="amp-facebook"
              src="https://cdn.ampproject.org/v0/amp-facebook-0.1.js" />
    </Helmet>
    <amp-facebook {...props} />
  </>
);

export default AmpFacebook;
