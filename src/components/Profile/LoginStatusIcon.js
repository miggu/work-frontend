import React, { useContext } from "react";
import Icon from "../Icon";
import ProfileContext from "../../context/ProfileContext";

const LoginStatusIcon = () => {
const { loggedInStatus} = useContext(ProfileContext);


  
  return (
    <div className="global-header__login-icons">
      <Icon
        name="login"
        width="16"
        height="17"
        viewBox="0 0 16 17"
        fill={loggedInStatus ? "#56BD6F" : "#4D4D4F"}
      />

      <div className="login-info">
        {loggedInStatus ? <span></span> : <span> </span>}
{/* 
        <span className="firstname-l">{firstName}</span>
        <span className="email-l"> {email}</span>  */}
      </div>
      {/* {context.loggedInStatus} */}
    </div>
  );
};

export default LoginStatusIcon;
