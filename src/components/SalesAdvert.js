import React from "react";
import ExternalLink from "./ExternalLink";
import ResponsiveImage from "./ResponsiveImage";

const SalesAdvert = ({
  url,
  url_small,
  affiliate = {},
  advertUrl,
  voucher_code
}) => {
  return (
    <ExternalLink affiliate={affiliate} url={advertUrl}>
      <div className="slide-img">

        <ResponsiveImage
          alt={affiliate.name}
          url={url}
          url_small={url_small}
          responsiveness="smallOnDesktop"
        />

      </div>
    </ExternalLink>
  );
};

export default SalesAdvert;
