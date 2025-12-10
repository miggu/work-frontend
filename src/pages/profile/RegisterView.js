import React, { useState, useContext } from "react";
import { useHistory } from "react-router-dom";

import ProfileContext from "../../context/ProfileContext";
import Loader from "../../components/Loader";
import Icon from "../../components/Icon";
import LoadingSpinner from "../../components/LoadingSpinner";
import RegisterPromoPanel from "../../components/Profile/RegisterPromoPanel";
import FacebookLogin from "react-facebook-login";
import { Link } from "react-router-dom";
import * as yup from "yup";
import env from "@beam-australia/react-env";
import FormFieldInputText from "../../components/forms/FormFieldInputText";

import useClevertapEvent from "../../hooks/useClevertapEvent";
import TrackingContext from "../../context/Tracking";
import { getUrl } from "../../utils";


const RegisterView = () => {
  const page_data = {
    "Page": "Register",
    "Slug": "/register/"
  };
  useClevertapEvent("Page View", page_data);

  const registrationFormSchema = yup.object().shape({
    email: yup
      .string()
      .email("This is an incorrect email format")
      .required("This is a required field"),
    terms_accept: yup
      .boolean()
      .oneOf([true], "Please tick this box to accept our terms and conditions")
  });

  const [requestStatus, setRequestStatus] = useState("neutral");

  const [errors, setErrors] = useState({});
  const [form, setValues] = useState({ email: "", terms_accept: "" });

  const history = useHistory();

  const { facebookLogin, register } = useContext(ProfileContext);

  const { clevertap } = useContext(TrackingContext);

  const ctRegisterTrack = (status, source) => {
    const register_data = {
      "Status": status,
      "Source": source,
      "Page Url": "/register/"
    };

    clevertap.event.push("Register", register_data);
  };

  const handleInputChange = e => {
    setValues({ ...form, [e.target.name]: e.target.value });
  };

  const handleCheckboxChange = e => {
    setValues({ ...form, [e.target.name]: e.target.checked });
  };

  const handleFormErrors = ({ inner = [] }) => {
    const errorObject = Object.assign(
      {},
      ...inner.map(({ path, message }) => ({ [path]: message }))
    );

    setErrors(errorObject);
    setRequestStatus("neutral");
  };

  const handleFormSubmit = async e => {
    // REGISTER
    e.preventDefault();
    setErrors({});
    setRequestStatus("processing");

    // For now we are validating the data onsubmit
    const validData = await registrationFormSchema
      .validate(
        {
          email: form.email,
          terms_accept: form.terms_accept
        },
        { abortEarly: false }
      )
      .catch(handleFormErrors);

    validData &&
      register({ email: form.email })
        .tap(() => setRequestStatus("success"))
        .tap(() => ctRegisterTrack("Success", "Website form"))
        .catch(error =>
          error.request.status === 422
            ? Promise.resolve()
                .then(() => setRequestStatus("failure"))
                .then(() => ctRegisterTrack("Failure", "Website form"))
                .tap(() => console.error(error))
            : Promise.reject(error)
        )
        .catch(error => setRequestStatus("network-failure"));
  };

  const handleFacebookResponse = async ({ accessToken: token }) =>
    facebookLogin({ token })
      .tap(() =>
        history.push({
          pathname: "/profile",
          state: { referrer: "register-confirmation" }
        })
      )
      .tap(() => ctRegisterTrack("Success", "Facebook"));

  return (
    <article className="site-article hc-fill-height register-view">
      <div className="split-screen hc-fill-height">
        <div className="split-left">
          <div className="split-inner flex--align-middle flex--columns">
            <RegisterPromoPanel />
          </div>
        </div>

        <div className="split-right">
          <div className="split-inner flex--columns flex--align-middle">
            <form
              className="user__form form-main user__form--or"
              aria-label="User registration"
            >
              <div className="form-group">
                <FormFieldInputText
                  label="email"
                  inputChange={handleInputChange}
                  value={form.email}
                  title={
                    <span>
                      Email{" "}
                      {errors.email ? (
                        <span className="hc-text-red">{errors.email}</span>
                      ) : (
                        ""
                      )}
                    </span>
                  }
                  placeholder="Enter Your Email Address"
                  autocomplete="off"
                />
              </div>
              <div className="form-group">
                <input
                  onChange={handleCheckboxChange}
                  type="checkbox"
                  name="terms_accept"
                  id="terms_accept"
                  defaultChecked=""
                />
                <label htmlFor="terms_accept">
                  By continuing you agree to our{" "}
                  <Link to="/terms-and-conditions/">
                    terms &amp; conditions
                  </Link>{" "}
                  and <Link to="/privacy-policy/">privacy policy</Link>
                  {errors.terms_accept && (
                    <span className="hc-text-red">{errors.terms_accept}</span>
                  )}
                </label>
              </div>

              {requestStatus === "processing" && (
                <div>
                  <Loader />
                </div>
              )}
              {requestStatus === "success" && (
                <div className="form-group hc-text-green">
                  <p>
                    We've sent you an activation link, please check your inbox.{" "}
                  </p>
                </div>
              )}
              {requestStatus === "network-failure" && (
                <div className="form-group hc-text-red gtm-login-facebook-error">
                  <p>You seem to have lost connection to the internet.</p>
                </div>
              )}
              {requestStatus === "failure" && (
                <div className="form-group hc-text-red">
                  <p>
                    There has been a problem, please try again. Are you sure you
                    have not already registered?
                  </p>
                </div>
              )}
              {requestStatus === "failure-facebook" && (
                <div className="form-group hc-text-red gtm-register-facebook-error">
                  <p>
                    There has problem authenticating with facebook, please try
                    again.
                  </p>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="submit">
                  {requestStatus === "processing" && <LoadingSpinner />}
                </label>
                <input
                  className={`btn btn--medium btn--submit btn--cta animated ${
                    errors.email ? "wiggle" : ""
                  }`}
                  onClick={handleFormSubmit}
                  type="submit"
                  value={
                    requestStatus !== "processing" ? "Continue" : "         "
                  }
                />
              </div>
            </form>

            <FacebookLogin
              appId={env("FACEBOOK_API_KEY")}
              autoLoad={false}
              redirectUri={getUrl("/login")}
              fields="id,email"
              callback={handleFacebookResponse}
              onFailure={e => {
                setRequestStatus("failure-facebook");
                console.error(e);
              }}
              cssClass="btn btn--medium  btn--centered btn--facebook"
              icon={
                <Icon
                  name="facebook"
                  width={20}
                  height={20}
                  fill="white"
                  viewBox="0 0 1792 1792"
                  className="user__form-facebook-logo"
                />
              }
            />

            <p className="profile__forgot">
              Already have an account? <Link to="/login">Click here </Link>
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};

export default RegisterView;
