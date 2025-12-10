import React from "react";
import moment from "moment";
import { translateSlug, STOCK_STATUS } from "../utils";

export const getConvertedStockStatus = (now, stockStatus, released) => (
    stockStatus === STOCK_STATUS.SOLD_OUT || stockStatus === STOCK_STATUS.TBC
    ? stockStatus
    : now.diff(moment(released * 1000)) > 0
    ? STOCK_STATUS.IN_STOCK
    : STOCK_STATUS.COMING_SOON
);

export const StockStatus = ({
  stockStatus,
  showBackground,
 }) => (
  <span className={
    `stock-status__label stock-status__label--${stockStatus} ${showBackground ? `stock-status__label-highlight stock-status__label-highlight--${stockStatus}` : ''}`}>
    {translateSlug(stockStatus)}
  </span>
);

export default StockStatus;