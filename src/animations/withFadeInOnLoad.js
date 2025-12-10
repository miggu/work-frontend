import React, { useEffect, useState } from 'react';

const withFadeInOnLoad = ( WrappedComponent ) => props => {

    const [mounted, setMounted] = useState(false)

    useEffect(() => {
      setMounted(true)
    }, [setMounted]);

    return (
      <div className={`animate-fade-in ${mounted && "visible"}`}>
        <WrappedComponent {...props} />
      </div>
    );
  }

export default withFadeInOnLoad;
