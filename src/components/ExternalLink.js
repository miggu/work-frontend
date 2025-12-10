import React, { useContext } from "react";
import ProfileContext from "../context/ProfileContext";
import TrackingContext from '../context/Tracking';
import useLocationFields from "../hooks/useLocationFields";

import { useIndexName } from '../components/InstantSearch';


// Examples
// https://prf.hn/click/camref:1011l4KK8/pubref:ts:tss2_uid:38851864-D09F-47F3-9AD7-E424B3666A5C
// _pid:product:maison-margiela-replica-white-s57ws0236p1897101
// _rid:Mr%20Porter_bp:0/destination:https://www.mrporter.com/en-gb/mens/product/maison_margiela/replica-suede-and-leather-sneakers/1193576

const ExternalLink = ({
  url, button_position: bp = -1,
  affiliate = {},
  tracking="",
  wrapperClass ="",
  nofollow,
  target="_blank",
  tracking_id="",
  children,
  text,
  type,
  searchObjectID,
  postID,
  affiliateid,
  onClick: externalOnClick = () => {},
  campaign_id,
  ...props
}) => {

  const indexName = useIndexName('main');

  const { searchInsights, userToken } = useContext(TrackingContext);
  const { insightsFields = {} } = useLocationFields();
  const { loggedInStatus } = useContext(ProfileContext);

  const l = loggedInStatus ? '1' : '0';

 // const uid = 'REPLACE_UID';
  const pid = tracking_id;
  const rid = affiliate.name ;

  let clickref = `ts:tss2_uid:${userToken}_pid:${pid}_rid:${rid}_bp:${bp}_l:${l}`;
  clickref = campaign_id ? `${clickref}_cmp:${campaign_id}` : clickref;

  const newLink = tracking.replace('{clickref}', clickref).replace('{pageurl}', url)

  const algoliaClickTrack = ({ objectID = '' } = {}) => {
    const { queryID, index = indexName } = insightsFields;

    if ( affiliateid && postID ) {
      searchObjectID = postID
      objectID = affiliateid;
    };

    if (objectID && queryID)
    {
      searchInsights('convertedObjectIDsAfterSearch', {
        queryID, index,
        eventName: 'affiliate_clicked',
        objectIDs: [objectID, searchObjectID]
      });
    }
    else if (objectID)
    {
      searchInsights('convertedObjectIDs', {
        index,
        eventName: 'affiliate_clicked',
        objectIDs: [objectID, searchObjectID]
      });
    }
  }

  const onClick = e => {
    algoliaClickTrack(affiliate);
    externalOnClick(e);
  };

  return (
    <a
      className={wrapperClass}
      href={newLink || url}
      target={target}
      onClick={onClick}
      {...props}
      >
      {children}
    </a>
  );
};

export default ExternalLink;
