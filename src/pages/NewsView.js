import React, { useContext, useEffect } from "react";
import moment from 'moment';
import Hits from "../components/Hits";
import IfHits from "../components/IfHits";
import Result from "../components/Result";

//import ThemeContext from '../context/Theme';

import { Configure } from "react-instantsearch-dom";
import InstantSearch, { Index, useIndexName } from '../components/InstantSearch';
import SingleHit from "../components/SingleHit";
import ProfileContext from "../context/ProfileContext";
import TrackingContext from '../context/Tracking';

import LatestNews from "../components/LatestNews";


import PageBuilder from "../components/PageBuilder";
import NewsIntro from "../components/NewsIntro";
import NewsFeaturedArea from "../components/NewsFeaturedArea";
import Breadcrumb from "../components/Breadcrumb";
import Meta from "../components/Meta";


import useClevertapEvent from '../hooks/useClevertapEvent';
import useLocationFields from '../hooks/useLocationFields';

import {
  extractFirstParagraphFromContent,
  reduceTextByNumOfChars,
  getUrl, getCdnUrl,
} from "../utils";

const makeOptions = ({ id, slug }) => ({
  filters: (slug ? `slug:${slug}` : `objectID:${id}`) + " AND type:article",
  hitsPerPage: 1,
  clickAnalytics: true
});

const newsOptions = {
  filters: "type:article",
  hitsPerPage: 3,
  clickAnalytics: true
};

const NewsView = ({ match: { params }, location }) => {
  const { hit, insightsFields } = useLocationFields(["hit"]);

const articleFound = ({
    allSearchResults: { article: { nbHits: articleHits } = {} } = {}
  }) => hit || articleHits === 1;

  return (
    <>
      {hit ? (
        <>
          <InstantSearch>
            <Index indexId="article">
              <Configure {...makeOptions(params)} />
              <NewsContent {...hit} hit={hit} location={location} insightsFields={insightsFields} />
            </Index>
            <Index indexId="latestNews">
              <Configure {...newsOptions} />
              <IfHits condition={articleFound}>
                <LatestNews>
                  <Hits
                    hitComponent={Result}
                    hitProps={{ showExcerpt: false }}
                  />
                </LatestNews>
              </IfHits>
            </Index>
          </InstantSearch>
        </>
      ) : (
        <InstantSearch>
          <Index indexId="article">
            <Configure {...makeOptions(params)} />
            <SingleHit
              hitComponent={NewsContent}
              hitProps={{ location, insightsFields }}
            />
          </Index>
          <Index indexId="latestNews">
              <Configure {...newsOptions} />
            <IfHits condition={articleFound}>
              <LatestNews>
                <Hits hitComponent={Result} hitProps={{ showExcerpt: false }} />
              </LatestNews>
            </IfHits>
          </Index>
        </InstantSearch>
      )}
    </>
  );
};

const NewsContent = ({
  objectID,
  tracking_id,
  name,
  content = [],
  excerpt,
  badge,
  images: {
    featured: {
      alt: featuredAlt,
      url: featuredUrl,
      url_medium: featuredUrlMedium,
      url_small: featuredUrlSmall,
      url_thumb: thumbnail,
      caption,
    } = {},
  } = {},
  featured_video: {
    title: featuredVideoTitle,
    thumbnail: featuredVideoThumbnail,
    description: featuredVideoDescription
  } = {},
  featured_video,
  content: { html } = {},
  date: { modified = 0, published = 0 } = {},
  author: { name: author_name } = {},
  slug,
  hit = {},
  seo = {},
  insightsFields = {},
  ...props
}) => {
  const news_data = {
    Headline: name,
    "Published Date": moment.utc(published * 1000).format(),
    Author: author_name,
    "News Id": tracking_id,
  };

  useClevertapEvent("News", news_data);

  const description =
    excerpt ||
    reduceTextByNumOfChars(extractFirstParagraphFromContent(content), 250);

  //const { amp } = useContext(ThemeContext);

  const { handleRecentlyViewed } = useContext(ProfileContext);
  const { searchInsights } = useContext(TrackingContext);

  const schema_org = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": getUrl(`/news/${slug}/`),
    },
    dateModified: moment.utc(modified * 1000).format(),
    datePublished: moment.utc(published * 1000).format(),
    headline: name,
    image: {
      "@type": "ImageObject",
      url: featuredUrl,
      width: "1080",
      height: "675",
    },
    video: {
      description: featuredVideoDescription,
      name: featuredVideoTitle,
      thumbnailUrl: featuredVideoThumbnail,
      uploadDate: moment.utc(published * 1000).format()
    },
    author: {
      "@type": "Person",
      name: author_name,
    },
    publisher: {
      "@type": "Organization",
      name: "The Sole Supplier",
      logo: {
        "@type": "ImageObject",
        url: getCdnUrl("/2019/10/thesolesupplier-logo.png"),
        width: "150",
        height: "121",
      },
    },
    description,
  };

  useEffect(() => {
    handleRecentlyViewed(objectID);
  }, [handleRecentlyViewed, objectID]);

  const indexName = useIndexName("main");
  const { queryID } = insightsFields;

  useEffect(() => {
    if (!queryID)
      searchInsights("viewedObjectIDs", {
        index: indexName,
        objectIDs: [objectID],
        eventName: "news_viewed",
      });
  }, [objectID, queryID, indexName, searchInsights]);

  const metaData = {
    title: `${name} | The Sole Supplier`,
    description,
    thumbnail,
    schema_org,
    url: getUrl(`/news/${slug}/`),
    amp_url: getUrl(`/news/${slug}/amp/`),
    ...seo,
  };

  const breadcrumbItems = [
    { pathname: "/news/", name: "News" },
    {
      pathname: `/news/${slug}/`,
      name,
    },
  ];

  return (
    <>
      <Meta {...metaData} />
      <section className="site-container less-padding-top less-padding-bottom">
        <Breadcrumb items={breadcrumbItems} />
      </section>
      <article className="site-article">
        <NewsFeaturedArea
          featuredAlt={featuredAlt}
          featuredUrl={featuredUrl}
          featuredUrlMedium={featuredUrlMedium}
          featuredUrlSmall={featuredUrlSmall}
          caption={caption}
          featured_video={featured_video}
        />
      </article>
      <article className="site-article">
        <section className="site-container site-container--post">
          <NewsIntro {...hit} metaData={metaData} caption={caption} />
          <article className="page-builder">
            <PageBuilder {...hit} />
          </article>
          {html && <div>legacy</div>}
        </section>
      </article>
    </>
  );
};

export default NewsView;
