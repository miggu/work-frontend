import React from "react";
import ContactForm from "../../components/forms/FeedBackForm";




const Feedback = () => (
  <>
    <div className="site-container static-pages">
      <div className="page-title hc-tac">
        <h1>Report A Bug : </h1>
        <p style={{ paddingTop: "30px" }}>
          Please report on what has gone wrong whilst using the website, the
          more info we can gather the more we can improve the experience for
          you!
          <p style={{ fontWeight: 800, paddingTop: "30px" }}>
            Please let us know with as much detail as possible what you were
            doing when the website had an issue.
          </p>
        </p>
      </div>
      <ContactForm />
    </div>
  </>
);


export default Feedback
