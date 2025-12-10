import React from 'react'

const SizeAvailability = ( {sizes} ) => {
 return (
   <div className="size-availability">
     <ul className="size-availability__list">
       <li className="size-availability__intro-text btn btn--sizes ">
         Select Size:
       </li>
       {sizes.map(size => (
         <li className="btn btn--sizes size-availability__size" key={size}>
           {size}
         </li>
       ))}
     </ul>
   </div>
 );
}

export default SizeAvailability;
