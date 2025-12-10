import React, { useContext } from 'react';
import UserInteraction from "./UserInteraction";
import AuthorCard from "./AuthorCard";
import { Link } from "react-router-dom";

import DataContext from '../context/Data';
import Badge from "../components/Badge";

const getLocation = (brands, key) => (
  key in brands && brands[key].type === 'brand'
    ? `/release-dates/${brands[key].slug}/`
    : key in brands && brands[(brands[key].parent || '')]
    ? `/release-dates/${brands[brands[key].parent || ''].slug}/${brands[key].slug}/`
    : '#');

const getName = (brands, key) => (
  key in brands && brands[key].name ? brands[key].name : key);

const getLink = brands => (id, i) => (
  <Link className="post__tags-single-tag" key={i} to={getLocation(brands, id)}>
    <span className=""> {getName(brands, id)}</span>
  </Link>
);

const NewsIntro = ({
  featuredUrl,
  caption,
  name,
  author,
  badge,
  taxonomy = { empty: "tags" },
  ...props
}) => {

  const { brands = {} } = useContext(DataContext);

  const links = taxonomy.empty ? null : Object.values(taxonomy)
        .reduce((prev, current) => [...prev, ...current], [])
        .map(getLink(brands));

  return (
    <header className="post__header">
      {badge && <Badge badge={badge} wrapperClass="post" />}
      <span className="post__mobile-caption">{caption}</span>
      <h1 className="post__title h1" id="aria-news-title">
        {name}
      </h1>
      <div className="post__header-row">
        <div className="post__tags">
          {links}
        </div>
        <UserInteraction wrapperClass="post__user-interaction" {...props} />
      </div>
      {author instanceof Object && <AuthorCard author={author} {...props} />}
    </header>
  );
};

export default NewsIntro;
