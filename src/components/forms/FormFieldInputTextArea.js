import React from "react";

const FormFieldInputTextArea = ({label, title, className = '', inputChange, value, placeholder, autocomplete = 'on', rows = '5'}) => {
  
  return (
    <div className="form-field">
      <label htmlFor={label}>{title}</label>
      <textarea
        className={className}
        onChange={inputChange}
        value={value}
        name={label}
        placeholder={placeholder}
        autoComplete={autocomplete}
        rows={rows}
      />
    </div>
  );
    }
export default FormFieldInputTextArea;