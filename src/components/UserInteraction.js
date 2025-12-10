import React, { useContext, useState } from 'react';
import { useHistory } from 'react-router-dom';
import Promise from 'bluebird';
import ProfileContext from "../context/ProfileContext";
import TrackingContext from '../context/Tracking';

import SocialShare from "./SocialShare/"
import Like from "./Like";
import Reminder from "./Reminder";

const useInteraction = (
  type, id, defaultValue = false, handleError = () => {},
) => {
  const { sendInteraction, deleteItem } = useContext(ProfileContext);
  const [state, setState] = useState(defaultValue);
  return [state, () => Promise.resolve(state ? deleteItem : sendInteraction)
          .then(f => f(id, type))
          .tap(() => setState(!state))
          .catch(handleError)];
};

const UserInteraction = ({ wrapperClass, objectID , type, showSocialShare=true,  pastRaffle = false, ...props }) => {
  const { collections } = useContext(ProfileContext);
  const { like: likes = [], reminder: reminders = [] } = collections;

  const history = useHistory();
  const handleError = () => history.push('/login');

  const [liked, toggleLike] = useInteraction(
    'like', objectID, likes.includes(objectID), handleError);
  const [reminded, toggleReminder] = useInteraction(
    'reminder', objectID, reminders.includes(objectID), handleError);

  const { clevertap } = useContext(TrackingContext);
  // Fix this
  const ctReminderTrack = () => {
    const reminder_data = {
      "Item Id": objectID,
      "Reminded": !reminded
    }

    clevertap.event.push( 'Reminder', reminder_data );
  }

  return (
    <div className="user-interaction">
      {type === "article" && showSocialShare && <SocialShare {...props} />}
      {(type !== "article" && !pastRaffle) && (
        <Reminder
          reminded={reminded}
          onClick={(e) => { ctReminderTrack(); toggleReminder(e) } }
        />
      )}
      <Like liked={liked} objectID={objectID} onClick={toggleLike} />
    </div>
  );
};

export default UserInteraction;
