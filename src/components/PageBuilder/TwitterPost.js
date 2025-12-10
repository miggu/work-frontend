import React, { useContext } from 'react';
import { Helmet } from 'react-helmet-async';

import ThemeContext from '../../context/Theme';
import AmpTwitter from '../AMP/Twitter.js';

const TwitterPost = ({wrapperClass , html, id}) =>  {
  const { amp } = useContext(ThemeContext);



  return amp ? (

    <AmpTwitter width="375" height="472" layout="responsive" data-tweetid={id} />

  ) : (
    <>
      <Helmet>
        <script async src = "//platform.twitter.com/widgets.js" />
      </Helmet>
      <div
        className="twitter-post-embed"
        id="aria-raffle-desc"
        dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}

export default TwitterPost;