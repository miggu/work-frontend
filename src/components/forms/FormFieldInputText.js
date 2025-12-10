import React , { useState } from "react";
import Icon from "../../components/Icon";

const FormFieldInputText = ({label, title, className = '', inputChange, value, placeholder, iconName, autocomplete = 'on', isPassword = false}) => {
  
  const [active, setActive] = useState(false);

  return (
    <div className="form-field">
      <label htmlFor={label}>{title}</label>
      <input
        className={className}
        onChange={inputChange}
        value={value}
        type={isPassword ? "password" : "text"}
        name={label}
        placeholder={placeholder}
        autoComplete={autocomplete}
      />
      {iconName && (
        <Icon
          name={iconName}
          style={{ position: "absolute", right: 0 }}
          width={30}
          height={30}
          viewBox="0 0 24 24"
          stroke={active ? `#56BD6F` : `#4D4D4F`}
          onClick={() => {
            setActive(active ? false : true);
          }}
        />
      )}
    </div>
  );
    }
export default FormFieldInputText;