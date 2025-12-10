import React , {Fragment} from "react";

const Elipsis = ({paragraph="", wordlimit="25"}) => <Fragment>{  paragraph.split(' ').slice(0, wordlimit).join(' ')+"..." }</Fragment>


export default Elipsis;
