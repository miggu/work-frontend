import React from "react";
import moment from "moment";

export const DATE_FORMAT = {
  D_MMM_HA: "D MMM ha",
  D_MMM: "D MMM",
  HA: "ha",
  DD_MM_YYYY: "DD/MM/YYYY",
  D_MMMM: "D MMMM",
}

export const DATE_LABELS = {
  COMING_SOON: "Coming",
  RELEASE_DATE: "Release Date :",
  CLOSE: "Closes",
  RAFFLE_CLOSED: "Raffle closed on",
}


const DateLabel = ({ time, date, dateFormat }) => (
  <>
    {dateFormat
    ? (moment(date * 1000).format(dateFormat))
    : (
      <>
      {time
      ? moment(date * 1000).format(DATE_FORMAT.D_MMM_HA)
      : moment(date * 1000).format(DATE_FORMAT.D_MMM)}
      </>
    )}
  </>
);

const FullDateLabel = ({ time, date }) => (
  <>
    {time
      ? `${moment(date * 1000).format(DATE_FORMAT.HA)} on ${moment(date * 1000).format(DATE_FORMAT.DD_MM_YYYY)}`
      : moment(date * 1000).format(DATE_FORMAT.DD_MM_YYYY)}
  </>
);

export const ReleaseDate = ({
  time,
  date,
  dateLabel,
  isFullDate,
  dateFormat
}) => {
  return (
    <>
      {!!dateLabel && <>{dateLabel} {' '}</>}
      {isFullDate
      ? <FullDateLabel time={time} date={date} />
      : <DateLabel time={time} date={date} dateFormat={dateFormat} />}
    </>
  );
}

export default ReleaseDate;