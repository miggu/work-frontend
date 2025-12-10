import React, { Fragment, useContext } from 'react';
import DataContext from '../../context/Data';
import TrackingContext from '../../context/Tracking';
import ExternalLink from '../ExternalLink';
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

const getParticleWithAffiliates = (affiliates, searchInsights, indexName, postID) => (particle, key) => (
  typeof particle === 'string'
    ? <Fragment key={key}>{particle}</Fragment>
    : particle.url !== undefined && particle.text !== undefined
    ? (
      <ExternalLink
        {...particle}
        key={key}
        tracking={getTrackingUrl(affiliates[particle.affiliate])}
        postID={postID}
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
);


const Paragraph = ({
  className = 'page-builder__paragraph',
  dropCapParagraphClassName = 'page-builder__paragraph--firstwithdropcap',
  dropCapSpanClassName = 'page-builder__paragraph-dropcap',
  dropCap = false,
  children: [firstChild, ...children] = [],
  postID
}) => {
  const { affiliates = {} } = useContext(DataContext);
  const { searchInsights } = useContext(TrackingContext);

  const indexName = useIndexName('main');

  const paragraphClassName = dropCap
        ? `${className} ${dropCapParagraphClassName}`: className;

  const getDropCapChild = child => {
    const [head, tail] = [child.slice(0, 1), child.slice(1)];
    return (
      <>
        <span className={dropCapSpanClassName}>{head}</span>
        {tail}
      </>
    );
  };

  const getParticle = getParticleWithAffiliates(affiliates, searchInsights, indexName, postID);

  return (
    <p className={paragraphClassName}>
      {
        firstChild === undefined
          ? ''
          : dropCap && typeof firstChild === 'string'
          ? getDropCapChild(firstChild)
          : getParticle(firstChild)
      }
      {children.map(getParticle)}
    </p>
  );
};

const Paragraphs = ({

  paragraphs = [],
  drop_cap: dropCap = false,
  parentProps: { objectID = "" } = {},
}) => paragraphs.map((paragraph, i) => (
  <Paragraph key={i} postID={objectID} dropCap={dropCap && i === 0} >
    {paragraph}
  </Paragraph>
));

export default Paragraphs;
