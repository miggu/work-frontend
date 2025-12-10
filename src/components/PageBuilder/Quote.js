import React from 'react'

const Quote = ({ quote, speech_marks,  wrapperClass = '' }) => {
  return (
    <blockquote className={`page-builder__quote ${wrapperClass}`}>
      {speech_marks === "required" && "“"}
      {quote}
      {speech_marks === "required" && "”"}
    </blockquote>
  );
}

export default Quote
