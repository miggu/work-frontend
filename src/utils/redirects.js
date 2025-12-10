import React from 'react';
import { Redirect } from 'react-router-dom';
import qs from 'qs';

const getLegacyAuthorRedirects = () => [
  { from: '/news/author/', to: '/news/' },
  { from: '/news/author/adamc/', to: '/news/author/adam-cheung/' },
  { from: '/news/author/chrism/', to: '/news/author/chris/' },
  { from: '/news/author/christianh/', to: '/news/author/christian/' },
  { from: '/news/author/Dantimcke/', to: '/news/author/dan/' },
  { from: '/news/author/georges/', to: '/news/author/george/' },
  { from: '/news/author/kathryni/', to: '/news/author/kathryn-ingate/' },
  { from: '/news/author/milesd/', to: '/news/author/miles-denton/' },
  { from: '/news/author/paigefrench/', to: '/news/author/paige-french/' },
  { from: '/news/author/teganp/', to: '/news/author/tegan/' },
  { from: '/our-authors/', to: '/news/' },
].map(({ from, ...props }) => <Redirect exact from={from} {...props} key={from} />);

const getLegacyHubRedirects = () => [
  { from: '/adverts/', to: '/release-dates/' },
  { from: '/adverts/:slug/', to: '/release-dates/' },
  { from: '/black-friday/', to: '/release-dates/' },
  { from: '/black-friday-hub/', to: '/release-dates/' },
  { from: '/black-friday-releases/', to: '/release-dates/' },
  { from: '/football/', to: '/release-dates/' },
  { from: '/grimeline/', to: '/release-dates/' },
  { from: '/january-sales-archive/', to: '/release-dates/' },
  { from: '/january-sales-hub/', to: '/release-dates/' },
  { from: '/january-sales-listing/', to: '/release-dates/' },
  { from: '/predator-hub/', to: '/release-dates/' },
  { from: '/new-sole-supplier-website-open-beta/', to: '/' },
].map(({ from, ...props }) => <Redirect exact from={from} {...props} key={from} />);

const getLegacyBrandRedirects = () => [
  { from: '/release-dates/adidas/i-5923/', to: '/release-dates/adidas/i-5923-iniki-runner/' },
  { from: '/release-dates/puma/puma-thunder/', to: '/release-dates/puma/thunder/' },
  { from: '/release-dates/puma/puma-rider/', to: '/release-dates/puma/rider/' },
  { from: '/release-dates/vans-vault/', to: '/release-dates/vans/vault/' },
  { from: '/release-dates/yeezy/700/', to: '/release-dates/yeezy/boost-700/' },
  { from: '/release-dates/nike/jordan-14/', to: '/release-dates/nike/air-jordan-14/' },
  { from: '/release-dates/adidas/lexicon-future/', to: '/release-dates/adidas/lxcon/' },
  { from: '/release-dates/nike/acronym-nike-air-presto/', to: '/release-dates/nike/acronym-presto/' },
  { from: '/release-dates/nike/air-max-97-black/', to: '/release-dates/nike/air-max-97/' },
  { from: '/release-dates/nike/jordan-1-low/', to: '/release-dates/nike/air-jordan-1-low/' },
  { from: '/release-dates/hummel-hive/', to: '/release-dates/hummel/' },
  { from: '/release-dates/adidas-consortium/', to: '/release-dates/adidas/consortium/' },
  { from: '/release-dates/nike-jordan/', to: '/release-dates/nike/jordan/' },
  { from: '/release-dates/nike-sb/', to: '/release-dates/nike/sb/' },
  { from: '/release-dates/adidas/alexander-wang-adidas/', to: '/release-dates/adidas/alexander-wang/' },
  { from: '/release-dates/nike/supreme-nike/', to: '/release-dates/nike/supreme-x-nike/' },
  { from: '/release-dates/converse/tyler-creator-golf-le-fleur/', to: '/release-dates/converse/tyler-the-creator-golf-le-fleur/' },
  { from: '/release-dates/adidas/neighborhood-adidas/', to: '/release-dates/adidas/neighborhood/' },
  { from: '/release-dates/nike/fear-of-god-nike/', to: '/release-dates/nike/fear-of-god/' },
  { from: '/release-dates/converse/jw-anderson-converse/', to: '/release-dates/converse/jw-anderson-x/' },
  { from: '/release-dates/adidas/dragon-ball-z-adidas/', to: '/release-dates/adidas/dragon-ball-z/' },
  { from: '/release-dates/game-of-thrones-adidas/', to: '/release-dates/adidas/game-of-thrones/' },
  { from: '/release-dates/nike/off-white-nike-air-max-90/', to: '/release-dates/nike/off-white-x-nike-air-max-90/' },
  { from: '/release-dates/nike/on-air/', to: '/release-dates/nike/nike-on-air/' },
  { from: '/release-dates/adidas/adidas-cp-company/', to: '/release-dates/adidas/cp-company/' },
  { from: '/release-dates/nike/maharishi-nike/', to: '/release-dates/nike/maharishi/' },
  { from: '/release-dates/nike/a-cold-wall-nike/', to: '/release-dates/nike/a-cold-wall/' },
  { from: '/release-dates/nike/carhartt-nike/', to: '/release-dates/nike/carhartt/' },
  { from: '/release-dates/nike/undercover-nike-react-element-87/', to: '/release-dates/nike/undercover-x-nike-react-element-87/' },
  { from: '/release-dates/nike/martine-rose-nike/', to: '/release-dates/nike/martine-rose/' },
  { from: '/release-dates/nike/kendrick-lamar-nike/', to: '/release-dates/nike/kendrick-lamar-nike-cortez/' },
  { from: '/release-dates/nike/skepta-nike-sk-air/', to: '/release-dates/nike/skepta-x-nike-sk-air/' },
  { from: '/release-dates/nike/heron-preston-x-nike/', to: '/release-dates/nike/heron-preston/' },
  { from: '/release-dates/adidas/bape-x-adidas/', to: '/release-dates/adidas/bape/' },
  { from: '/release-dates/nike/black-air-max-98/', to: '/release-dates/nike/air-max-98/' },
  { from: '/release-dates/nike/jordan-8/', to: '/release-dates/nike/air-jordan-8/' },
  { from: '/release-dates/nike/jordan-proto-max-720/', to: '/release-dates/nike/air-jordan-proto-max-720/' },
  { from: '/release-dates/adidas/powerphase-adidas/', to: '/release-dates/adidas/powerphase/' },
  { from: '/release-dates/yeezy/powerphase/', to: '/release-dates/yeezy/powerphase-calabasas/' },
  { from: '/release-dates/guiseppe-zanotti/', to: '/release-dates/giuseppe-zanotti/' },
  { from: '/release-dates/bape/', to: '/release-dates/adidas/bape/' },
  { from: '/release-dates/high-end/', to: '/release-dates/' },
  { from: '/release-dates/nike/air-max-plus-tn/', to: '/release-dates/nike/tn-air-max-plus/' },
  { from: '/release-dates/nike/cold-wall-nike/', to: '/release-dates/nike/a-cold-wall/' },
  { from: '/release-dates/nike/jordan-34/', to: '/release-dates/nike/air-jordan-34/' },
  { from: '/release-dates/nike/m2k-techno/', to: '/release-dates/nike/m2k-tekno/' },
  { from: '/release-dates/nike/off-white-nike/off-white-blazer/', to: '/release-dates/nike/off-white-blazer/' },
  { from: '/release-dates/nike/off-white-x-nike-dunk/', to: '/release-dates/nike/off-white-dunk/' },
  { from: '/release-dates/off-white-nike/', to: '/release-dates/nike/off-white-nike/' },
  { from: '/release-dates/off-white-nike-air-force-1/', to: '/release-dates/nike/off-white-nike-air-force-1/' },

  { from: '/release-dates/foot-patrol/', to: {
    pathname: '/release-dates/', search: `?${qs.stringify({ q: 'foot patrol' })}` } },
  { from: '/release-dates/end-clothing/', to: {
    pathname: '/release-dates/', search: `?${qs.stringify({ q: 'end' })}` } },
  { from: '/release-dates/concepts/', to: {
    pathname: '/release-dates/', search: `?${qs.stringify({ q: 'concepts' })}` } },
  { from: '/release-dates/football/', to: {
    pathname: '/release-dates/', search: `?${qs.stringify({ q: 'football' })}` } },
  { from: '/release-dates/kids-trainers/', to: {
    pathname: '/release-dates/', search: `?${qs.stringify({ q: 'kids' })}` } },
].map(({ from, ...props }) => <Redirect exact from={from} {...props} key={from} />);


export {
  getLegacyAuthorRedirects, getLegacyHubRedirects, getLegacyBrandRedirects,
};
