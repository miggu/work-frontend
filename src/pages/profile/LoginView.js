import React, { useState } from "react";
import { Link } from 'react-router-dom';

import ForgotYourPassword from "../../components/Profile/ForgotYourPassword";

import LoginForm from '../../components/forms/LoginForm';

import useClevertapEvent from "../../hooks/useClevertapEvent";

const LoginView = () => {
  const page_data = {
    Page: "Login",
    Slug: "/login/"
  };
  useClevertapEvent("Page View", page_data);

  const [showForgetYourPassword, setShowForgetYourPassword] = useState(false);

  return (
    <article className="site-article hc-fill-height login-view">
      <section className="site-container">
        <div
          className="flex flex--align-middle flex--columns"
          style={{ margin: 0 }}
        >
          {showForgetYourPassword ? <ForgotYourPassword /> : (
            <>
              <LoginForm />

              <div className="profile__login-options">
                <p className="profile__need-account">
                  Need an account? <Link to="/register">Register here</Link>
                </p>

                <p className="profile__forgot">
                  <span
                    onClick={() => {
                      setShowForgetYourPassword(true);
                    }}
                    className="user__form-links"
                  >
                    Forgot your password{" "}
                  </span>
                </p>
              </div>
            </>
          )}
        </div>
      </section>
    </article>
  );
};

export default LoginView;
