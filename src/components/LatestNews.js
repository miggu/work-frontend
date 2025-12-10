import React from "react";


export const LatestNews = ({ children }) => ( <article className="site-article hc-gray-bg">
          <section className="site-container">
            <div className="three-items">
              <div className="flex flex__columns flex--center">
                <div className="sm-12 lg-8">
                  <h2 className="alt-type">Recent news</h2>
                  <div className="three-item-holder">
                    {children}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </article>

  );
  


export default LatestNews;
