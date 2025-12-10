import React from "react";

import Paragraphs from "./Paragraphs";
import Quote from "./Quote";
import Header from "./Header";
import StandOut from "./Standout";
import List from "./List";
import Vimeo from "./Vimeo";
import FacebookVideo from "./FacebookVideo";
import Listicle from "./Listicle";
import ImageFullBleed from "./ImageFullBleed";
import ImageStandard from "./ImageStandard";
import YouTube from "./YouTube";
import FacebookPost from "./FacebookPost";
import TwitterPost from "./TwitterPost";
import InstagramPost from "./InstagramPost";
import Gallery from './Gallery';
import ComponentPopStyles from "./ComponentPopStyles";
import LatestDrops from "./LatestDrops"


import LegacyHTML from './LegacyHTML'

const componentsByType = {
  paragraphs: Paragraphs,
  header: Header,
  quote: Quote,
  standout: StandOut,
  listicle: Listicle,
  list: List,
  "image-fullbleed": ImageFullBleed,
  "image-standard": ImageStandard,
  "video-youtube": YouTube,
  "video-vimeo": Vimeo,
  "video-facebook": FacebookVideo,
  "embed-facebook": FacebookPost,
  "embed-instagram": InstagramPost,
  "embed-twitter": TwitterPost,
  "popular-styles-carousel": ComponentPopStyles,
  "latest-drops-carousel": LatestDrops,
  html: LegacyHTML,
  product_block: Listicle,
  gallery: Gallery
};

const getSection = parentProps => ({ type, ...props }, key) => {
  const Component = componentsByType[type];
  return (<Component key={key} index={key} parentProps={parentProps} {...props} />);
};

const PageBuilder = ({ content = [], ...parentProps }) => content
      .filter(({ type }) => type in componentsByType)
      .map(getSection(parentProps));

export default PageBuilder;
