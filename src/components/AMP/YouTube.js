import React from 'react';
import { Helmet } from 'react-helmet-async';

const AmpYouTube = props => (
  <>
    <Helmet>
      <script async custom-element="amp-youtube"
              src="https://cdn.ampproject.org/v0/amp-youtube-0.1.js" />
    </Helmet>
    <amp-youtube {...props} />
  </>
);

export default AmpYouTube;
