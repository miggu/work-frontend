import React, { useContext } from 'react';
import ResponseContext from '../context/Response';

const InternalError = ({ status = 500 }) => {
  const { setStatus } = useContext(ResponseContext);
  setStatus(status);

  return (
    <h1>Error</h1>
  );
};

export default InternalError;
