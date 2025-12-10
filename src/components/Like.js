import React, {useContext} from 'react'
import Icon from "./Icon";

import TrackingContext from '../context/Tracking';

const Like = ({ objectID, liked, ...props }) => {

  const { clevertap } = useContext(TrackingContext);

  const handleClick = () => {

    const like_data = {
      "Liked Item": objectID,
      "Status": liked
    }

    clevertap.event.push( 'Like', like_data );

  }

  return (
    <Icon
      onClick={handleClick}
      className="like-icon"
      name="like"
      width={25}
      height={25}
      fill={liked ? "#4D4D4F" : "transparent"}
      stroke="#4D4D4F"
      viewBox="0 0 30 30"
      title="Like"
      {...props}
    />
  );
}

export default Like
