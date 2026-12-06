import { LOGO_CDN_URL } from "../utils/constant";
//this is how we can import a named export from another file.

import { useState } from "react";
import { Link } from "react-router-dom";


const Header = () => {
    const [buttonText, setButtonText] = useState("Login");

    return(
        <div className="header">
            <div className="logo-container">
                <img className="logo" src={LOGO_CDN_URL} alt="logo" />
            </div>
            <div className="nav-items">
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                    <li><Link to="/cart">Cart</Link></li>
                    <button className="login-btn" onClick={() => {
                        buttonText === "Login" ? setButtonText("Logout") : setButtonText("Login");
                    }}>
                        {buttonText}
                    </button>
                </ul>
            </div>
        </div>
    )
}

export default Header;