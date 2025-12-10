import React from 'react';
import { Link } from 'react-router-dom';

const ViewMore = ({message="View More", to="#", onClick}) => {
  return (
    <Link
      className={`btn btn--outlined btn--view-more`}
      to={to}
      onClick={onClick}
    >
      {message}
    </Link>
  );
};

export default ViewMore;