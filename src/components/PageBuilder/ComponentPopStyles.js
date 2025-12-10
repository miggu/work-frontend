import React, { useContext, useMemo } from 'react';
import DataContext from '../../context/Data';
import Carousel from '../Carousel';

const ComponentPopStyles = ({
  type = 'sub-brand',
  ...props
}) => {

  const { brands = {} } = useContext(DataContext);

  const subbrands = useMemo( ()=> Object.values(brands)
      .filter(({ type }) => type === `sub-brand` )
      .sort(({ popular_order: a }, { popular_order: b }) => b - a)
      .slice(0, 12)
    , [brands] );

  return (
    <div className={`page-builder__popstyles`}>

      <Carousel
        slidesToShow={4}
        slidesToScroll={2}
        centerMode={false}
        count={12}
        arrows={false}
        dots={true}
        className="carousel--small-slides"
        showUserInteraction={false}
        pageBuilderClass="pb-popstyles"
        mobile={{ slidesToShow: 2,  slickGoToIndex: 1, arrows: true, dots: false }}
        ampProps={{ height: 360, width:650, layout: "responsive", type:"slides" }}
        data={subbrands} />
    </div>
  );
};

export default ComponentPopStyles;
