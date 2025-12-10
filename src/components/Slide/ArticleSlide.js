import React, { useContext } from "react";
import Elipsis from "../../components/Elipsis";
import { Link } from "react-router-dom";
import UserInteraction from "../UserInteraction";
import ResponsiveImage from "../ResponsiveImage";
import TrackingContext from '../../context/Tracking';

import Badge from "../Badge";

import { extractFirstParagraphFromContent } from "../../utils"

const ArticleSlide = ({
  showUserInteraction = true,
  insightsFields = {},
  responsiveness,
  ...props
}) => {
  const {
    badge,
    slug,
    content = [],
    name,
    excerpt = '',
    images: {
      featured: {
        url= '',
        url_medium = '',
      } = {},
    } = {},
  } = props;

  const firstParagraph = extractFirstParagraphFromContent(content);

  const { searchInsights } = useContext(TrackingContext);

  const link = { pathname: `/news/${slug}/`, state: { hit: props, insightsFields } };

  const algoliaClickTrack = () => searchInsights('clickedObjectIDsAfterSearch', {
    ...insightsFields,
    eventName: 'news_clicked',
  });

  return (
    <div className="slide-container slide-container--article">
      <Link
        to={link}
        onClick={algoliaClickTrack}
        >
        <div className="slide-img">
          <ResponsiveImage
            url={url}
            url_medium={url}
            url_small={url_medium}
            priority={["url_medium"]}
            responsiveness={responsiveness}
            />

          {badge && <Badge badge={badge} wrapperClass="news" />}
        </div>
      </Link>

      <div className="slide-content">
        <h3 className="h2 slide-heading">
          <Link
            to={link}
            onClick={algoliaClickTrack}
            >{name}</Link>
        </h3>

        <div className="slide-text">
          <div>
            <div className="text--light">
              {excerpt ? (
                <Elipsis wordlimit="35" paragraph={excerpt.slice(0, 160)} />
              ) : firstParagraph ? (
                <Elipsis wordlimit="39" paragraph={firstParagraph.slice(0, 160)} />
              ) : (
                ""
              )}
            </div>
          </div>
          <div className="slide-actions">
            <UserInteraction
              wrapperClass="post__user-interaction"
              {...props}
            />
          </div>
        </div>
      </div>
    </div>
  );};

export default ArticleSlide;
