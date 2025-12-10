import React, { useContext, useEffect, Fragment } from 'react';
import ThemeContext from '../context/Theme';
import LazyLoad , { forceCheck } from "react-lazyload";

const commonAttributes = [
  'fallback', 'heights', 'layout', 'media', 'noloading', 'on', 'placeholder',
  'sizes', 'width', 'height',
];

const imgAttributes = [
  ...commonAttributes,
  'src', 'srcset', 'sizes', 'alt', 'attribution',
];



const getAmpProps = (props = {}, ampProps = {}) => Object.assign(
  {}, ...Object.keys(props).filter(attr => imgAttributes.includes(attr))
    .map(attr => ({ [attr]: props[attr] })), ampProps);

const Image = ({ ampProps = {}, alt, lazyload = true, forceCheckActive = false,  ...props }) => {
  const { amp } = useContext(ThemeContext);

   useEffect(() => {
    forceCheckActive && forceCheck();
   });



  const ConditionalLazyLoad = lazyload ? LazyLoad : Fragment ;

  return amp ? (
    <amp-img {...getAmpProps(props, ampProps)} />
  ) : (
    <ConditionalLazyLoad offset={400}>
      <img alt={alt} {...props} />
    </ConditionalLazyLoad>
  );
};

export default Image;
