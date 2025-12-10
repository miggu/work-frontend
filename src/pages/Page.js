import React from "react";

import { Configure } from "react-instantsearch-dom";

import InstantSearch from "../components/InstantSearch";
import SingleHit from "../components/SingleHit";

import useClevertapEvent from '../hooks/useClevertapEvent';

const makeOptions = ({ id, slug }) => ({
  filters: (slug ? `slug:${slug}` : `objectID:${id}`) + " AND type:post",
  hitsPerPage: 1
});





const PagesContent = ({
  name,
  content,
  nice_date,
  author,
  ...props
}) => {

  const page_data = {
    "Page": "PAGE NAME HERE",
  }
  useClevertapEvent( 'Page Visited', page_data );

  return (

  <article
    className="htentry"
    aria-labelledby="aria-news-title"
    aria-describedby="aria-news-desc"
  >

    <header>
      <h1 className="entry-title" id="aria-news-title">
        {name}
      </h1>

      <h1>THIS IS THE PAGE</h1>

      <p className="byline author vcard">
        <time className="updated" dateTime="" pubdate="">
          {nice_date}
        </time>{" "}
        by <span className="fn">{author}</span>
      </p>
    </header>
    <section
      className="entry-content"
      id="aria-news-desc"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  </article>
)};

export default ({ match: { params }, location: { state: hit } }) => (
  <>
    {" "}
    {hit ? (
      <PagesContent {...hit} hit={hit} />
    ) : (
      <InstantSearch>
        <Configure {...makeOptions(params)} />
        <SingleHit hitComponent={PagesContent} />
      </InstantSearch>
    )}{" "}
  </>
);
