import React from 'react';
import { Link } from "react-router-dom";

const FooterNav = ({ menu }) => {


    return (
        <div className="global-footer__links flex--center flex--wrap" role="navigation">
            {menu.map(({link, id, name}) => <Link to={link} className="btn btn--footer-overlay" key={id} >{name}</Link>)}
        </div>
    )
}

export default FooterNav;