import React, { Fragment, useContext } from 'react';
import DataContext from '../../context/Data';
import TrackingContext from '../../context/Tracking';
import ExternalLink from "../ExternalLink";
import { Link } from "react-router-dom";
import { useIndexName } from '../InstantSearch';

const getTrackingUrl = ({ urls: { tracking } = {} } = {}) => tracking;

const algoliaInternalClickTrack = ({
  objectId = '',
}, searchInsights, index = '') => () => {

  const eventName = objectId.startsWith( 'article:' ) ? 'news_clicked'
    : objectId.startsWith( 'product:' ) ? 'product_clicked'
    : undefined;

  if (eventName) {
    searchInsights('clickedObjectIDs', {
      index, eventName,
      objectIDs: [objectId]
    });
  }
};

const getParticle = (affiliates, searchInsights, indexName, objectID) => (particle, key) => (
  typeof particle === 'string'
    ? <Fragment key={key}>{particle}</Fragment>
    : particle.url !== undefined && particle.text !== undefined
    ? (
      <ExternalLink
        {...particle}
        key={key}
        tracking={getTrackingUrl(affiliates[particle.affiliate])}
        postID={objectID}
        affiliateid={particle.affiliate}
        >
        {particle.text}
      </ExternalLink>
    )
    : particle.path !== undefined && particle.text !== undefined
    ? (
      <Link
        to={particle.path}
        key={key}
        onClick={algoliaInternalClickTrack(particle, searchInsights, indexName)}
        >
        {particle.text}
      </Link>
    )
    : particle.text !== undefined && particle.style === 'bold'
    ? <span key={key} className="text--heavy">{particle.text}</span>
    : particle.text !== undefined && particle.style === 'italics'
    ? <span key={key} className="text--italics">{particle.text}</span>
    : <Fragment key={key} />
 )

const List = ({
  list_items = [],
  list_type = "unordered",
  wrapperClass = "",
  parentProps: { objectID = "" } = {},
}) => {
  const { affiliates = {} } = useContext(DataContext);
  const { searchInsights } = useContext(TrackingContext);

  const indexName = useIndexName('main');

  const Element = ( list_type === 'unordered' ) ? 'ul' : 'ol';

  const list = list_items.map((item, key) => (
    <li key={key}>{item.map(getParticle(affiliates, searchInsights, indexName, objectID ))}</li>
  ));

  return <Element className="page-builder__list">{list}</Element>;
};

export default List;
