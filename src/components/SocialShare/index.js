import React, { useState } from "react";
import Icon from "../Icon";

import TwitterShare from "./TwitterShare";
import FacebookShare from "./FacebookShare";

const SocialShare = ({ ...props }) => {
  const [active, setActive] = useState(false);
  const [init, setInit] = useState(false);

  return (
    <>
      <Icon
        name="share"
        width={25}
        height={25}
        fill={active ? "#4D4D4F" : "transparent"}
        viewBox="0 0 24 24"
        onClick={() => {
          setActive(!active);
          setInit(true);
        }}
        className={`share-icon ${!init ? "" : "init"} ${ active ? "runleft" : ""}`}
      />
      <div
        className={`social-share__box ${!init ? "" : "init"} ${
          active ? "reveal" : ""
        }`}
      >
        <FacebookShare {...props} />
        <TwitterShare {...props} />
      </div>
    </>
  );
};

export default SocialShare;
