import React from "react";

const SizeSelectorRange = ({ affiliateAvailableSizes = [] }) => {
  
  const range = affiliateAvailableSizes.map( (size ,i ) => <li key={i} className="">{size}</li>)
  return <ul className="cta-card__affiliate-size-group">{range}</ul>;
};

export default SizeSelectorRange;