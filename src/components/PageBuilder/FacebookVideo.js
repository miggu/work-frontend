import React, { useContext } from 'react';
import ThemeContext from '../../context/Theme';
import AmpFacebook from '../AMP/Facebook';

const FacebookVideo = ({ id, wrapperClass = '' }) => {
  const { amp } = useContext(ThemeContext);

  // FIXME: Don't hard-code this.
  const src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fthesolesupplier%2Fvideos%2F437942270363318%2F&show_text=0&width=560";

  if (amp) return (
    <div className={`page-builder__facebookpost ${wrapperClass}`}>
      <AmpFacebook
        data-href={src} data-embed-as="video"
        width="560" height="315" layout="responsive" />
    </div>
  );

  return (
    <div className={`page-builder__facebookvideo ${wrapperClass}`}>
      <iframe
        src={src}
        width="560"
        height="315"
        style={{ border: "none", overflow: "hidden" }}
        scrolling="no"
        aria-label="video"
        frameborder="0"
        allowTransparency="true"
        allowFullScreen="true"
        title="facebookvideo"
      />
    </div>
  );
}

export default FacebookVideo;
