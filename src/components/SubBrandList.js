import React from "react";
import { Link } from "react-router-dom";

import Hits from "./Hits";

import { stripPrefix } from "../utils";

const subBrandListItem = ({ hit, hit: { name, slug, parent } }) => {
  const brand = stripPrefix("brand:", parent);
  const url = brand
    ? `/release-dates/${brand}/${slug}/`
    : `/release-dates/${slug}/`;

  return (
    <li>
      <Link className="subbrandlist__item" to={url}>{name}</Link>
    </li>
  );
};

export const SubBrandList = ({ options }) => {
  return (

    <section className="site-container">
      <article className="site-article">
        <div className="three-items">
          <div className="flex flex__columns flex--center">
            <div className="sm-12 lg-8">
              <h2 className="alt-type">All Subbrands</h2>

              <ul className="subbrandlist">
                <Hits hitComponent={subBrandListItem} />
              </ul>
            </div>
          </div>
        </div>
      </article>
    </section>

  );
};

export default SubBrandList;
