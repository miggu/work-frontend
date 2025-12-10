import React from 'react';


export default ({
  children, 
  className,
  renderAs,
  color,
  size,
  isStatic,
  disabled,
  onClick,
  rounded,
  href,
  ...allProps }) => {

    const props = allProps;
    let Element = isStatic ? 'span' : renderAs;

    
      return (
        <Element
          {...props}
          disabled={disabled}
          onClick={disabled ? undefined : onClick}
          className={className}
          style={{ background:color }}

        >
        {children}
        </Element>
        )
  }



