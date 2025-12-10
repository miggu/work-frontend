import React from 'react';
import CarouselWithThumbs from './../CarouselWithThumbs'

export default ({gallery, index}) => {

    const carouselGalleryData = gallery.reduce((acc, curr) => {
        acc.push( curr.item_type === 'image' ? {

            alt: '',
            item_type: 'image',
            url: curr.image_url_medium,
            url_webp: curr.image_url_medium_webp,
            url_small: curr.image_url_medium,
            url_small_webp: curr.image_url_medium_webp,

        } : curr)
        return acc
    }, []);

    return <CarouselWithThumbs gallery={carouselGalleryData} index={index} type="page-builder__gallery" />
}
