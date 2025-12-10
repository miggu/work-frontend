import React, { useContext } from 'react';
import AmpVimeo from '../AMP/Vimeo';

import ThemeContext from '../../context/Theme';

const Vimeo = ({ id, wrapperClass = "", autoplay = false , loop = false, fullwidth = false  }) => {
  const { amp } = useContext(ThemeContext);

  if (amp) return (
    <div className={`page-builder__vimeo ${wrapperClass}`}>
      <AmpVimeo
        data-videoid={id}
        width="640" height="360" layout="responsive" {...autoplay ? {autoplay : ""} : {}}  />
    </div>
  );

  return (
    <div className={`page-builder__vimeo ${fullwidth ? `page-builder__videofullbleed` : ``} ${wrapperClass}`}>
      <iframe
        title="vimeo-video"
        src={`https://player.vimeo.com/video/${id}?autoplay=${autoplay ? '1' : '0'}&loop=${loop ? '1' : '0'}&background=${autoplay ? '1' : '0'}`}
        width="640"
        height="360"
        frameborder="0"
        allow="autoplay; fullscreen"
        aria-label="video"
        allowfullscreen
      />
    </div>
  );
};

export default Vimeo;
