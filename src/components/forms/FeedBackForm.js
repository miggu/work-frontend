import React, { useState} from "react";
import Promise from "bluebird";

import env from "@beam-australia/react-env";
import axios from "axios";
import Loader from "../../components/Loader";
import LoadingSpinner from "../../components/LoadingSpinner";

import FormFieldButton from "./FormFieldButton";
import FormFieldInputText from "./FormFieldInputText";
import FormFieldInputTextArea from "./FormFieldInputTextArea";
import * as yup from "yup";

const ZendeskApi = axios.create({
  baseURL: `${env("ZENDESK_API")}.zendesk.com/api/v2`,
  validateStatus: status => status >= 200 && status < 300
});

const ContactForm = () => {
  const [requestStatus, setRequestStatus] = useState("neutral");
  const [errors, setErrors] = useState({});
  const [form, setValues] = useState({});



  const contactFormSchema = yup.object().shape({
    name: yup.string().required(),
    email: yup
      .string()
      .email("This is an incorrect email format")
      .required("This is a required field"),
    subject: yup.string().required("This is a required field"),
    message: yup.string().required("Please write a message")
  });

  const handleInputChange = e => {
    const value = e.target.value;
    setValues({ ...form, [e.target.name]: value });
  };

  const handleFormSubmit = async e => {
    e.preventDefault();
    setRequestStatus("processing");

    const validData = await contactFormSchema
      .validate(
        {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message
        },
        { abortEarly: false }
      )
      .catch(handleFormErrors);

    validData &&
      Promise.resolve(
        ZendeskApi.post("/requests.json", {
          request: {
            requester: { name: form.name },
            subject: `Web Beta Issue : ${form.subject}`,
            comment: {
              body: `User Agent:${navigator.userAgent} -
            Message: ${form.message}`
            },
            email: { email: form.email }
          }
        })
      )
        .tap(() => {
          setRequestStatus("success");
        })
        .catch(error => {
          setRequestStatus("failure");
        });
  };

  const handleFormErrors = ({ inner = [] }) => {
    const errorObject = Object.assign(
      {},
      ...inner.map(({ path, message }) => ({ [path]: message }))
    );

    setErrors(errorObject);

    setRequestStatus("neutral");
  };

  return (
    <section className="site-container">  
      <form className="user__form form-main">
        <div className="form-group">
          <FormFieldInputText
            label="name"
            title={
              <span>
                Name{" "}
                {errors.name ? (
                  <span className="hc-text-red">{errors.name}</span>
                ) : (
                  ""
                )}
              </span>
            }
            className={errors.firstName && "form-error"}
            inputChange={handleInputChange}
            value={form.firstName}
            placeholder="Enter your name"
          />
        </div>
        <div className="form-group">
          <FormFieldInputText
            label="email"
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
            className={errors.lastName && "form-error"}
            inputChange={handleInputChange}
            value={form.lastName}
            placeholder="Enter your email address"
          />
        </div>
        <div className="form-group">
          <FormFieldInputText
            label="subject"
            title={
              <span>
                Subject{" "}
                {errors.subject ? (
                  <span className="hc-text-red">{errors.subject}</span>
                ) : (
                  ""
                )}
              </span>
            }
            className={errors.lastName && "form-error"}
            inputChange={handleInputChange}
            value={form.lastName}
            placeholder={"Enter a message subject"}
          />
        </div>
        <div className="form-group">
          <FormFieldInputTextArea
            label="message"
            title={
              <span>
                Message{" "}
                {errors.subject ? (
                  <span className="hc-text-red">{errors.message}</span>
                ) : (
                  ""
                )}
              </span>
            }
            className={errors.lastName && "form-error"}
            inputChange={handleInputChange}
            value={form.lastName}
          />
        </div>
        {requestStatus === "processing" && (
          <div>
            <Loader />
          </div>
        )}
        {requestStatus === "success" && (
          <div className="form-group hc-text-green">
            <p>Success! Your message has been sent </p>
          </div>
        )}
        {requestStatus === "failure" && (
          <div className="form-group hc-text-red">
            <p>Sorry, there was an unexpected problem sending your message</p>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="submit">
            {requestStatus === "processing" && <LoadingSpinner />}
          </label>
          <div className="form-field">
            <FormFieldButton buttonClick={handleFormSubmit} title="Submit" />
          </div>
        </div>
      </form>
    </section>
  );
};

export default ContactForm;
