import React, { useState } from "react";

import SizeCollapse from "./SizeCollapse";
import SizePanelHeader from "./SizePanelHeader";
import SizePanelScroll from "./SizePanelScroll";

const InfoPanelProduct = ({
  sub_brand,
  product_id,
  brand,
  name,
  price,
  stock_status,
  date = {},
  ...props
}) => {

  const [infoPanelOpen, setInfoPanelOpen] = useState(false);

  return (
    <div className={`info-panel ${infoPanelOpen && "open"}`}>

      <div className="info-panel__card-wrapper">
        <div
          className="info-panel__card cta-card cta-card--small info-panel__card-total"
          onClick={() => {
            infoPanelOpen ? setInfoPanelOpen(false) : setInfoPanelOpen(true);
          }}
        >
          <SizeCollapse infoPanelOpen={infoPanelOpen} />
          <SizePanelHeader title="Where to buy" price={price} />
        </div>
        <SizePanelScroll
          product_id={product_id}
          sub_brand={sub_brand}
          brand={brand}
          stock_status={stock_status}
          product_name={name}
          price={price}
          type="product"
          {...props}
        />
      </div>
    </div>
  );
};

export default InfoPanelProduct;
