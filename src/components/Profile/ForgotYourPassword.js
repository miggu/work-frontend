import React, { useState, useContext } from "react";
import Loader from "../Loader"
import ProfileContext from "../../context/ProfileContext";
import FormFieldInputText from "../../components/forms/FormFieldInputText";

const ForgotYourPassword = () => {
  const [registrationStatus, setRegistrationStatus] = useState("neutral");
  const [email, setEmail] = useState("");

  const { sendResetPasswordRequest } = useContext(ProfileContext);

  const handleForgotYourPassword = e => {
    setRegistrationStatus("processing");
    e.preventDefault();
    sendResetPasswordRequest({ email })
      .tap(() => setRegistrationStatus("success"))
      .catch(() => setRegistrationStatus("failure"));
  };

  const handleInputChange = e => {
    setEmail(e.target.value);
  };

  return (
    <>
      <p>Please enter email to start password recovery:</p>
      <form className="user__form form-main" style={{padding: 0, width: '100%'}}>
        <div className="form-group">
          <FormFieldInputText 
              label='email'
              inputChange={handleInputChange}
              value={email}
              title='Email Address:'
              placeholder="Enter Your Email Address"
              autocomplete="off"
            />
          <input
            className="btn btn--submit btn--medium btn--cta"
            onClick={handleForgotYourPassword}
            type="submit"
            value="Submit"
          />
        </div>
      </form>

      {registrationStatus === "processing" && (
        <div style={{ color: "green", fontSize: "14px" }}>
          <Loader />
        </div>
      )}

      {registrationStatus === "success" && (
        <div style={{ color: "green", fontSize: "16px" }}>
          Please check your email inbox (and junk mail too) for further
          instructions
        </div>
      )}
      {registrationStatus === "failure" && (
        <div style={{ color: "red", fontSize: "16px" }}>
          Sorry, password could not be reset, did you enter wrong email?
        </div>
      )}
    </>
  );
};

export default ForgotYourPassword;

