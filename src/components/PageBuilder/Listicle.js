import React, { useContext } from 'react';
import DataContext from '../../context/Data';
import Affiliate from "../Affiliate";
import ResponsiveImage from '../ResponsiveImage';

const Listicle = ({
  header,
  cta: {
    affiliate,
    cta_url = "",
    cta_copy,
    price: { regular, sale } = {},
    campaign
  } = {},
  listicle_no: number,
  image: {
    url: imageurl,
    url_medium: imageurlmedium,
    alt: imagealt
  } = {},
  wrapperClass = "",
  parentProps: { date = {}, slug = "", name = "" } = {},

  ...props
}) => {

  const { affiliates = {} } = useContext(DataContext);

  return (
    <div className={`page-builder__listicle ${wrapperClass}`}>

      <ResponsiveImage
        alt={imagealt}
        url={imageurl}
        url_small={imageurlmedium}
        responsiveness="largeOnDesktop"
        className="page-builder__listicle-image"
        loading="lazy"
        ampProps={{ width: 1600, height: 900, layout: 'responsive' }}
        />

      <div className="page-builder__listicle-content">
        <span className="page-builder__listicle-number">{number}</span>
        <h3 className="page-builder__listicle-header">{header}</h3>

        {affiliate && (
          <Affiliate
            button_position={number}
            cta_copy={cta_copy}
            date={date}
            stock="in-stock"
            availability="available"
            article_title={name}
            article_slug={slug}
            size="small"
            wrapperClass="page-builder__listicle-card"
            affiliate={affiliates[affiliate]}
            product_url={cta_url}
            price={regular}
            objectID={`article:${slug}`}
            discount_code={{ price: sale, isOnGoingDiscount: true}}
            campaign_id={campaign}
            {...props}
          />
        )}
      </div>
    </div>
  );
};

export default Listicle;
