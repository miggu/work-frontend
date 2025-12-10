import React, { useContext, useState } from "react";
import ProfileContext from "../../context/ProfileContext";
import Breadcrumb from "../../components/Breadcrumb";
import { Redirect } from 'react-router-dom';

const calculateShoeSizes = (from = 0, to = 10) => {
  const numbers = [];
  for (var i = from; i <= to; i++) {
    numbers.push(i);
    numbers.push(i + 0.5);
  }
  return numbers;
}
const ShoeSizeView = () => {
  const { profile, loggedInStatus, updateProfile } = useContext(ProfileContext);

  const shoeSizes = calculateShoeSizes(3.5, 15);
  const [currentSize, setCurrentSize] = useState(profile.shoe_size || 3.5) 

  const breadcrumbItems = [
    { pathname: "/profile", name: "My Profile" },
    { pathname: "/profile/shoe-size", name: "Shoe Size" }
  ];

  const onSizeClick = (e) => {
    setCurrentSize(e.currentTarget.value);
    updateProfile({shoe_size: e.currentTarget.value});
  }

  return !loggedInStatus ? (
    <Redirect to="/login" />
  ) : (
    <article className="site-article hc-bb hc-fill-height shoe-size-view">
      <section className="site-container less-padding-top no-padding-bottom">
        <Breadcrumb items={breadcrumbItems} />
      </section>
      <section className="site-container no-padding-top">
        <div className="page-title hc-tac">
          <h1>Shoe Size</h1>
        </div>
        <div className="shoe-size-block">
          {shoeSizes.map(size => (
            <input key={size} type="button" onClick={onSizeClick} value={size} className={`cta-card__btn btn btn--medium btn--sizes ${size === currentSize && 'selected'}`}/>)
          )}
        </div>
        <section className="site-container padding-top hc-tac">
          <p>Your current shoe size is : {currentSize}</p>
        </section>
      </section>
    </article>
  );
};

export default ShoeSizeView;
