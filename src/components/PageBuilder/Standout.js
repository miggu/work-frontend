import React from 'react'
import Icon from '../Icon'

const Standout = ({ notify_type, header = "", copy = "" }) => {
  return (
    <div className="page-builder__standout">
      <h2 className="page-builder__standout-title">{header}</h2>
      <p className="page-builder__standout-copy">{copy}</p>
      <a href="/" className="page-builder__standout-btn btn btn--outlined btn--medium  btn--white">



        <Icon
          name="bell-o"
          width={20}
          height={20}
          fill="#4D4D4F"
          viewBox="0 0 1792 1792"
          title="Reminder bell"
        />
        <span>Remind Me</span>
      </a>
    </div>
  );
}

export default Standout
