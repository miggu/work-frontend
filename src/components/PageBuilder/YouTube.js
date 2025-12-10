import React, { useContext } from 'react';
import moment from 'moment';

import AmpYouTube from '../AMP/YouTube';

import Meta from '../Meta';
import ThemeContext from '../../context/Theme';

const YouTube = ({
  id, title, description, wrapperClass = '',
  parentProps: {
    date: { published = 0 } = {},
  },
}) => {
  const { amp } = useContext(ThemeContext);

  const embedUrl = `https://www.youtube.com/embed/${id}?playsinline=1`;

  const schemaOrg = {
    '@schema': 'https://schema.org',
    '@type': 'VideoObject',
    name: title, description, embedUrl,
    thumbnailUrl: [`https://img.youtube.com/vi/${id}/maxresdefault.jpg`],
    uploadDate: moment(published * 1000).format(),
  };

  if (amp) return (
    <div className={`page-builder__youtube${wrapperClass}`}>
      <Meta schema_org={schemaOrg} />
      <AmpYouTube
        data-videoid={id}
        width="640" height="360" layout="responsive" />
    </div>
  );

  return (
    <div className={`page-builder__youtube${wrapperClass}`}>
      <Meta schema_org={schemaOrg} />
      <iframe
        loading="lazy"
        title="youtube-video"
        frameBorder="0"
        allowFullScreen=""
        aria-label="video"
        src={embedUrl}
        accelerometer={[
          "autoplay",
          "encrypted-media",
          "gyroscope",
          "picture-in-picture"
        ]}
        autoPlay={false}
        playsInline={true}
      />

    </div>
  );
};

export default YouTube;
