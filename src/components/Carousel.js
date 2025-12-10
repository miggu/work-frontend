import React, { useEffect, useRef, useContext } from 'react';
import Slider from "react-slick";
import Slide from "./Slide";
import ThemeContext from '../context/Theme';

import AmpCarousel from "./AMP/Carousel.js";

// Slight bug here with two instances of slick slider on the homepage - something to do with it finding gallery and posts.

import {
  AngleRightIcon,
  AngleLeftIcon,
  FatAngleRightIcon,
  FatAngleLeftIcon
} from "./Slide/Icons";

const Carousel = ({
  ampProps = {},
  className,
  data = [],
  padding = "14px",
  slickGoToIndex = 0,
  slidesToShow = 1,
  slidesToScroll = 1,
  centerMode = true,
  arrows = false,
  breakpoint = 992,
  responsiveness = '',
  slideComponent : SlideComponent = Slide,
  mobile: {
    slidesToShow: slidesToShowMobile = 1,
    slidesToScroll: slidesToScrollMobile = 1,
    arrows: arrowsMobile = false,
    dots: dotsMobile = true,
  } = {},
  ...props
}) => {
  const responsive = [
    {
      breakpoint: breakpoint,
      settings: {
        slidesToShow: slidesToShowMobile,
        slidesToScroll: slidesToScrollMobile,
        centerMode: centerMode,
        centerPadding: padding,
        arrows: arrowsMobile,
        dots: dotsMobile,
        draggable: true,
        nextArrow: (<AngleRightIcon />),
        prevArrow: (<AngleLeftIcon />),
      }
    }
  ];

  const settings = {
    dots: false,
    infinite: false,
    arrows: arrows,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: slidesToScroll,
    initialSlide: 0,
    responsive: responsive,
    draggable: false,
    nextArrow: (<FatAngleRightIcon />),
    prevArrow: (<FatAngleLeftIcon />),
    ...props
  };

  const containerRef = useRef();

  useEffect(() => {
    const container = containerRef.current;

    let clientX, firstClientX;

    const touchStart = e => {
      firstClientX = (e.touches[0].clientX);
    };

    const preventTouch = e => {
      const minValue = 30; // threshold
      clientX = (e.touches[0].clientX - firstClientX);

      // Vertical scrolling does not work when you start swiping horizontally.
      if (Math.abs(clientX) > minValue) {
        e.preventDefault();
        e.returnValue = false;
        return false;
      }
    };

    if (container) {
      container.addEventListener("touchstart", touchStart);
      container.addEventListener("touchmove", preventTouch, {
        passive: false
      });
    }

    return () => {
      if (container) {
        container.removeEventListener("touchstart", touchStart);
        container.removeEventListener("touchmove", preventTouch, {
          passive: false
        });
      }
    };
  }, [] );

  const slickSliderRef = useRef();

  useEffect(() => {
    const slickSlider = slickSliderRef.current;
    if (slickSlider) slickSlider.slickGoTo(slickGoToIndex);
  }, [slickGoToIndex]);


  const carouselAttributes = [
    'fallback', 'heights', 'layout', 'media', 'noloading', 'on', 'placeholder',
    'sizes', 'width', 'height', 'type',
  ];

  const getAmpProps = (props = {}, ampProps = {}) => Object.assign(
    {}, ...Object.keys(props).filter(attr => carouselAttributes.includes(attr))
      .map(attr => ({ [attr]: props[attr] })), ampProps);

  const { amp } = useContext(ThemeContext);

  return amp ? (
    <AmpCarousel {...getAmpProps(props, ampProps)}>
      {data.map((hit, key) => (
        <SlideComponent key={key} {...hit} />
      ))}
    </AmpCarousel>
  ) : (
    <div className={className} ref={containerRef}>
      {data.length > 0 && (
        <Slider {...settings} ref={slickSliderRef}>
          {data.map((hit, key) => (
            <SlideComponent key={key} {...hit} responsiveness={responsiveness} />
          ))}
        </Slider>
      )}
    </div>
  );
};

export default Carousel;
