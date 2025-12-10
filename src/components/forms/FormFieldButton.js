import React from "react";

const FormFieldButton = ({ buttonClick, title, redAlternative }) => (
    <input
      className={`btn btn--outlined btn--white btn--cta ${redAlternative ? 'btn--red' : 'btn--grey'}`}
      onClick={buttonClick}
      type="button"
      value={title}
    />
  )

export default FormFieldButton;
