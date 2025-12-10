import React , { useState, useContext } from "react";
import ExternalLink from "../ExternalLink";
import moment from "moment";

import DataContext from "../../context/Data";

const AdvertResult = ({
  affiliate : { id, url } = {},
  images = {} ,
  imageType,
  date_start,
  date_end,
}) => {

  const [now] = useState(() => moment());

  const { affiliates : { [id] : { urls : { tracking } = {} } = {} } = {} } = useContext(DataContext);

  const { [imageType] : { url:image } = {}  } = images;

  const ongoing =
    moment(date_end * 1000) > 0 && moment(date_start * 1000).diff(now) < 0;


  return  ongoing ?
    <article className="card  card--advert">
      <ExternalLink url={url} tracking={tracking}  >
        <img src={image} alt="" />
      </ExternalLink>
    </article>  : <></>

};

export default AdvertResult;
