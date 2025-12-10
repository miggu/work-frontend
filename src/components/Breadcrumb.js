import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

import { getUrl, reduceTextByNumOfChars } from "../utils";

const BreadcrumbItem = ({ pathname, name }) => (
  <li>
    <Link to={pathname}>{reduceTextByNumOfChars(name, 30, " ", true)}</Link>
  </li>
);

const Breadcrumb = ({ items = [], children = [] }) => {
  const homeItem = { pathname: '/', name: 'Home' };

  const components = [homeItem, ...items].map((item, key) => (
    <BreadcrumbItem key={key} {...item} />
  ));

  const itemListElement = [homeItem, ...items].map(({
    pathname, name,
  }, position) => ({
    '@type': 'ListItem', position, name, item: getUrl(pathname),
  }));

  const schemaOrg = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schemaOrg)}</script>
      </Helmet>
      <ol className="breadcrumbs">
        {components}
      </ol>
    </>
  );
};

export default Breadcrumb;