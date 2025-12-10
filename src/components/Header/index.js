import React, { useContext } from "react";
import headermenu from "../../data/headermenu";
import InstantSearch from "../InstantSearch";

import { Link } from "react-router-dom";
import Modal from "../Modal";
import SearchPanel from "./SearchPanel";
import Menu from "../Menu";
import Icon from "../Icon";
import LoginStatusIcon from "../Profile/LoginStatusIcon";
import ProfileContext from "../../context/ProfileContext";

const Header = ({ setOverlay, setModalOn, modalOn, searchPanelState, mobileMenuIsOpen, setMobileMenuIsOpen }) => {

  const { loggedInStatus } = useContext(ProfileContext);

  const [active, setActive] = searchPanelState;

  return (
    <header className="global-header ss-theme--primary" role="banner">
      <InstantSearch>
        <section className="site-container no-padding flex flex--space-between flex--align-items-stretch">
          <span className="hc-srt">The Sole Supplier</span>

          <div className="global-header__burger ">
            <div
              className="burger-holder"
              onClick={() => {
                setMobileMenuIsOpen(!mobileMenuIsOpen);
              }
            }>
              <Icon
                name={mobileMenuIsOpen ? 'close' : 'burger'}
                className="btn--toggle-burger global-header__burger-button"
                width="19"
                height="19"
                viewBox={mobileMenuIsOpen ? "0 0 1792 1792" : "0 0 30 30"}
                fill="#4D4D4F"
              />
            </div>
          </div>

          <Link to="/" className="global-header__logo-link">
            <Icon
              name="sole-icon"
              width="60"
              height="60"
              viewBox="0 0 58 44"
              fill="#4D4D4F"
              className="global-header__logo"
            />
          </Link>

          <Menu menu={headermenu} className="main-nav" />

          <section className="global-header__search ">
            <Icon
              name="search"
              onClick={() => {
                setActive(true);
                setModalOn(true);
                setOverlay(true);
              }}
              className="btn--toggle-search global-header__search-button"
              width="19"
              height="19"
              viewBox="0 0 1792 1792"
              fill="#4D4D4F"
            />
            <span className="hc-srt">Search</span>

            <Modal on={modalOn}>
              <SearchPanel
                wrapperClass="search-panel"
                setOverlay={setOverlay}
                closeSearch={() => { setActive(false); setModalOn(false); }}
                active={active}
                setActive={setActive}
                />
            </Modal>

            <div className="">
              <SearchPanel
                classModifier="in-header"
                wrapperClass="search-panel"
                setOverlay={setOverlay}
                closeSearch={() => { setActive(false); setModalOn(false); }}
                active={active}
                setActive={setActive}
              />
            </div>
          </section>

          <section className="global-header__login">
            <Link className="gtm--login" to={`/${loggedInStatus ? 'profile' : 'login'}`}>
              <LoginStatusIcon />
            </Link>
          </section>
        </section>
      </InstantSearch>
    </header>
  );
};

export default Header;
