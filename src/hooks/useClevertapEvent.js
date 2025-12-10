import { useEffect, useRef, useContext } from 'react';

import TrackingContext from '../context/Tracking';

const useClevertapEvent = ( ctevent, data = {} ) => {
  const { clevertap } = useContext(TrackingContext);

  const clevertapRef = useRef(clevertap);

  useEffect(() => {
    clevertapRef.current = clevertap;
  });

  const dataJson = JSON.stringify(data);

  useEffect(() => {
    const clevertap = clevertapRef.current;
    const data = JSON.parse(dataJson);

    if( Object.values(data).filter( value => value === undefined ).length === 0 )
    {
      clevertap.event.push( ctevent, data );
    }
  }, [ctevent, dataJson] );
};

export default useClevertapEvent;
