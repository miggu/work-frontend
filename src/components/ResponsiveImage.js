import React, { useContext } from 'react';
import ThemeContext from '../context/Theme';
import Image from './Image';

// For styling purposes this would be referred to as cta-card

const ResponsiveImage = ({
  url: imgLarge = '',
  url_medium: imgMed = '',
  url_small: imgSmall = '',
  responsiveness = 'none',
  extraClass="",
  ...props
}) => {

  const { amp } = useContext(ThemeContext);
  return amp ? (
    <Image
      src={imgMed}
      {...props}
      ampProps={{ width: 1200, height: 675, layout: "responsive" }}
    />
  ) : (

<>

    { responsiveness === "smallOnDesktop" ? (

      <picture>
        <source media="(min-width: 992px)" srcSet={ imgSmall || imgLarge } />
        <source media="(min-width: 768px)" srcSet={ imgMed || imgLarge } />
        <source media="(max-width: 767px)" srcSet={ imgMed || imgLarge } />
        <Image
          src={ imgMed || imgLarge }
        />
      </picture>

    ) : responsiveness === "largeOnDesktop" ? (

      <picture>
        <source media="(min-width: 992px)" srcSet={ imgLarge || imgMed} />
        <source media="(min-width: 768px)" srcSet={ imgMed || imgLarge } />
        <source media="(max-width: 767px)" srcSet={ imgSmall || imgMed || imgLarge } />
        <Image
          src={ imgMed || imgLarge }
        />
      </picture>

    ) : (

      <picture>
        <Image
          src={ imgMed || imgLarge }
        />
      </picture>

    )}

</>

  );
};

export default ResponsiveImage;
