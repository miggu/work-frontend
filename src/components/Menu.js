import React, { useContext } from 'react';
import { Link } from "react-router-dom";

import DataContext from '../context/Data';

const Menu = ({ menu, className }) => {
  const childProps = { className };
  return (
    <nav id="aria-main-navigation" aria-label="Main navigation" className={className}>
      <ul className={`${className}__top-list flex`}>
        {menu.map(props => (
          <MenuItem {...props} {...childProps} key={props.slug} />
        ))}
      </ul>
    </nav>
  );
};

const MenuItem = ({ link, name, content, className, slug }) => {
  const childProps = { className };
  const subMenu = (
    <ul className={`${className}__sub-nav-list`}>
      {content.map(props => (
        <SubMenuItem {...props} {...childProps} key={props.slug} />
      ))}
    </ul>
  );
  return (
    <li className={`${className}__top-list-item page-${slug}`}>
      <Link to={link}>{name}</Link>
      { content.length ? subMenu : null}
    </li>
  );
};

const SubMenuItem = ({ slug, relevance, children, className,  ...props }) => {
  const { brands: { [`brand:${slug}`] : {
    name,
    images: { logo: {
      url: logoUrl,
    } = {} } = {},
  } = {} } = {} } = useContext(DataContext);

  const items = children.slice(0, 11);
  const childProps = { menuParent: `brand:${slug}`, className };
  return (
    <li className={`${className}__sub-nav-list-item`} >
      <Link to={`/release-dates/${slug}/`}>
        <img src={logoUrl} alt={name} width="50" style={{filter:'contrast(10%)'}} />
      </Link>

      <ul className={`${className}__sub-sub-nav-list`}>
        <li>
          <Link to={`/release-dates/${slug}/`}>{name} Trainers </Link>
        </li>
        <>
          {items.map(props => (
            <SubSubMenuItem {...props} {...childProps} key={props.slug} />
          ))}
        </>
        <li>
          <Link className={`${className}__sub-nav-list-viewmore btn btn--outlined `} to={`/release-dates/${slug}/`}>
            view all
          </Link>
        </li>
      </ul>
    </li>
  );
};

const SubSubMenuItem = ({ slug, menuParent, className }) => {
  const { brands = {} } = useContext(DataContext);
  const {
    name, parent,
  } = brands[`sub-brand:${slug}`] || brands[`collection:${slug}`] || {};

  const { [parent || menuParent]: { slug: parentSlug } = {} } = brands;

  return (
    <li className={`${className}__sub-sub-nav-list-item`}>
      <Link to={`/release-dates/${parentSlug}/${slug}/`}>{name}</Link>
    </li>
  );
};

export default Menu;
