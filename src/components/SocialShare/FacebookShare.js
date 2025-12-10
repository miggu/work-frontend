import React, {useContext} from "react";
import Icon from "../Icon";

import TrackingContext from '../../context/Tracking';

import env from "@beam-australia/react-env";
import { FacebookProvider, Share } from "react-facebook";

import { getUrl }  from "../../utils"

const FacebookShare = ({metaData : { title = '', url = getUrl() } = {}, ...props}) => {


  const { clevertap } = useContext(TrackingContext);
  // Fix this
  const ctFacebookShareTrack = () => {
    const share_data = {
      "Shared Item": title,
      "Shared Url": url,
      "Network": "Facebook",
    }

    clevertap.event.push( 'Social Share', share_data );
  }


  return (
    <>
      <FacebookProvider appId={env("FACEBOOK_API_KEY")}>
        <Share href={url}>
          {({ handleClick, loading }) => (
            <Icon
              onClick={(e) => { ctFacebookShareTrack(); handleClick(e) } }
              name="facebook"
              fill="#4D4D4F"
              width={25}
              height={25}
              viewBox="0 0 1792 1792"
              className="facebook-icon fb-share-button"
            />
          )}
        </Share>
      </FacebookProvider>
    </>
  );
};

export default FacebookShare;
