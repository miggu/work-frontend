import React from "react";
import { Link } from "react-router-dom";


const ReportABug = ({path}) => {
  return (
    <>
      <div
        className="report-a-bug"
        style={{
          position: "fixed",
          bottom: "36px",
          right: "20px",
          zIndex: 100000,
          border: "2px solid #000000",
          padding: "10px",
          borderRadius: "50%",
          height: "40px",
          width: "40px",
          background: "#FFFFFF",
          cursor: "pointer"
        }}
      >
        <Link to={path}>
          <svg
            version="1.1"
            id="Layer_1"
            x="0px"
            y="0px"
            width="24px"
            style={{ marginLeft: "8px", marginTop: "10px" }}
            viewBox="0 0 462 336"
            enableBackground="new 0 0 46 33"
            fill="#FFFFFF"
          >
            <rect x="84" fill="#000000" width="42" height="42" />
            <rect x="126" y="42" fill="#000000" width="42" height="42" />
            <rect x="84" y="84" fill="#000000" width="42" height="42" />
            <rect x="42" y="126" fill="#000000" width="42" height="42" />
            <rect y="84" fill="#000000" width="42" height="42" />
            <rect y="42" fill="#000000" width="42" height="42" />
            <rect y="126" fill="#000000" width="42" height="42" />
            <rect x="42" y="168" fill="#000000" width="42" height="42" />
            <rect y="168" fill="#000000" width="42" height="42" />
            <rect x="42" y="210" fill="#000000" width="42" height="42" />
            <rect x="84" y="126" fill="#000000" width="42" height="42" />
            <rect x="84" y="168" fill="#000000" width="42" height="42" />
            <rect x="84" y="210" fill="#000000" width="42" height="42" />
            <rect x="84" y="252" fill="#000000" width="42" height="42" />
            <rect x="42" y="294" fill="#000000" width="42" height="42" />
            <rect x="126" y="84" fill="#000000" width="42" height="42" />
            <rect x="168" y="84" fill="#000000" width="42" height="42" />
            <rect x="210" y="84" fill="#000000" width="42" height="42" />
            <rect x="252" y="84" fill="#000000" width="42" height="42" />
            <rect x="294" y="42" fill="#000000" width="42" height="42" />
            <rect x="336" fill="#000000" width="42" height="42" />
            <rect x="294" y="84" fill="#000000" width="42" height="42" />
            <rect x="336" y="84" fill="#000000" width="42" height="42" />
            <rect x="420" y="84" fill="#000000" width="42" height="42" />
            <rect x="420" y="42" fill="#000000" width="42" height="42" />
            <rect x="420" y="126" fill="#000000" width="42" height="42" />
            <rect x="420" y="168" fill="#000000" width="42" height="42" />
            <rect x="336" y="126" fill="#000000" width="42" height="42" />
            <rect x="336" y="168" fill="#000000" width="42" height="42" />
            <rect x="336" y="210" fill="#000000" width="42" height="42" />
            <rect x="378" y="126" fill="#000000" width="42" height="42" />
            <rect x="378" y="168" fill="#000000" width="42" height="42" />
            <rect x="378" y="210" fill="#000000" width="42" height="42" />
            <rect x="336" y="252" fill="#000000" width="42" height="42" />
            <rect x="378" y="294" fill="#000000" width="42" height="42" />
            <rect x="126" y="210" fill="#000000" width="42" height="42" />
            <rect x="168" y="210" fill="#000000" width="42" height="42" />
            <rect x="210" y="210" fill="#000000" width="42" height="42" />
            <rect x="252" y="210" fill="#000000" width="42" height="42" />
            <rect x="294" y="210" fill="#000000" width="42" height="42" />
            <rect x="126" y="168" fill="#000000" width="42" height="42" />
            <rect x="168" y="168" fill="#000000" width="42" height="42" />
            <rect x="210" y="168" fill="#000000" width="42" height="42" />
            <rect x="252" y="168" fill="#000000" width="42" height="42" />
            <rect x="294" y="168" fill="#000000" width="42" height="42" />
            <rect x="168" y="126" fill="#000000" width="42" height="42" />
            <rect x="210" y="126" fill="#000000" width="42" height="42" />
            <rect x="252" y="126" fill="#000000" width="42" height="42" />
          </svg>
        </Link>
      </div>
    </>
  );
};

export default ReportABug;
