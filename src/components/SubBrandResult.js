import React from "react";
import { Link } from "react-router-dom";
import ResponsiveImage from "./ResponsiveImage";
import { stripPrefix } from "../utils";

const SubBrandResult = ({
  hit,
  hit: { name, parent, slug, images: { featured = {} } = {}, type, objectID },
  headerAs = "h3"
}) => {
  const brand = stripPrefix("brand:", parent);
  const url = `/release-dates/${brand}/${slug}/`;

  return (
    <article className="card">
      <Link
        className="card__image-link card__image-link--subbrand"
        to={{ pathname: url, state: hit }}
      >
        <ResponsiveImage
          className="card__image--subbrands-image"
          alt={name}
          {...featured}
        />
      </Link>

      <section className={`card__content card__content--${type}`}>
        <h3
          className={`card__header subbrand-title ${headerAs}`}
          id={`aria-subbrand-title--${objectID}`}
          rel="subbrand"
        >
          <Link
            className="card__header--subbrand-link"
            rel="subbrand"
            to={{ pathname: url, state: hit }}
          >
            {name}
          </Link>
        </h3>
      </section>
    </article>
  );
};

export default SubBrandResult;
