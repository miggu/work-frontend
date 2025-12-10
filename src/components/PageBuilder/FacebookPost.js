import React, { useContext } from 'react';
import ThemeContext from '../../context/Theme';
import AmpFacebook from '../AMP/Facebook';

const FacebookPost = ({ facebook_url, wrapperClass = '' }) => {
  const { amp } = useContext(ThemeContext);
  if (amp) return (
    <div className={`page-builder__facebookpost ${wrapperClass}`}>
      <AmpFacebook
        data-href={`https://www.facebook.com/plugins/post.php?href=${facebook_url}`}
        data-embed-as="post" width="560" height="600" layout="responsive" />
    </div>
  );

  return (
    <div className={`page-builder__facebookpost ${wrapperClass}`}>
      <iframe
        title="facebook-post-solesupplier"
        src={`https://www.facebook.com/plugins/post.php?href=${facebook_url}`}
        width="560"
        height="600"
        aria-label="Facebook Post"
        style={{ border: "none", overflow: "hidden" }}
        scrolling="no"
        frameborder="0"
        allowTransparency="true"
        allow="encrypted-media"
        target="_top"
      />
    </div>
  );
};

export default FacebookPost;
