import React from 'react';

import { Helmet } from 'react-helmet-async';

const TwitterMeta = ({
  title, description, card, thumbnail: image, site, creator,
}) => (
  <Helmet>
    { title && <meta name="twitter:title" content={title} /> }
    { description && <meta name="twitter:description" content={description} /> }
    { card && <meta name="twitter:card" content={card} /> }
    { image && <meta name="twitter:image" content={image} /> }
    { site && <meta name="twitter:site" content={site} /> }
    { creator && <meta name="twitter:creator" content={creator} /> }
  </Helmet>
);

export default TwitterMeta;
