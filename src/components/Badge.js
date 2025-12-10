import React from 'react'


// as bages can be found in any custom post type, the wrapperClass will be where it will be found
const Badge = ({badge: {colour, text, primary, secondary}, wrapperClass}) => {
  return (
    <span
      className={`badge ${wrapperClass}__badge badge--${text}`}
      style={{
        color: colour,
        backgroundImage: `linear-gradient(to right, ${primary} , ${secondary})`
      }}
    >
      {text}
    </span>
  );
}

export default Badge;
