import React, { useState, useContext, useEffect } from "react";
import ProfileContext from "../../context/ProfileContext";
import FormFieldButton from "../../components/forms/FormFieldButton";
import FormFieldInputText from "../../components/forms/FormFieldInputText";
import FormFieldInputCheckbox from "../../components/forms/FormFieldInputCheckbox";
import Breadcrumb from "../../components/Breadcrumb";
import { Redirect } from 'react-router-dom';

import useClevertapEvent from "../../hooks/useClevertapEvent";
import TrackingContext from "../../context/Tracking";

import * as yup from "yup";

const MyAccountView = () => {
  const { profile, updateProfile, loggedInStatus, logout, fbUser , clearProfileFields,
    deleteUserFromAuth } = useContext(
    ProfileContext
  );

  const page_data = {
    "Page": "My Account",
    "Slug": "/my-account/"
  }
  useClevertapEvent( 'Page View', page_data );

  const { clevertap } = useContext(TrackingContext);

  const ctUpdateProfileTrack = () => {
    const profile_data = {
      Action: "Saved Personal Information"
    };

    clevertap.event.push("Profile", profile_data);
  };

  const [requestStatus, setRequestStatus] = useState("neutral");
  const [deleteAccountMessage, setDeleteAccountMessage] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setValues] = useState(profile);

  useEffect(() => {
    setValues(prevState => {
      return {
        ...prevState,
        ...profile
      };
    });
  }, [profile]);

  const profileFormSchema = yup.object().shape({});

  const handleInputChange = e => {
    const value =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setValues({ ...form, [e.target.name]: value });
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
    e.preventDefault();
    setErrors({});
    setRequestStatus("processing");

    const validData = await profileFormSchema
      .validate(
        {
          first_name: form.first_name,
          last_name: form.last_name
        },
        { abortEarly: false }
      )
      .catch(handleFormErrors);

    validData &&
      updateProfile(form)
        .tap(() => ctUpdateProfileTrack())
        .then(() => setRequestStatus("success"));
  };

  const breadcrumbItems = [
    { pathname: "/profile", name: "My Profile" },
    { pathname: "/profile/my-account", name: "My Account" }
  ];

  return !loggedInStatus ? (
    <Redirect to="/login" />
  ) : (
    <article className="site-article hc-bb hc-fill-height my-account-view">
      <section className="site-container less-padding-top no-padding-bottom">
        <Breadcrumb items={breadcrumbItems} />
      </section>
      <section className="site-container no-padding-top">
        <div className="page-title hc-tac">
          <h1>My Account</h1>
        </div>
        {deleteAccountMessage ? (
          <div className="form-group">
            <h2 style={{ textAlign: "center", fontSize: "20px" }}>
              We are very sorry to see you go!
            </h2>
            <p style={{ textAlign: "center", paddingTop: "15px" }}>
              Please note that after completing this action all your data will
              be erased and you will not be able to undo this action
            </p>

            <button
              className="btn btn--outlined btn--white btn--cta btn--red"
              onClick={() =>
                clearProfileFields()
                  .then(() => fbUser || deleteUserFromAuth())
                  .then(() => logout())
             
              }
            >
              I want to delete my account
            </button>
          </div>
        ) : (
          <form className="user__form form-main">
            <div className="form-group">
              <h2 className="alt-type">Personal Info</h2>
              <FormFieldInputText
                label="first_name"
                title="First name:"
                className={errors.first_name && "form-error"}
                inputChange={handleInputChange}
                value={form.first_name}
                placeholder={profile.first_name}
                iconName="edit"
              />
              <FormFieldInputText
                label="last_name"
                title="Last name:"
                className={errors.last_name && "form-error"}
                inputChange={handleInputChange}
                value={form.last_name}
                placeholder={profile.last_name}
                iconName="edit"
              />
            </div>
            <div className="form-group">
              <h2 className="alt-type">Contact Details</h2>
              <FormFieldInputText
                label="email"
                title="Email:"
                className=""
                inputChange={fbUser ? () => {} : handleInputChange}
                value={form.email}
                placeholder={profile.email}
                iconName={fbUser ? `facebook` : `edit`}
              />
              <FormFieldInputText
                label="phone_number"
                title="Phone number:"
                className=""
                inputChange={handleInputChange}
                value={form.phone_number}
                placeholder={profile.phone_number}
                iconName="edit"
              />
              {/* <FormFieldInputText
              label="shoe_size"
              title="Shoe Size:"
              className=""
              inputChange={handleInputChange}
              value={form.shoe_size}
              placeholder={profile.shoe_size}
              iconName="edit"
            /> */}
              {requestStatus === "success" && (
                <div
                  style={{ margin: "20px 0", color: "green", fontSize: "14px" }}
                >
                  You have successfully updated your profile data
                </div>
              )}
            </div>
            <div className="form-group">
              <h2 className="alt-type">Notifications</h2>
              <FormFieldInputCheckbox
                label="email_consent_granted"
                title="Contact me via email"
                inputChange={handleInputChange}
                value={form.email_consent_granted}
              />
              <FormFieldInputCheckbox
                label="mobile_consent_granted"
                title="Push notifications"
                inputChange={handleInputChange}
                value={form.mobile_consent_granted}
              />
            </div>
            <div className="form-field">
              <FormFieldButton
                buttonClick={handleFormSubmit}
                title="Save Profile"
              />
              <FormFieldButton
                buttonClick={() => logout()}
                title="Log out"
                redAlternative
              />
              <button
                className="btn btn--outlined btn--white btn--cta btn--grey"
                onClick={() => {
                  setDeleteAccountMessage(true);
                }}
              >
                Delete my account
              </button>
            </div>

            {/* <div className="form-field">
            <label className="" htmlFor="submit">
              {requestStatus === "processing" && <LoadingSpinner />}
            </label>
            <input
              className={`btn btn--medium btn--submit btn--cta animated ${
                errors.email ? "wiggle" : ""
              }`}
              onClick={handleFormSubmit}
              type="submit"
              value={
                requestStatus !== "processing" ? "Update Data" : "         "
              }
            />
          </div> */}
          </form>
        )}
        <h1>
          {errors.email} <br /> {errors.password}
        </h1>
      </section>
    </article>
  );
};

export default MyAccountView;
