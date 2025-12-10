import React from 'react';

import { Helmet } from 'react-helmet-async';

const OpenGraphMeta = ({
  title, description, thumbnail: image, url, locale, type, site_name,
}) => (
  <Helmet>
    { title && <meta property="og:title" content={title} /> }
    { description && <meta property="og:description" content={description} /> }
    { image && <meta property="og:image" content={image} /> }
    { url && <meta property="og:url" content={url} /> }
    { locale && <meta property="og:locale" content={locale} /> }
    { type && <meta property="og:type" content={type} /> }
    { site_name && <meta property="og:site_name" content={site_name} /> }
  </Helmet>
);

export default OpenGraphMeta;
