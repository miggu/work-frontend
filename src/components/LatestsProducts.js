import React from "react";

const LatestProducts = ({ children, itemsName = "drops" }) => (
         <article className="latest-drops">
           <section className="site-container">
             <h2 className="alt-type">Latest {itemsName}</h2>
             <div className="flex flex--grid">
               {children}
             </div>
           </section>
         </article>
       );

export default LatestProducts;
