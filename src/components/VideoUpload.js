import React from 'react'

const VideoUpload = ({ video_url }) => (
    <video
      className="video-upload"
      src={video_url}
      playsInline={true}
      loop={true}
      muted={true}
      autoPlay={true}
    />
  );

export default VideoUpload;
