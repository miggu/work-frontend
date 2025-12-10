import React from "react";
import Icon from "./Icon";

const Reminder = ({ reminded, ...props}) => {
  return (
    <Icon
      className="reminder-icon"
      name="reminder"
      fill={reminded ? "#4D4D4F" : "transparent"}
      width={25}
      height={22}
      viewBox="0 0 30 30"
      {...props}
    />
  );
};

export default Reminder;
