import React from "react";
import { Link } from "react-router-dom";
import Elipsis from "../Elipsis";
import Badge from "../Badge";
import ResponsiveImage from "../ResponsiveImage";
import moment from "moment";

import UserInteraction from "../UserInteraction";
import { extractFirstParagraphFromContent} from "../../utils";

const raffleBadgeLayout = {
  text: "raffle",
  colour: "#2F2F33",
  primary: "#f5f542",
  secondary: "#ff3a3a"
};

const RaffleResult = ({
  insightsFields = {},
  name,
  slug,
  badge,
  content = [],
  images: {
    featured: {
      url: featuredUrl, url_medium: featuredUrlMedium, url_small: featuredUrlSmall
    } = {},
  } = {},
  objectID,
  excerpt,
  date: { published } = {},
  showUserInteraction = true,
  headerAs = "h3",
  ...props
}) => {
  const image = featuredUrl ? (

    <ResponsiveImage
      responsiveness="smallOnDesktop"
      alt={name}
      url={featuredUrl}
      url_medium={featuredUrlMedium}
      url_small={featuredUrlSmall}
      className="cta-card__raffle-image" />

  ) : (
    ""
  );

  const link = { pathname: `/raffles/${slug}/`, state: { props, insightsFields } };

  return (
    <article
      className="card card--article card--raffle"
      aria-labelledby="aria-news-title--raffle"
      aria-describedby="aria-news-desc--raffle"
    >
      <Link
        className="card__image-link card__image-link--raffle"
        to={link}
      >
        <Badge badge={badge || raffleBadgeLayout} wrapperClass="raffle" />
        {image}
      </Link>

      <section className="card__content card__content--raffle">
        <header style={{position: 'relative'}}>
          <Link to={link}>
            <h3
              className={`card__header ${headerAs}`}
              id={`aria-raffle-title--${objectID}`}
            >
              {name}
            </h3>
          </Link>
          {showUserInteraction && (
            <UserInteraction
              wrapperClass="post__user-interaction"
              {...props}
            />
          )}
        </header>
        <p className="card__description" id="aria-news-desc--raffle">
          {excerpt ? (
            <Elipsis wordlimit="35" paragraph={excerpt.slice(0, 160)} />
          ) : content ? (
            <Elipsis
              wordlimit="35"
              paragraph={extractFirstParagraphFromContent(content).slice(
                0,
                160
              )}
            />
          ) : (
            ""
          )}
        </p>
        <p className="card__date">
          {published && moment(published * 1000).fromNow()}
        </p>
      </section>
    </article>
  );
};

export default RaffleResult;
