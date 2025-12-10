import React, {useContext} from "react";
import Icon from "../Icon";

import TrackingContext from '../../context/Tracking';

const Twitter = ({metaData = {}}) => {
  const {title = '', url = ''} = metaData

  const { clevertap } = useContext(TrackingContext);

  const handleOnClick = () => {
    window.open(
      `https://twitter.com/intent/tweet?url="${url}"&text=${title.replace('| The Sole Supplier', '')} ${url} via @thesolesupplier`,
      "popUpWindow",
      "height=500,width=400,left=100,top=100,resizable=yes,scrollbars=yes,toolbar=yes,menubar=no,location=no,directories=no, status=yes"
    );

    const share_data = {
      "Shared Item": title,
      "Shared Url": url,
      "Network": "Twitter",
    }

    clevertap.event.push( 'Social Share', share_data );

  }

  return (
    <Icon
      onClick={()=> { handleOnClick()}}
      name="twitter"
      fill="#4D4D4F"
      width={25}
      height={25}
      viewBox="0 0 1792 1792"
      className="twitter-icon"
      style={{cursor: 'pointer'}}
    />
  );
};

export default Twitter;
