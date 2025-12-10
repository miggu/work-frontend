import React, { useState } from "react";
import UserInteraction from "./UserInteraction";
import moment from "moment";
import { StockStatus, getConvertedStockStatus } from "./StockStatus";
import { ReleaseDate, DATE_LABELS, DATE_FORMAT } from './ReleaseDate';

const ProductIntro = ({
  objectID,
  stock_status,
  price: { currency = "GBP", regular, sale } = {},
  style_code,
  date: { close = 0, released = 0 } = {},
  type,
  release_time_specified,
}) => {
  const [now] = useState(() => moment());
  const stock = getConvertedStockStatus(now, stock_status, released);

  return (
    <div className="product__info">
      <div className="product__header-row">
        <div className="product__header-text">
          {type === "raffle" ? (
            <>
              {moment(close * 1000).diff(now) > 0 ? (
                <span className="product__date">
                  <ReleaseDate date={close} dateFormat={DATE_FORMAT.D_MMM_HA} dateLabel={DATE_LABELS.CLOSES}/>
                </span>
              ) : (
                <span className="product__date">
                  <ReleaseDate date={close} dateFormat={DATE_FORMAT.D_MMMM} dateLabel={DATE_LABELS.RAFFLE_CLOSED}/>
                </span>
              )}
            </>
          ) : (
            <>
              <StockStatus
                stockStatus={stock}
              />
              {released > 0 && (
                <>
                  <> • </>
                  <ReleaseDate
                    date={released}
                    time={release_time_specified}
                    dateLabel={(now.diff(moment(released * 1000)) > 0 ? DATE_LABELS.RELEASE_DATE : null)}
                  />
                </>
              )}
            </>
          )}
          <>&nbsp;&bull;&nbsp;</>
          <span className="product__stylecode">
            {typeof style_code === 'undefined'
            ? 'Style code TBC'
            : <>{style_code} </>}
          </span>
          <p className="product__price">
            <span
              className={`product__amount ${
                sale !== undefined ? "product__amount--strikethrough" : ""
              }`}
            >
              {regular !== 0 && regular !== undefined &&
                Number(regular).toLocaleString(undefined, {
                  style: "currency",
                  currency
                })}
            </span>
            <span className="product__amount">
              {sale !== undefined &&
                Number(sale).toLocaleString(undefined, {
                  style: "currency",
                  currency
                })}
            </span>
          </p>
        </div>
        <UserInteraction
          objectID={objectID}
          wrapperClass="product__user-interaction"
        />
      </div>
    </div>
  );
};

export default ProductIntro;
