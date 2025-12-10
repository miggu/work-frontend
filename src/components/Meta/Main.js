import React from 'react';

import { Helmet } from 'react-helmet-async';

const renderSchemaOrg = (data = {}, key) => (
  <script key={key} type="application/ld+json">{JSON.stringify(data)}</script>
);

const renderProdDataLayer = (data = {}, key) => (
  <script key={key} type="application/ld+json" id="product-data-layer" >{JSON.stringify(data)}</script>
);

const MainMeta = ({
  title, description, thumbnail, url, amp_url,
  viewport, manifest, shortcut_icon, apple_itunes_app, x_ua_compatible, charset,
  robots,
  schema_org = [],
  prodDataLayer = []
}) => (
  <Helmet>
    { title && <title>{title}</title> }
    { description && <meta name="description" content={description} /> }
    { thumbnail && <meta name="thumbnail" content={thumbnail} /> }
    { url && <link rel="canonical" href={url} /> }
    { amp_url && <link rel="amphtml" href={amp_url} /> }
    { viewport && <meta name="viewport" content={viewport} /> }
    { manifest && <link rel="manifest" href={manifest} /> }
    { shortcut_icon && <link rel="shortcut icon" href={shortcut_icon} type="image/png" /> }
    { apple_itunes_app && <meta name="apple-itunes-app" content={apple_itunes_app} /> }
    { x_ua_compatible && <meta http-equiv="X-UA-Compatible" content={x_ua_compatible} /> }
    { charset && <meta charSet={charset} /> }
    { robots && <meta name="robots" content={robots} /> }
    { schema_org.constructor === Array && schema_org.map(renderSchemaOrg) }
    { schema_org.constructor === Object && renderSchemaOrg(schema_org) }
    { prodDataLayer.constructor === Array && prodDataLayer.map(renderProdDataLayer) }
    { prodDataLayer.constructor === Object && renderProdDataLayer(prodDataLayer) }
  </Helmet>
);

export default MainMeta;
