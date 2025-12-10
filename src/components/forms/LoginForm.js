import React, { Fragment, useState, useEffect, useContext } from 'react';
import { useLocation, useHistory } from 'react-router-dom';

import env from "@beam-australia/react-env";
import FacebookLogin from 'react-facebook-login';

import * as yup from "yup";

import ProfileContext from '../../context/ProfileContext';
import TrackingContext from '../../context/Tracking';

import FormFieldInputText from './FormFieldInputText';
import Loader from '../Loader';
import LoadingSpinner from '../LoadingSpinner';
import Icon from "../Icon";

import { getUrl } from "../../utils";

const Processing = () => (
  <div>
    <Loader />
  </div>
);

const Success = () => (
  <div className="form-group hc-text-green">
    <p>Success! You are now logged in </p>
  </div>
);

const Failure = () => (
  <div className="form-group hc-text-red">
    <p>Incorrect password and/or email used. Please try again.</p>
  </div>
);

const NetworkFailure = () => (
  <div className="form-group hc-text-red gtm-login-facebook-error">
    <p>You seem to have lost connection to the internet.</p>
  </div>
);

const FacebookFailure = () => (
  <div className="form-group hc-text-red gtm-login-facebook-error">
    <p>There has problem authenticating with facebook, please try again.</p>
  </div>
);

const statusComponents = {
  processing: Processing,
  success: Success,
  failure: Failure,
  'network-failure': NetworkFailure,
  'failure-facebook': FacebookFailure,
};

const LoginForm = ({
  email: defaultEmail,
  onSuccess: onSuccessOverride,
}) => {
  const history = useHistory();
  const { pathname } = useLocation();
  const { clevertap } = useContext(TrackingContext);

  const { login, facebookLogin, loggedInStatus } = useContext(ProfileContext);

  const onSuccess = onSuccessOverride ? onSuccessOverride :
        () => history.push('/profile');

  useEffect(() => {
    if (loggedInStatus) onSuccess();
  }, [loggedInStatus, onSuccess]);

  const [requestStatus, setRequestStatus] = useState('neutral');
  const [errors, setErrors] = useState({});

  const [form, setValues] = useState({
    email: defaultEmail || '', password: '',
  });

  const ctLoginTrack = (status, source) => {
    const pageData = {
      'Status': status,
      'Source': source,
      'Page Url': pathname,
    };

    clevertap.event.push('Login', pageData);
  };

  const handleInputChange = e => {
    setValues({ ...form, [e.target.name]: e.target.value });
  };

  const handleFormErrors = ({ inner = [] }) => {
    const errorObject = Object.assign(
      {}, ...inner.map(({ path, message }) => ({ [path]: message })));

    setErrors(errorObject);
    setRequestStatus('neutral');
  };

  const loginFormSchema = yup.object().shape({
    email: yup
      .string()
      .email('This is an incorrect email format')
      .required('This is a required field'),
    password: yup
      .string()
      .min(8, 'Password is too short, it must be at least 8 characters long')
      .required('This is a required field')
  });

  const handleFormSubmit = async e => {
    // LOGIN
    e.preventDefault();
    setRequestStatus('processing');

    const validData = await loginFormSchema
          .validate({ email: form.email, password: form.password },
                    { abortEarly: false })
          .catch(handleFormErrors);

    validData && login({ email: form.email, password: form.password })
      .tap(() => ctLoginTrack('Success', 'Website form'))
      .catch(error =>
             error.request.status === 403
             ? Promise.resolve()
             .then(() => setRequestStatus('failure'))
             .then(() => ctLoginTrack('Failure', 'Website form'))
             : Promise.reject(error))
      .catch(error => setRequestStatus('network-failure'));
  };

  const emailTitle = (
    <span>
      Email{" "}
      {errors.email ? (
        <span className="hc-text-red">{errors.email}</span>
      ) : ("")}
    </span>
  );

  const passwordTitle = (
    <span>
      Password{" "}
      {errors.password ? (
        <span className="hc-text-red">{errors.password}</span>
      ) : ("")}
    </span>
  );

  const facebookIcon = (
    <Icon
      name="facebook"
      width={20}
      height={20}
      fill="white"
      viewBox="0 0 1792 1792"
      className="user__form-facebook-logo"
      />
  );

  const handleFacebookResponse = async ({ accessToken: token }) => (
    facebookLogin({ token })
      .tap(() => ctLoginTrack('Success', 'Facebook')));

  const Status = requestStatus in statusComponents
        ? statusComponents[requestStatus] : Fragment;

  return (
    <>
      <form className="user__form form-main user__form--or"
            aria-label="User login"
            style={{ padding: 0, width: "100%" }}>
        <div className="form-group">
          <FormFieldInputText
            label="email"
            inputChange={handleInputChange}
            value={form.email}
            title={emailTitle}
            className={errors.email && "form-error"}
            placeholder="Enter Your Email Address"
            autocomplete="off"
            />
        </div>
        <div className="form-group">
          <FormFieldInputText
            label="password"
            isPassword={true}
            inputChange={handleInputChange}
            value={form.password}
            title={passwordTitle}
            className={errors.password && "form-error"}
            placeholder="Enter your password"
            autocomplete="off"
            />
        </div>

        <Status />

        <div className="form-group">
          <label className="loading-spinner" htmlFor="submit">
            {requestStatus === "processing" && <LoadingSpinner />}
          </label>
          <input
            className={`btn btn--medium btn--submit btn--cta gtm--regular animated ${
             errors.email ? "wiggle" : ""
            }`}
            onClick={handleFormSubmit}
            type="submit"
            value={requestStatus !== "processing" ? "Continue" : "         "}
            />
        </div>
      </form>
      <FacebookLogin
        appId={env('FACEBOOK_API_KEY')}
        autoLoad={false}
        redirectUri={getUrl(pathname)}
        fields="id,email"
        callback={handleFacebookResponse}
        onFailure={e => {
          setRequestStatus('failure-facebook');
          console.error(e);
        }}
        cssClass="btn btn--medium btn--centered btn--facebook"
        icon={facebookIcon}
        />
    </>
  );
};

export default LoginForm;
