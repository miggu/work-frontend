import React from 'react';

import { Redirect } from 'react-router-dom';

import MainMeta from './Main';
import OpenGraphMeta from './OpenGraph';
import TwitterMeta from './Twitter';

const Meta = ({
  'default': main = {},
  open_graph: openGraph = {},
  twitter_cards: twitter = {},
  advanced: { '301_redirect': redirect } = {},
  ...rest
}) => {
  if (redirect) return (
    <Redirect to={redirect} />
  );

  return (
    <>
      <MainMeta {...rest} {...main} />
      <OpenGraphMeta {...rest} {...main} {...openGraph} />
      <TwitterMeta {...rest} {...main} {...twitter} />
    </>
  );
};

export default Meta;
