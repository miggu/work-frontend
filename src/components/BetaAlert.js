import React from "react";
import Icon from "./Icon";

const BetaAlert = ({ onAccept = () => {} }) => {
  return (
    <article
      className="gdpr gdpr--active"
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
          Welcome to The Sole Supplier Beta Website
        </h1>

        <p id="aria-dialog-gdpr-desc">
          Please be aware that if you have an existing Sole Supplier account it
          will not work in the beta website. Also none of your settings will be
          imported i.e. Likes , Reminders , Profile details.
          <br />
          You will need to register a new beta account to access the full
          functionality of this app.
          <br />
        </p>
        <p
          id="aria-dialog-gdpr-desc"
          style={{
            color: "rgb(255, 68, 68)",
            fontWeight: "800",
            paddingTop: "20px"
          }}
        >
          Your beta account doesn't share any information with your existing
          account and will be deleted once the beta concluded.
        </p>

        <div className="gdpr__btn-container">
          <button
            className="btn btn--medium btn--gdpr btn--gdpr-accept gtm--accept"
            type="button"
            aria-label="Accept cookie Ploicy, close dialog"
            title="Accept and close"
            onClick={onAccept}
          >
            I Understand
          </button>
        </div>
      </section>
    </article>
  );
};

export default BetaAlert;
