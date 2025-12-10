import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";

import DataContext from "../context/Data";

const className = "menu-mobile";

const AngleRight = () => (
  <Icon name="angle-right" viewBox="0 0 1792 1792" fill="#85858f" />
);

const SubSubMenuItem = ({ slug, menuParent, className, onClick }) => {
  const { brands = {} } = useContext(DataContext);
  const { name, parent } =
    brands[`sub-brand:${slug}`] || brands[`collection:${slug}`] || {};

  const { [parent || menuParent]: { slug: parentSlug } = {} } = brands;

  return (
    <li className={`${className}__sub-sub-list-item`} onClick={onClick}>
      <Link to={`/release-dates/${parentSlug}/${slug}/`}>{name}</Link>
    </li>
  );
};

const SubMenuItem = ({
  slug,
  children,
  className,
  closeMenu,
  clickSubListItem,
  selected = false
}) => {
  const { brands: { [`brand:${slug}`]: { name } = {} } = {} } = useContext(
    DataContext
  );

  const childProps = { className, menuParent: slug, onClick: closeMenu };

  const subSubMenu = (
    <ul className={`${className}__sub-sub-list`}>
      <li onClick={closeMenu} className={`${className}__sub-sub-list-header`}>
        <Link to={`/release-dates/${slug}`}>All {name} Trainers </Link>
      </li>
      {children.map(props => (
        <SubSubMenuItem {...props} {...childProps} key={props.slug} />
      ))}
    </ul>
  );

  return (
    <>
      <li className={`${className}__sub-list-item`}>
        <div onClick={() => clickSubListItem(slug)}>
          {name}
          <span
            className={`${className}__sub-list-item-more${
              selected ? "-down" : ""
            }`}
          >
            {children.length && <AngleRight />}
          </span>
        </div>
      </li>
      {children.length && selected ? subSubMenu : null}
    </>
  );
};

const MenuItem = ({
  link,
  name,
  content,
  className,
  closeMenu,
  clickSubListItem,
  subItem,
  slug,
  clickTopListItem,
  selected = false
}) => {
  const subMenuLink = (
    <div onClick={() => clickTopListItem(name)}>
      {name}
      <span
        className={`${className}__top-list-item-more${selected ? "-down" : ""}`}
      >
        {content.length && <AngleRight />}
      </span>
    </div>
  );

  const childProps = { className, closeMenu, clickSubListItem };

  const subMenu = (
    <ul
      className={`${className}__sub-list ${
        subItem ? "opened-sub-sub-list" : ""
      }`}
    >
      <li onClick={closeMenu} className={`${className}__sub-sub-list-header`}>
        <Link to="/brands">All Brands</Link>
      </li>
      {content.map(props => (
        <SubMenuItem
          {...props}
          {...childProps}
          selected={subItem === props.slug}
          key={props.slug}
        />
      ))}
    </ul>
  );

  return (
    <>
      <li
        className={`${className}__top-list-item page-${slug}`}
        onClick={() => content.length || closeMenu()}
      >
        {content.length ? subMenuLink : <Link to={link}>{name}</Link>}
      </li>
      {content.length && selected ? subMenu : null}
    </>
  );
};

const MenuMobile = ({ menu, mobileMenuIsOpen, setMobileMenuIsOpen }) => {
  const [topItem, setTopItem] = useState("");
  const [subItem, setSubItem] = useState("");

  const closeMenu = () => setMobileMenuIsOpen(false);

  const clickTopListItem = name => {
    setTopItem(topItem === name ? "" : name);
  };

  const clickSubListItem = name => {
    setSubItem(subItem === name ? "" : name);
  };

  const subHeaderBack = () => setSubItem("");
  const topHeaderBack = () => {
    setTopItem("");
    setSubItem("");
  };

  const topHeader = (
    <span className={`${className}__top-list-title`} onClick={topHeaderBack}>
      <Icon name="angle-right" viewBox="0 0 1792 1792" fill="#333333" />
      Main Menu
    </span>
  );

  const subHeader = (
    <span className="back-sub-sub-list" onClick={subHeaderBack}>
      <Icon name="angle-right" viewBox="0 0 1792 1792" fill="#333333" />
      {topItem}
    </span>
  );

  const childProps = {
    className,
    closeMenu,
    clickSubListItem,
    subItem,
    clickTopListItem
  };

  return (
    <nav
      id="aria-main-navigation"
      aria-label="Main navigation"
      className={`${className}`}
    >
      <div className="menus-header">
        {topItem ? topHeader : ""}
        {subItem ? subHeader : ""}
      </div>
      <div className="menus-wrapper">
        <ul
          className={`${className}__top-list ${
            topItem ? "opened-sub-list" : ""
          } ${subItem ? "opened-sub-sub-list" : ""}`}
        >
          {menu.map(props => (
            <MenuItem
              {...props}
              {...childProps}
              selected={topItem === props.name}
              key={props.slug}
            />
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default MenuMobile;
