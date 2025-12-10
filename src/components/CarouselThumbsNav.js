import React, { useContext } from 'react';
import Slider from "react-slick";
import ResponsiveImage from './ResponsiveImage';
import ThemeContext from '../context/Theme';
// import AmpCarousel from "./AMP/Carousel.js";

const CarouselThumbsNav = ({
  ampProps = {},
  index = 0,
  gallery =[],
  numberToShow,
  setSlickGoToIndex,
  url: imgLarge = '',
  ...props

}) => {

  const showCoverSlide = numberToShow => {

    if( numberToShow !== undefined && numberToShow !== 'no-cover' )
    {
      return (numberToShow - 4)
    }
    else
    {
      return false
    }

  }

  const settings = {
    slidesToShow: 4,
    slidesToScroll: 4,
    infinite: false,
    arrows: true,
  };

  const thumbs = gallery.map(({ video_url, item_type, url, url_thumb, ...props }, i) => (
    <div
      key={i}
      className="carousel__thumb"
      onClick={() => {
        setSlickGoToIndex && setSlickGoToIndex(i);
      }}
    >
      {item_type === "image" && <ResponsiveImage url={url_thumb || url} priority={["url_thumb"]} />}
      {item_type === "video-upload" && (
        <video
          src={video_url}
          playsinline=""
          loop=""
          autoplay=""
          muted
        />
      )}
    </div>
  ));

  // const ampThumbs = gallery.map(({ item_type, ...props }, i) => (
  //    <ResponsiveImage {...props} key={i} />
  // ));


  // const carouselAttributes = [
  //   'fallback', 'heights', 'layout', 'media', 'noloading', 'on', 'placeholder',
  //   'sizes', 'width', 'height', 'type',
  // ];

  // const getAmpProps = (props = {}, ampProps = {}) => Object.assign(
  //   {}, ...Object.keys(props).filter(attr => carouselAttributes.includes(attr))
  //     .map(attr => ({ [attr]: props[attr] })), ampProps);

  const { amp } = useContext(ThemeContext);

  return amp || gallery.length < 2 ? (
    ''
  ) : (
    <div className="carousel__thumbs-nav">

      <div className={ numberToShow > 5 ? `carousel__thumbs-nav-inner` : `carousel__thumbs-nav-inner carousel__thumbs-nav-noslide` } >

      { numberToShow > 5 ? (
        <Slider {...settings}>
          {thumbs}
        </Slider>
      ) : (
        <>
        {thumbs}
        </>
      ) }

      </div>

    {showCoverSlide(numberToShow) && (
      <>
        <div className="carousel__thumb-more">
          <span>Show {showCoverSlide(numberToShow)} less</span>
        </div>
        <div className="carousel__thumb-less">
          <span>Show {showCoverSlide(numberToShow)} more</span>
        </div>
      </>
    )}

    </div>
  );
}



export default CarouselThumbsNav;
