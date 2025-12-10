import React, { useState, useContext, useEffect } from "react";
import { Redirect, Route, Switch, useLocation } from "react-router-dom";
import { Helmet } from 'react-helmet-async';

import env from "@beam-australia/react-env";

import ThemeContext from "./context/Theme";

import "./App.scss";

import AmpHeaderWithMenu from "./components/AMP/HeaderWithSidebarMenu";

import HomePage from "./pages/Home";

import ProductFeedViewPage from "./pages/ProductFeedView";
import NewsViewPage from "./pages/NewsView";
import ProductViewPage from "./pages/ProductView";

import NewsFeedViewPage from "./pages/NewsFeedView";
import RaffleFeedViewPage from "./pages/RaffleFeedView";

import RaffleViewPage from "./pages/RaffleView";
import AuthorViewPage from "./pages/AuthorViewPage";

import BrandViewPage from "./pages/BrandView";
import SubBrandOrProductViewPage from "./pages/SubBrandOrProductView";

// AUTH & PROFILE

import ProfileViewPage from "./pages/profile/ProfileView";
import MyAccountViewPage from "./pages/profile/MyAccountView";
import RegisterViewPage from "./pages/profile/RegisterView";
import RegisterConfirmationPage from "./pages/profile/RegisterConfirmationView";
import LoginViewPage from "./pages/profile/LoginView";
import ResetPasswordViewPage from "./pages/profile/ResetPasswordView";
import RemindersViewPage from "./pages/profile/RemindersView";
import LikedViewPage from "./pages/profile/LikedView";
import RecentyViewedPage from "./pages/profile/RecentlyViewed"
import FavouriteBrandsViewPage from "./pages/profile/FavouriteBrandsView";
import ShoeSizeViewPage from "./pages/profile/ShoeSizeView";
import SalesEventViewPage from "./pages/SalesEventView";
import SalesEventGenericViewPage from "./pages/SalesEventGenericView";


import UnsubscribePage from './pages/Unsubscribe';

// STATIC CONTENT

import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import CookiePolicy from "./pages/CookiePolicy"
import About from "./pages/static/About";
import BugReport from "./pages/static/Feedback";
import Error404 from "./pages/static/Error404";

import headermenu from "./data/headermenu";
import Page from "./pages/Page";

import Header from "./components/Header";
import Footer from "./components/Footer";
import MenuMobile from "./components/MenuMobile";

import Meta from "./components/Meta";

import NotFound from "./components/NotFound";
import ReportABug from "./components/ReportABug";

import {
  getLegacyAuthorRedirects, getLegacyHubRedirects, getLegacyBrandRedirects,
} from "./utils/redirects";

import GdprAlert from "./components/GdprAlert";
// import BetaAlert from "./components/BetaAlert";
import { useCookies } from "react-cookie";
import BrandFeedView from "./pages/BrandFeedView";

import { getUrl, getCdnUrl, makeId } from './utils';

const APPLE_APP_ID = env("APPLE_APP_ID");

const getMetaData = (noindex = false) => ({
  viewport: "width=device-width, initial-scale=1, user-scalable=no",
  thumbnail: getCdnUrl('/2018/09/cropped-tss-logo-black-curved-centered-1-192x192.png'),
  manifest: getUrl("/manifest.json"),
  shortcut_icon: getCdnUrl('/2018/09/cropped-tss-logo-black-curved-centered-1-192x192.png'),
  ...(APPLE_APP_ID ? { apple_itunes_app: `app-id=${APPLE_APP_ID}` } : {}),
  locale: "en_GB",
  charset: "utf-8",
  open_graph: {
    type: "website",
    site_name: "The Sole Supplier"
  },
  twitter_cards: {
    card: "summary",
    site: "@thesolesupplier",
    creator: "@thesolesupplier"
  },
  ...(noindex ? { robots: 'noindex,follow' } : {}),
});

const bugReportActivated = env("BUG_REPORT_PATH");
const GDPRActivated = true

const App = () => {
  const location = useLocation();

  // SPA scroll up when changing VIEW
  useEffect(() => {
    window && window.scroll(0, 0)
  }, [location])

  const { search } = location;
  const noindex = search && search !== '?';

  const [cookie, setCookie] = useCookies(["name"]);
  const [showGdprAlert, setShowGdprAlert] = useState(false);

  useEffect(() => {
    setShowGdprAlert(!cookie.cookie_accepted);
  }, [cookie.cookie_accepted, setShowGdprAlert]);

  const acceptGdpr = () => {
    setShowGdprAlert(false);
    setCookie('cookie_accepted', 'accepted');
  };

  cookie.clickRefUid || setCookie(
    'clickRefUid', makeId(16), { maxAge: 7776000 });

  const [overlay, setOverlay] = useState(false);
  const [modalOn, setModalOn] = useState(false);
  const [searchPanel, setSearchPanel] = useState(false);
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

  const closeOverlay = () => {
    setOverlay(false);
    setSearchPanel(false);
  };

  const themeContext = useContext(ThemeContext);

  const renderAmp = Component => props => (
    <ThemeContext.Provider value={{ ...themeContext, amp: true }}>
      <Component {...props} />
    </ThemeContext.Provider>
  );

  // prettier-ignore

  const AmpHeader = () => (
    <>
      <Meta {...getMetaData(noindex)} />
      <Helmet>
        <script async src="https://cdn.ampproject.org/v0.js" />
      </Helmet>
      <AmpHeaderWithMenu />
    </>
  );

  const NonAmpHeader = () => (
    <>
      { showGdprAlert && GDPRActivated && <GdprAlert onAccept={acceptGdpr} /> }
      <div
        className={`search-overlay search-overlay--${overlay ? "active" : ""}`}
        onClick={closeOverlay}
      />
      <Meta {...getMetaData(noindex)} />
      <a className="hc-srt" href="#main-content">
        Skip to main content
      </a>
      <Header
        setModalOn={setModalOn}
        setOverlay={setOverlay}
        modalOn={modalOn}
        searchPanelState={[searchPanel, setSearchPanel]}
        mobileMenuIsOpen={mobileMenuIsOpen}
        setMobileMenuIsOpen={setMobileMenuIsOpen}
      />
      {bugReportActivated && <ReportABug path={`/${bugReportActivated}`} />}
    </>
  );

  const MobileMenu = () => (
    <MenuMobile
      menu={headermenu}
      mobileMenuIsOpen={mobileMenuIsOpen}
      setMobileMenuIsOpen={setMobileMenuIsOpen}
    />
  );
  return (
    <div
      className={`scroll-lock scroll-lock--${
        overlay || mobileMenuIsOpen ? "active" : ""
      }`}
    >

        {/* Mobile Menu */}
        <div className={`menu-mobile menu-mobile__${ mobileMenuIsOpen ? "open" : "closed" }`}>
          <Switch>
            <Route exact path="/*/amp" render={() => <></>} />
            <Route component={MobileMenu} />
          </Switch>
        </div>
        <div
          className={`menu-mobile-site menu-mobile-site__${
            mobileMenuIsOpen ? "open" : "closed"
          }`}
        >
          {/* Header */}
          <Switch>
            <Route exact path="/*/amp" render={renderAmp(AmpHeader)} />
            <Route component={NonAmpHeader} />
          </Switch>
          <main className="App site-main" id="main-content">
            <Switch>
              <Route exact path="/" component={HomePage} />

              <Redirect exact from="/feed/" to="/" />
              <Redirect exact from="/news/:slug/feed/" to="/news/:slug/" />
              <Redirect exact from="/release-dates/:brand/:slug/feed/" to="/release-dates/:brand/:slug/" />
              <Redirect exact from="/release-dates/:brand/:subBrand/:slug/feed/" to="/release-dates/:brand/:subBrand/:slug/" />

              <Route exact strict path="/news/" component={NewsFeedViewPage} />
              <Route exact strict path="/raffles/" component={RaffleFeedViewPage} />
              <Route exact strict path="/release-dates/" component={ProductFeedViewPage} />

              <Redirect exact from="/news" to="/news/" />
              <Redirect exact from="/raffles" to="/raffles/" />
              <Redirect exact from="/release-dates" to="/release-dates/" />

              <Redirect exact from="/privacy" to="/privacy-policy/" />
              <Redirect exact from="/cookie" to="/cookie-policy/" />

              {getLegacyAuthorRedirects()}
              {getLegacyHubRedirects()}
              {getLegacyBrandRedirects()}

              <Redirect from="/contact/" to="/about/#contact" />

              <Redirect from="/videos/" to="/" />
              <Redirect from="/news/tag/" to="/news/" />

              <Redirect exact from="/release-calendar-view/" to="/release-dates/" />

              <Redirect exact from="/release-dates-filtered/" to="/release-dates/" />
              <Redirect exact from="/release-dates-filtered/:id(\d+)/" to="/release-dates/?page=:id" />
              <Redirect exact from="/release-dates-filtered/page/:id(\d+)/" to="/release-dates/?page=:id" />
              <Redirect exact from="/release-dates/page/:id(\d+)/" to="/release-dates/?page=:id" />


              <Redirect exact from="/raffles/page/:id(\d+)/" to="/raffles/?page=:id" />

              <Route exact strict path="/release-dates/:slug/" component={BrandViewPage}  />
              <Route exact strict path="/release-dates/:brand/:subBrand/:slug/" component={ProductViewPage}/>
              <Route exact strict path="/release-dates/:brand/:slug/" component={SubBrandOrProductViewPage} />
              <Route exact strict  path="/products/:slug/"  component={ProductViewPage} />

              <Redirect exact from="/release-dates/:slug" to="/release-dates/:slug/" />
              <Redirect exact from="/release-dates/:brand/:subBrand/:slug" to="/release-dates/:brand/:subBrand/:slug/"/>
              <Redirect exact from="/release-dates/:brand/:slug" to="/release-dates/:brand/:slug/" />
              <Redirect exact from="/products/:slug" to="/products/:slug/" />

              <Route exact strict path="/raffles/:slug/" component={RaffleViewPage} />
              <Route exact strict path="/raffles/:slug/amp/" render={renderAmp(RaffleViewPage)}/>

              <Redirect exact from="/raffles/:slug" to="/raffles/:slug/" />
              <Redirect exact from="/raffles/:slug/amp" to="/raffles/:slug/amp/" />

              <Route exact strict path="/news/:slug/" component={NewsViewPage}/>
              <Route  exact strict path="/news/:slug/amp/" render={renderAmp(NewsViewPage)} />

              <Redirect exact from="/news/:slug" to="/news/:slug/" />
              <Redirect exact from="/news/:slug/amp" to="/news/:slug/amp/" />

              <Route exact strict path="/brands/:slug/" component={BrandViewPage} />
              <Route exact strict path="/brands/" component={BrandFeedView} />

              <Redirect exact from="/brands/:slug" to="/brands/:slug/" />
              <Redirect exact from="/brands" to="/brands/" />

              <Route exact strict path="/news/author/:slug/" component={AuthorViewPage}/>
              <Route exact strict path="/authors/:slug/" component={AuthorViewPage} />

              <Redirect exact from="/news/author/:slug" to="/news/author/:slug/" />
              <Redirect exact from="/authors/:slug" to="/authors/:slug/" />

              <Route exact path="/register" component={RegisterViewPage} />

              <Route  exact path="/register/confirmation" component={RegisterConfirmationPage} />
              <Route exact path="/login" component={LoginViewPage} />
              <Route exact path="/reset-password" component={ResetPasswordViewPage}/>

              <Route exact path="/profile" component={ProfileViewPage} />
              <Route exact path="/profile/liked" component={LikedViewPage} />

              <Route exact path="/profile/my-account" component={MyAccountViewPage} />
              <Route exact path="/profile/reminders" component={RemindersViewPage} />
              <Route exact path="/profile/favourite-brands" component={FavouriteBrandsViewPage} />
              <Route exact path="/profile/recently-viewed" component={RecentyViewedPage} />
              <Route exact path="/profile/shoe-size" component={ShoeSizeViewPage} />

              <Route exact path="/unsubscribed/" component={UnsubscribePage} />

              <Route exact path="/pages/:slug" component={Page} />

              <Route exact path="/sale" component={SalesEventGenericViewPage} />
              <Route exact path="/sale/:slug" component={SalesEventViewPage} />

              {/* Static content */}

              <Route exact path="/terms-and-conditions" component={TermsAndConditions} />
              <Route exact path="/privacy-policy" component={PrivacyPolicy} />
              <Route exact path="/cookie-policy" component={CookiePolicy} />
              <Route exact path="/about" component={About} />
              {bugReportActivated && (
                <Route exact path={`/${bugReportActivated}`}  component={BugReport} />
              )}
              <Route exact path="/404" component={Error404} />

              <Route component={NotFound} />
            </Switch>
          </main>
          <Switch>
            <Route exact path="/*/amp" render={renderAmp(Footer)} />
            <Route component={Footer} />
          </Switch>
        </div>
    </div>
  );
};

export default App;
