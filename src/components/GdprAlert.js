import React from 'react';
import Icon from './Icon';
import { Link } from "react-router-dom";

const GdprAlert = ({ onAccept = () => {} }) => {
  return (
    <article
      className="gdpr "
      role="alertdialog"
      aria-labelledby="aria-dialog-gdpr-title"
      aria-describedby="aria-dialog-gdpr-desc"
    >
      <section>
        <Icon
          name="sole-icon"
          width="70"
          height="70"
          viewBox="0 0 58 44"
          fill="#ffffff"
          title="Sole"
        />

        <h1 id="aria-dialog-gdpr-title">
          Let us know you agree to cookies
        </h1>

        <p id="aria-dialog-gdpr-desc">
          We use cookies to give you the best online experience.
        </p>

        <div className="gdpr__btn-container">

          <Link
            className="gdpr-accept"
            aria-label="Accept cookie Policy, close dialog"
            onClick={onAccept}
            to='/'
          ><Icon viewBox="0 0 25 25" name='fat-check' />Accept and continue</Link>

          <Link
            className="gdpr-info"
            aria-label="Go to cookie information, close dialog"
            onClick={onAccept}
            to='/cookie-policy/'>Cookie information</Link>


        </div>
      </section>
    </article>
  );
};

export default GdprAlert;
