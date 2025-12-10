import React, { Fragment } from 'react';
import ProductSlide from './ProductSlide'
import ArticleSlide from './ArticleSlide'
import RaffleSlide from './RaffleSlide'
import BrandSlide from './BrandSlide'
import ImageSlide from './ImageSlide';
import VideoSlide from './VideoSlide';

const Slide = ({ type, item_type, ...props }) =>
  type === "product" ? (
    <ProductSlide {...props} />
  ) : type === "article" ? (
    <ArticleSlide {...props} />
  ) : type === "raffle" ? (
    <RaffleSlide {...props} />
  ) : type === "sub-brand" ? (
    <BrandSlide {...props} />
  ) : type === "collection" ? (
    <BrandSlide {...props} />
  ) : item_type === "image" ? (
    <ImageSlide {...props} />
  ) : item_type === "video-upload" ? (
    <VideoSlide {...props} />
  ) : (
    <Fragment />
  );

export default Slide;
