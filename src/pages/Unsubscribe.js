import React, { useState, useContext } from 'react';
import qs from 'qs';

import ProfileContext from '../context/ProfileContext';
import LoginForm from '../components/forms/LoginForm';

const Unsubscribe = ({
  location: { search = '' },
}) => {
  const { unsub: email } = qs.parse(search.slice(1));

  const { updateProfile } = useContext(ProfileContext);

  const [unsubscribed, setUnsubscribed] = useState(false);

  const disableEmailConsent = () => updateProfile({
    email_consent_granted: false,
  });

  const onSuccess = () => disableEmailConsent()
        .tap(() => setUnsubscribed(true));

  return unsubscribed ? (
    <article className="site-article hc-fill-height login-view">
      <section className="site-container">
        <div className="flex flex--align-middle flex--columns" style={{ margin: 0 }} >
          <h1>Unsubscribed</h1>
          <p>You have been successfully unsubscribed.</p>
        </div>
      </section>
    </article>
  ) : (
    <article className="site-article hc-fill-height login-view">
      <section className="site-container">
        <div className="flex flex--align-middle flex--columns" style={{ margin: 0 }} >
          <h1>Unsubscribe</h1>
          <p>Please log in to unsubscribe.</p>
          <LoginForm email={email} onSuccess={onSuccess} />
        </div>
      </section>
    </article>
  );
};

export default Unsubscribe;
