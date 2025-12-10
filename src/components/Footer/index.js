import React from "react";
import AppleAppStoreLogo from "../../assets/img/apple-app-store.svg";

import FooterNav from "./FooterNav";
import FooterAddress from "./FooterAddress"

import IconGallery from "../../components/Galleries/IconGallery"

import Image from '../Image';

const today = new Date();

// DATA
const copyRightText = `© ${today.getFullYear()} Sole Supplier® . All rights Reserved®  Company Reg No. 09098756`;
const appStoreText = `Get the latest releases, dates, news and your favourite brands on the Sole Supplier app.`;
const menu = [
  { name: "Terms", link: "/terms-and-conditions", id: "736246" },
  { name: "Privacy", link: "/privacy-policy", id: "732646" },
  { name: "About", link: "/about", id: "963346" },
  { name: "Contact", link: "/about#contact", id: "116346" },
  { name: "Meet The Team", link: "/about#meet-the-team", id: "672346" },
  { name: "Editorial Policy", link: "/about#editorial-policy", id: "728346" }
];

const Footer = () => (
  <footer className="global-footer ss-theme--secondary" role="contentinfo">
    <div className="global-container site-container">
      <IconGallery
        icons={["instagram", "twitter", "facebook", "youtube"]}
        hrefs={[
          "https://www.instagram.com/thesolesupplier/",
          "https://twitter.com/thesolesupplier",
          "https://www.facebook.com/thesolesupplier",
          "https://www.youtube.com/user/thesolesupplier"
        ]}
        fillColour="#B7B7B8"
        componentWrapperClass="global-social"
      />

      <FooterNav menu={menu} />

      <FooterAddress />

      <div className="global-footer__separator">
        <div className="global-footer__appstorewrapper  flex--center flex--start">
          <a
            className="app-store"
            href="https://itunes.apple.com/gb/app/the-sole-supplier/id1436712793?mt=8"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="hc-rwd-img"
              src={AppleAppStoreLogo}
              alt="Download on the App Store"
              ampProps={{ width: 135, height: 40, layout: 'fixed' }}
            />
          </a>

          <p className="global-footer__appstoretext">{appStoreText}</p>
        </div>
        <p className="global-footer__copyright">{copyRightText}</p>
      </div>
    </div>
  </footer>
);

export default Footer;
