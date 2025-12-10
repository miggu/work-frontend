import React from 'react';
import CarouselHits from "../components/CarouselHits";


const HomeBanner = () => {

 // const [display, setDisplay] = useState('newest');

  return (
    <div className="banner-wrap">
      <div className="banner__selector hc-tac">
        <button
          className="btn btn--no-style"
          onClick={() => {
            //       setDisplay("newest");
          }}
        >
          What's New
        </button>

        <button
          className="btn btn--no-style"
          onClick={() => {
            //         setDisplay("popular");
          }}
        >
          Popular
        </button>
      </div>

      <br />

      <CarouselHits
        arrows = {false}
        breakpoint = {768}
        count={3}
        responsiveness="largeOnDesktop"
        className="carousel--hero carousel--home"
        hitProps={{ showSocialShare: false }}
      />
    </div>
  );
}

export default HomeBanner
