import React, { useEffect } from "react";

const Modal = ({ on, children }) => {
  useEffect(() => {
    const handler = ({ keyCode }) => keyCode === 27;
    document.addEventListener("keyup", handler);
    return () => document.removeEventListener("keyup", handler);
  });

  return (
    <div className={`overlay ${on ? "overlay--active" : ""}`}>
      {on ? children : null}
    </div>
  );
};

export default Modal;
