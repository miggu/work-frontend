import React from 'react'
import { Link } from "react-router-dom";



const defaultBrandImage = "https://qa.thesolesupplier.co.uk/wp-content/uploads/2019/05/NIKE-Logo.jpg";


const BrandCard = ({
  hit,
  hit: { name, slug, image: { featured = defaultBrandImage } = "" }
}) => {




  return (
   
      <Link to={`/release-dates/${slug}/`}>
         <article className="brand-card">
        <img className="brand-card__image" alt={name} src={featured} />

    
        <h1>{name}</h1>
       </article>
      </Link>
   
  );
};

export default BrandCard
