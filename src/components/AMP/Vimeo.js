import React from 'react';
import { Helmet } from 'react-helmet-async';

const AmpVimeo = props => (
  <>
    <Helmet>
      <script async custom-element="amp-vimeo"
              src="https://cdn.ampproject.org/v0/amp-vimeo-0.1.js" />
    </Helmet>
    <amp-vimeo {...props} />
  </>
);

export default AmpVimeo;
