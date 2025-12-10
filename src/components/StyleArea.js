import React from 'react';


const StyleArea = () => {

  return (
    <div style={{ height: "200px" }}>
      <h3 style={{ height: "40px" }}> StyleArea </h3>
      <h4>Buttons</h4>
      <div>
        <a href="/" className="btn btn--outlined">
          Outlined
        </a>
        <a href="/" className="btn btn--footer-overlay">
          Overlay
        </a>
        <a href="/" className="btn btn--available">
          Available
        </a>
        <a href="/" className="btn btn--unavailable">
          Unavailable
        </a>
      </div>
      <h4>Buttons - Medium</h4>
      <div>
        <a href="/" className="btn btn--outlined btn--medium">
          Outlined
        </a>

        <a href="/" className="btn btn--available btn--medium">
          Available
        </a>
        <a href="/" className="btn btn--unavailable btn--medium">
          Unavailable
        </a>
        <a href="/" className="btn btn--icon btn--outlined btn--medium">
          With Logo
        </a>
      </div>
    </div>
  );


}


export default StyleArea;