import React from 'react';
import { Helmet } from 'react-helmet-async';

const AmpInstagram = props => (
  <>
    <Helmet>
      <script async custom-element="amp-instagram"
              src="https://cdn.ampproject.org/v0/amp-instagram-0.1.js" />
    </Helmet>
    <amp-instagram {...props} />
  </>
);

export default AmpInstagram;
