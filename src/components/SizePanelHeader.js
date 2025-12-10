import React from "react";

const SizePanelHeader = ({
  title = "",
  price: { regular, currency = "GBP" } = {}
}) => {
  const price =
    regular !== 0 &&
    regular !== undefined &&
    Number(regular).toLocaleString(undefined, { style: "currency", currency });

  return (
    <>
      <div className="size-where">
        <h2 className="dd-text h3">{title}</h2>
        <span className="text--small text--light-gray"></span>
      </div>
      <div className="size-price hc-tac">
        {price && (
          <>
            {" "}
            <span className="text--small text--light-gray">From: </span>
            <span className="dd-price">{price}</span>
          </>
        )}
      </div>
    </>
  );
};

export default SizePanelHeader;
