import React, {useState} from 'react';

import Carousel from './Carousel';
import CarouselThumbsNav from './CarouselThumbsNav';

const totalGallery = gallery => {
  // Get the total number of thumbnail images
  const numberImages = gallery.filter(({item_type}) => item_type === 'image').length
  // If totalGallery is greater than 5, then we need to only display 4 images and have a box at end.
  if( numberImages > 5 )
  {
    return numberImages
  }
  else
  {
    return 'no-cover'
  }
}


const CarouselWithThumbs = ({ gallery = [], index = 0, type = '', ...props }) => {
  const [slickGoToIndex, setSlickGoToIndex] = useState(0);

  return (
    <div className={`carousel-with-thumbs__holder ${type}`}>

      <Carousel
        arrows = {true}
        data={gallery}
        {...props}
        slickGoToIndex={slickGoToIndex}
        ampProps={{ id: "carousel-"+index, height: 360, width:650, layout: "responsive", type:"slides" }}/>
      <CarouselThumbsNav
        gallery={gallery}
        numberToShow={ gallery && ( totalGallery(gallery)) }
        setSlickGoToIndex={setSlickGoToIndex}
        index={index}
        ampProps={{ height: 140, width:650, layout: "responsive", type:"slides" }} />

    </div>
  );
}



export default CarouselWithThumbs;
