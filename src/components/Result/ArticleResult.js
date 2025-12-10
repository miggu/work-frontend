import React, {useContext} from 'react';
import { Link } from "react-router-dom";
import Elipsis from "../Elipsis";
import Badge from "../Badge";
import TrackingContext from '../../context/Tracking';

import UserInteraction from "../UserInteraction"
import moment from "moment";

import { extractFirstParagraphFromContent} from "../../utils";

import ResponsiveImage from "../ResponsiveImage"

const ArticleResult = ({
  insightsFields = {},
  name,
  slug,
  badge,
  images: {
    featured: {
      url: featuredUrl, url_medium: featuredUrlMedium, url_small: featuredUrlSmall
    } = {},
  } = {},
  content = [],
  objectID,
  author: { slug: authorSlug, name: authorName } = {},
  excerpt,
  date: { published } = {},
  showExcerpt = true,
  showUserInteraction = false,
  headerAs = "h3",
  ...props
}) => {

  const image =
    featuredUrl ? (

      <ResponsiveImage
        responsiveness="smallOnDesktop"
        alt={name}
        url={featuredUrl}
        url_medium={featuredUrlMedium}
        url_small={featuredUrlSmall}
        className="cta-card__news-image"
        ampProps={{ width: 400, height: 225, layout: "responsive" }} />

    ) : (
      ""
    );

  const { searchInsights } = useContext(TrackingContext);

  const link = { pathname: `/news/${slug}/`, state: { props, insightsFields } };

  const algoliaClickTrack = e => {

    if( insightsFields.queryID )
    {
      searchInsights('clickedObjectIDsAfterSearch', {
        ...insightsFields,
        eventName: 'news_clicked_on_search'
      });
    }
    else
    {
      searchInsights('clickedObjectIDs', {
        ...insightsFields,
        eventName: 'news_clicked'
      });
    }

  }

  return (
    <article
      className="card card--article card--news"
      aria-labelledby={`aria-news-title--${objectID}`}
      aria-describedby={`aria-news-desc--${objectID}`}
    >
      <Link
        className="card__image-link card__image-link--news"
        to={link}
        onClick={algoliaClickTrack}
      >
        {badge && <Badge badge={badge} wrapperClass="news" />}
        {image}
      </Link>

      <section className="card__content card__content--news">
        <header>
          <Link
            to={link}
            onClick={algoliaClickTrack}
            >
            <h3
              className={`card__header ${headerAs}`}
              id={`aria-news-title--${objectID}`}
            >
              {name}
            </h3>
          </Link>
        </header>
        {showExcerpt && (
          <p className="card__description">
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
        )}

        <p className="card__description" id={`aria-news-desc--${objectID}`} />

        <p className="card__date">
          {published && moment(published * 1000).fromNow()}
          {authorSlug && (
            <>
              {" · "}
              <Link to={`/news/author/${authorSlug}/`}>{authorName}</Link>
            </>
          )}
        </p>
      </section>
      {showUserInteraction && (
        <UserInteraction
          wrapperClass="post__user-interaction"
          {...props}
        />
      )}
    </article>
  );
};

export default ArticleResult;
