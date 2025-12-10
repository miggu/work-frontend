import React from 'react';
import { Helmet } from 'react-helmet-async';

const AmpCarousel = props => (
  <>
    <Helmet>
      <script async custom-element="amp-carousel"
        src="https://cdn.ampproject.org/v0/amp-carousel-0.2.js" />
    </Helmet>
    <amp-carousel {...props} />
  </>
);

export default AmpCarousel;
