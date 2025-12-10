import React from 'react';
import Elipsis from "../../components/Elipsis";
import { Link } from "react-router-dom";
import moment from "moment";
import UserInteraction from "../UserInteraction";

import ResponsiveImage from "../ResponsiveImage";

import { extractFirstParagraphFromContent } from "../../utils"

const RaffleSlide = ({
  insightsFields = {},
  ...props }) => {
  const {
    slug,
    content = [],
    price: { currency = "GBP", regular = 0 } = {},
    name,
    images: {
      featured: {
      alt: featuredAlt, url_medium: featuredUrl, url_small: featuredUrlSmall
      } = {}
    } = {},
    date: { close } = {},
  } = props;

  const firstParagraph = extractFirstParagraphFromContent(content);

  const link = { pathname: `/raffles/${slug}/`, state: { hit: props, insightsFields } };

  return (
    <div className="slide-container slide-container--raffle">
      <Link to={link}>
        <div className="slide-img">

          <ResponsiveImage
            alt={featuredAlt}
            url={featuredUrl}
            url_small={featuredUrlSmall}
            responsiveness="smallOnDesktop"
            priority={["url_medium"]} />

        </div>
      </Link>

      <div className="slide-content">
        <h3 className="h2 slide-heading">
          <Link to={link}>{name}</Link>
        </h3>
        <div className="slide-text">
          <div>
            <div className="text--light">
              <Elipsis paragraph={firstParagraph} />
            </div>
          </div>
        </div>

        <div className="slide-extras">
          <div>
            <span className="text--heavy">
              {Number(regular).toLocaleString(undefined, {
                style: "currency", currency,
              })}
            </span>{" "}
            &bull;{" "}
            <span className="text--light-gray">
              Closes {moment(close * 1000).format("D MMM ha")}
            </span>
          </div>
          <div className="slide-actions">
            <UserInteraction wrapperClass="post__user-interaction" {...props} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RaffleSlide;
