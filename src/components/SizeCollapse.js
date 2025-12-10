import React from "react";
// import ProfileContext from "../context/ProfileContext";



const SizeCollapse = ({ infoPanelOpen }) => {
  // const {
  //   profile: { shoe_size }
  // } = useContext(ProfileContext);

  // const userSize = Number(shoe_size);


  return (
    <div className="size-collapse">
      {/* {userSize ? userSize : ""} */}
      <button
        style={{ marginTop: "-20px", cursor: "pointer" }}
        className={`view-more animated wiggle view-more-affiliates cta-card__btn btn btn--medium btn--${infoPanelOpen ||
          `available`}`}
      >
        {infoPanelOpen ?   `Close` : `View`}
      </button>
    </div>
  );
};

export default SizeCollapse
