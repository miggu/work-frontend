import React, { useContext } from 'react';
import ResponseContext from '../context/Response';
import Error404 from "../pages/static/Error404";

const NotFound = ({ status = 404 }) => {
  const { setStatus } = useContext(ResponseContext);

  setStatus(status);

  return <Error404 />
};

export default NotFound;
