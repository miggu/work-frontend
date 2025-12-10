import React from "react";

const Header = ({ level = "h1", text }) => {
  let Element = level;
  return <Element className="page-builder__header">{text}</Element>;
};

export default Header;