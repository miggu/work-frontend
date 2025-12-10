import React, { Fragment, useContext } from 'react';
import DataContext from '../../context/Data';
import ExternalLink from "../ExternalLink";
import { Link } from "react-router-dom";

const getTrackingUrl = ({ urls: { tracking } = {} } = {}) => tracking;

const getParticle = affiliates => (particle, key) =>
  typeof particle === "string" ? (
    <span
      key={key}
      className="legacy_html"
      id="aria-raffle-desc"
      dangerouslySetInnerHTML={{ __html: particle }}
    />
  ) : particle.url !== undefined && particle.text !== undefined
      ? (
      <ExternalLink
        {...particle}
        key={key}
        tracking={getTrackingUrl(affiliates[particle.affiliate])}
      >
        {particle.text}
      </ExternalLink>
  ) : particle.path !== undefined && particle.text !== undefined ? (
      <Link to={particle.path} key={key}>
        {particle.text}
      </Link>
  ) : (
    <Fragment key={key} />
  );

const LegacyHTML = ({ html = [] }) => {
  const { affiliates = {} } = useContext(DataContext);

  return (
    <p>{html.map(getParticle(affiliates))}</p>
  );
};

export default LegacyHTML;
