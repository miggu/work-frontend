import React from "react";

const FormFieldInputCheckbox = ({label, title, inputChange, value}) => (
  <div className="form-group">
    <input
      onChange={inputChange}
      type="checkbox"
      name={label}
      id={label}
      defaultChecked={value}
    /><label htmlFor={label} style={{ lineHeight: "26px" }}>{title}</label>
  </div>
)

export default FormFieldInputCheckbox;