import React, { Fragment, useContext } from 'react';
import { Helmet } from 'react-helmet-async';

import { Link } from "react-router-dom";
import Image from "../Image";

import Icon from "../Icon";

import DataContext from "../../context/Data";

import headermenu from "../../data/headermenu";

const RedirectLink = ({brands, parentSlug, slug}) => {
  const { name } = brands[`sub-brand:${slug}`] || brands[`collection:${slug}`] || '';
  const brand = parentSlug && parentSlug !== undefined ? parentSlug.toLowerCase() : '';

  return (
    <li
      key={slug}
      className="sidebar-menu__main-sublink"
    >
      <a href={`/release-dates/${brand}/${slug}/`}>{name}</a>
    </li>
  )
}

const SideBarHeader = ({ name, showBackButton }) => (
  <div className={`sidebar-menu__main-header ${showBackButton ? "sidebar-menu__main-header--has-back-button" : ""}`}>
    {showBackButton && (
      <div className="sidebar-menu__main-header-back-button">
        <Icon
          name="angle-left"
          viewBox="0 0 1792 1792"
          fill="#2f2f33"
        />
        <span className="sidebar-menu__main-header-back-button-label">{name}</span>
      </div>
    )}
    <button
      on="tap:sidebar.close"
      className="sidebar-menu__main-header-close-button"
    >
      <Icon
        name="close"
        className="sidebar-menu__main-close-button-icon"
        width="19"
        height="19"
        viewBox="0 0 1792 1792"
        fill="#2f2f33"
      />
    </button>
  </div>
);

export const BurgerButton = () => (
  <Fragment>
    <button
      on="tap:sidebar.open"
      className="amp-header__menu-button"
    >
      <Icon
        name="burger"
        className="amp-header__menu-button-icon"
        width="19"
        height="19"
        viewBox="0 0 30 30"
        fill="#2f2f33"
      />
    </button>
  </Fragment>
);

const Menu = () => (
  <div className="amp-header">
    <div className="amp-header__menu">
      <BurgerButton />
    </div>
    <div className="amp-header__sole-logo">
      <Link to='/'>
        <Image alt="The Sole Supplier Logo:wq" src="/ss-amp-logo.png" width="114" height="60" data-amp-auto-lightbox-disable />
      </Link>
    </div>
  </div>
);

const WithArrow = ({ name }) => (
  <div className="sidebar-menu__main-link-with-arrow">
    {name}
    <Icon
      name="angle-right"
      viewBox="0 0 1792 1792"
      fill="#2f2f33"
    />
  </div>
);

export const AmpHeaderWithMenu = props => {
  const menuItems = headermenu;
  const { brands = {} } = useContext(DataContext);

  return (
    <>
    <Helmet>
      <script async custom-element="amp-sidebar" src="https://cdn.ampproject.org/v0/amp-sidebar-0.1.js"></script>
    </Helmet>

    <Menu />

    <div className="sidebar-menu">
      <amp-sidebar
        id="sidebar"
        layout="nodisplay"
        class="sidebar-menu__sidebar"
        side="left"
        on="sidebarClose:menu.reset"
      >
        <amp-nested-menu
          layout="fill"
          side="left"
          id="menu"
        >
          <SideBarHeader />

          <ul className="sidebar-menu__main">
            {menuItems.map(menuItem => {
              const content = menuItem.content;

              return content.length ? (
                <li key={menuItem.slug}>
                  <span amp-nested-submenu-open="true">
                    <WithArrow name={menuItem.name} />
                  </span>
                  <div amp-nested-submenu="true">
                    <div amp-nested-submenu-close="true">
                      <SideBarHeader
                        showBackButton
                        name="Main Menu"
                      />
                    </div>
                    <ul>
                      <li className="sidebar-menu__main-sublink-all" key={menuItem.slug}>
                        <a href="/brands">All {menuItem.name}</a>
                      </li>
                      {content.map(contentItem => {
                        const children = contentItem.children;
                        const { name } = brands[`brand:${contentItem.slug}`] || '';

                        return (
                          <li key={contentItem.slug}>
                            <span amp-nested-submenu-open="true">
                              <WithArrow name={name} />
                            </span>
                            <div amp-nested-submenu="true">
                              <div amp-nested-submenu-close="true">
                                <SideBarHeader
                                  showBackButton
                                  name={menuItem.slug}
                                />
                              </div>
                              <ul>
                                <li className="sidebar-menu__main-sublink-all" key={contentItem.slug}>
                                  <a href={`/release-dates/${contentItem.slug}`}>All {name} Trainers</a>
                                </li>
                                {children.map(child =>
                                  <RedirectLink
                                    brands={brands}
                                    slug={child.slug}
                                    key={child.slug}
                                    parentSlug={name}
                                  />
                                )}
                              </ul>
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </li>
              ) : (
                <li
                  className="sidebar-menu__main-link"
                  key={menuItem.slug}
                >
                  <a href={menuItem.link}>{menuItem.name}</a>
                </li>
              )
            })}
          </ul>
        </amp-nested-menu>
      </amp-sidebar>
    </div>
  </>
  );
}

export default AmpHeaderWithMenu;