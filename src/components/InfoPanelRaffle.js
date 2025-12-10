import React, { useState } from "react";

import SizeCollapse from "./SizeCollapse";
import SizePanelHeader from "./SizePanelHeader";
import SizePanelScroll from "./SizePanelScroll";

const InfoPanelRaffle = ({ name, date = {}, price, ...props }) => {

  const [infoPanelOpen, setInfoPanelOpen] = useState(false);

  return (
    <div className={`info-panel ${infoPanelOpen && "open"}`}>
      <div className="hc-desktop-hide">
        <span className="h3">{name}</span>
      </div>

      <div className="info-panel__card-wrapper">
        <div
          className="info-panel__card cta-card cta-card--small info-panel__card-total"
          onClick={() => {
            infoPanelOpen ? setInfoPanelOpen(false) : setInfoPanelOpen(true);
          }}
        >
          <SizeCollapse {...props} />
          <SizePanelHeader title='Raffle' price={price} />
        </div>
        <SizePanelScroll {...props} />
      </div>
    </div>
  );
};

export default InfoPanelRaffle;
