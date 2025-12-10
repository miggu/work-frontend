import React from 'react';
import { Link } from 'react-router-dom';

import useClevertapEvent from '../../hooks/useClevertapEvent';
import Meta from "../../components/Meta";

const Error404 = () => {

	const page_data = {
		"Page": "404 Error",
  }

  const meta_data = {
    title: "Page not found | The Sole Supplier",
  };
	useClevertapEvent( 'Page View', page_data );

	return (
    <>
      <Meta {...meta_data} />

      <div>
        <div className="site-container site-container--404">
          <div className="flex flex--center flex--columns">
            <h1 className="post__title post__title--static post__title--404 h1">
              404
            </h1>
            <p>The page you were looking for doesn't seem to exist</p>
            <div className="back--btn">
              <Link className="btn btn--outlined btn--outlined-white" to="/">
                Back to home
              </Link>
            </div>
          </div>
        </div>
        <div className="site-container">
          <div className="article">
            <div className="flex">
              <article className="article__copy sm-12">
                <section>
                  <h2 className="static-sub-header static-sub-header--404">
                    Company Info
                  </h2>
                </section>
              </article>
              <article className="article__copy sm-12 md-6" id="contact">
                <section>
                  <p>
                    The Sole Supplier Limited is a registered company in England
                    and Wales with company number 09098756
                  </p>
                </section>
              </article>
              <article className="article__copy sm-12 md-6" id="contact">
                <section>
                  <p>
                    The Sole Supplier
                    <br />
                    70 CKR House
                    <br />
                    East Hill
                    <br />
                    Dartford
                    <br />
                    DA11RZ
                    <br />
                    info@thesolesupplier.co.uk
                  </p>
                </section>
              </article>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Error404;
