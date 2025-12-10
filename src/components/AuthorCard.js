import React from "react";
import { Link } from "react-router-dom";
import moment from "moment";

import Image from "./Image";

const AuthorCard = ({
  author: { name, avatar, role, slug } = {},
  date: { modified = 0, published = 0 } = {}
}) => {
  return (
    <div className="authorcard">
      <Image
        alt={name}
        className="authorcard__image"
        src={avatar}
        ampProps={{ height: 50, width: 50, class: 'authorcard__image' }}
      />
      <div className="authorcard__info">
        <span className="authorcard__title">
          By <Link to={`/news/author/${slug}/`}>{name}</Link> &bull;{"  "}{" "}
          {role}
        </span>
        <span>
          {"  "}&bull; {"  "} {moment.utc(published * 1000).format("ll")}
        </span>
      </div>
    </div>
  );
};

export default AuthorCard;
