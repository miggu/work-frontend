import React from "react";


// IN PROGRESS

const TagGallery = ({
  tags,
  fillColour,
  componentWrapperClass,
  target = "_blank"
}) => {
  return (
    <ul className={componentWrapperClass}>
      {tags.map((tag, index) => (
        <li key={index} className={`${componentWrapperClass}__item`}>
          <a
            className={`${componentWrapperClass}__link ${componentWrapperClass}__link--${tag} btn btn--tag`}
            rel="noopener noreferrer"
            href="/"
          >
          {tag}
          </a>

        </li>
      ))}
    </ul>
  );
};

export default TagGallery;