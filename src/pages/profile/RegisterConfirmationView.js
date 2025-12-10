import React, { useState, useContext } from "react";
import queryString from "query-string";
import LoadingSpinner from "../../components/LoadingSpinner";
import ProfileContext from "../../context/ProfileContext";
import * as yup from "yup";

import useClevertapEvent from '../../hooks/useClevertapEvent';

const RegisterConfirmationView = ({ location, history }) => {

  const page_data = {
    "Page": "Confirm Registration",
    "Slug": "/confirm-registration/"
  }
  useClevertapEvent( 'Page View', page_data );

  const values = queryString.parse(location.search);
  const [requestStatus, setRequestStatus] = useState("neutral");
  const [errors, setErrors] = useState({});
  const [confirmationStatus, setConfirmationStatus] = useState("neutral");
  // const [redirectToProfile, setRedirectToProfile] = useState(false);
  const emailConfirmationToken = values.token;

  const [form, setValues] = useState({ password: "" });

  let confirmationFormSchema = yup.object().shape({
    password: yup
      .string()
      .min(8, "Password is too short, must be 8 characters long ")
      .required()
  });

  const { confirm } = useContext(ProfileContext);

  const handleFormErrors = ({ inner = [] }) => {
    const errorObject = Object.assign(
      {}, ...inner.map(({ path, message }) => ({ [path]: message })));

    setErrors(errorObject);
    setRequestStatus("neutral");
  };

  const handleInputChange = e => {
    setValues({ ...form, [e.target.name]: e.target.value });
  };

  const sendEmailConfirmationToken = (token, password) => {
    confirm({ token, password })
      .tap(() => history.push({
        pathname: '/profile',
        state: { referrer: 'login-confirmation', values }
      }))
      .catch(error => {
        console.error(error);
        setConfirmationStatus("failure");
      });
  };

  const handleFormSubmit = async e => {
    e.preventDefault();
    setErrors({});
    setRequestStatus("processing");


    // For now we are validating the data onsubmit
    let validData = await confirmationFormSchema
      .validate(
        {
          password: form.password
        },
        { abortEarly: false }
      )
      .catch(handleFormErrors);

    validData && sendEmailConfirmationToken(emailConfirmationToken, form.password);
  };

  return (

    <article className="site-article hc-fill-height login-view">

      <section className="site-container">

        <div className="flex flex--align-middle flex--columns">

          <header className="page__header">
            <h2 className="h2">Thanks for confirming your email address</h2>
          </header>

          <article className="page__content">
            <p>Now you must set a strong password below.</p>
          </article>

          <form className="user__form form-main" aria-label="Change user password">
            <div className="form-group">
              <label htmlFor="password">Password (8 or more characters) {errors.password && <span className="hc-text-red">{errors.password}</span>}</label>
              <input
                className={errors.password && "form-error"}
                onChange={handleInputChange}
                type="password"
                name="password"
                placeholder="Enter a password"
                aria-describedby="error_password"
                autoComplete="off"
              />
            </div>

            {confirmationStatus === "failure" && (
              <div className="form-group hc-text-red" id="error_password">
                Something went wrong. Please try setting another password.                 
              </div>
            )}

            <div className="form-group">
              <label htmlFor="submit" style={{left:'47.5%', top:'36%' }}>
                {requestStatus === "processing" && <LoadingSpinner />}
              </label>
              <input
                className={`btn btn--medium btn--submit btn--cta animated ${
                  errors.email ? "wiggle" : ""
                  }`}
                onClick={handleFormSubmit}
                type="submit"
                id="submit"
                value={
                  requestStatus !== "processing" ? "Continue" : "         "
                }
              />
            </div>
          </form>

        </div>

      </section>

    </article>
  );
};

export default RegisterConfirmationView;
