import React, { useState, useContext } from "react";
import queryString from "query-string";
import ProfileContext from "../../context/ProfileContext";
import Loader from "../../components/Loader";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/Breadcrumb";
import * as yup from "yup";
import FormFieldInputText from "../../components/forms/FormFieldInputText";

import useClevertapEvent from '../../hooks/useClevertapEvent';

const ResetPasswordView = ({ location, history }) => {

  const page_data = {
    "Page": "Reset Password",
    "Slug": "/reset-password/"
  }
  useClevertapEvent( 'Page View', page_data );

  let resetPasswordFormSchema = yup.object().shape({
    password: yup
      .string()
      .min(8, "Password is too short, it must be ast least 8 characters long")
      .required("This is a required field")
  });

  const values = queryString.parse(location.search);
  const emailResetToken = values.token;

  const [requestStatus, setRequestStatus] = useState("neutral");

  const [errors, setErrors] = useState({});
  const [form, setValues] = useState({ password: "" });

  const { resetPassword } = useContext(ProfileContext);

  const handleInputChange = e => {
    setValues({ ...form, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async e => {
    // SENDING TOKEN + NEW PASSWORD
    e.preventDefault();
    setErrors({});
    setRequestStatus("processing");

    const validData = await resetPasswordFormSchema
      .validate({ password: form.password }, { abortEarly: false })
      .catch(handleFormErrors);

    validData &&
      resetPassword({ token: emailResetToken, password: form.password })
        .tap(() => setRequestStatus("success"))
        .catch(error => {
          console.error(error);
          setRequestStatus("failure")
        });
  };

  const handleFormErrors = ({ inner = [] }) => {
    const errorObject = Object.assign(
      {}, ...inner.map(({ path, message }) => ({ [path]: message })));

    setErrors(errorObject);

    setRequestStatus("neutral");
  };

  return (
    <article className="site-article hc-bb hc-fill-height">
      <section className="site-container no-padding">
        <Breadcrumb>
          <Link to="/profile">My Profile</Link>
        </Breadcrumb>
      </section>
      <section className="site-container">
        <div className="page-title hc-tac">
          <h1>Reset Password</h1>
        </div>
        <form
          className="user__form form-main"
          aria-label="Reset Password"
          style={{ padding: `50px 0 0 0` }}
        >
          
          <div className="form-group">
            <FormFieldInputText
              label="password"
              isPassword={true}
              inputChange={handleInputChange}
              value={form.password}
              title={
                <span>
                  New Password (8 characters or more):{" "}
                  {errors.password ? (
                    <span className="hc-text-red">{errors.password}</span>
                  ) : (
                    ""
                  )}
                </span>
              }
              className={errors.password && "form-error"}
              placeholder="Enter a new password"
              autocomplete="off"
            />
          </div>

          {requestStatus === "processing" && (
            <div>
              <Loader />
            </div>
          )}
          {requestStatus === "success" && (
            <div className="form-group hc-text-green">
              <p>
                You have successfully changed your password.{" "}
                <Link to="/login">Login</Link> with your new password.
              </p>
            </div>
          )}
          {requestStatus === "failure" && (
            <div className="form-group hc-text-red">
              <p>Your password could not be changed. Please try again</p>
            </div>
          )}

          <div className="form-group">
            <input
              className="btn btn--medium btn--submit btn--cta"
              onClick={handleFormSubmit}
              type="submit"
              value="Save"
            />
          </div>
        </form>
      </section>
    </article>
  );
};

export default ResetPasswordView;
