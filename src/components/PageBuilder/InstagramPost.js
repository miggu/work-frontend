import React, { useContext } from 'react';
import { Helmet } from 'react-helmet-async';

import ThemeContext from '../../context/Theme';
import AmpInstagram from '../AMP/Instagram.js';

const InstagramPost  = ({ html, id }) => {
  const { amp } = useContext(ThemeContext);



  return amp ? (

    <AmpInstagram width="400" height="400" layout="responsive" data-shortcode={id} class="instagram-amp-embed" >
    </AmpInstagram>

  ) : (

    <>
      <Helmet>
        <script async src="//www.instagram.com/embed.js" />
      </Helmet>
      <div
        className="instagram-post-embed"
        id="aria-raffle-desc"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </>
  );
};

export default InstagramPost;
