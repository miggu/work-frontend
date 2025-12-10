import React, { useContext } from "react";
import ThemeContext from "../context/Theme";
import Image from "./Image";

const FixedImage = ({
  alt,
  extraClass = "",
  priority = ["url_small", "url_medium", "url"],
  ...props
}) => {
  const { amp } = useContext(ThemeContext);

  const urls = priority.filter(prop => prop in props).map(prop => props[prop]);

  const [url] = urls;


  return amp ? (
    <Image
      src={url}
      {...props}
      ampProps={{ width: 1200, height: 675, layout: "responsive" }}
    />
  ) : (
    <Image src={url} alt={alt} {...props} />
  );
};

export default FixedImage;
