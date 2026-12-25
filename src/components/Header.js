import { LOGO_CDN_URL } from "../utils/constant";
//this is how we can import a named export from another file.

import useOnlineStatus from "../utils/useOnlineStatus";

import { useState } from "react";
import { Link } from "react-router-dom";


const Header = () => {
    const [buttonText, setButtonText] = useState("Login");
    const isOnline = useOnlineStatus();
    return(
        <div className="header">
            <div className="logo-container">
                <img className="logo" src={LOGO_CDN_URL} alt="logo" />
            </div>
            <div className="nav-items">
                <ul>
                    <li className={isOnline ? "online" : "offline"}>{isOnline ? "✅ Online" : "🔴 Offline"}</li>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                    <li><Link to="/cart">Cart</Link></li>
                    <li><Link to="/grocery">Grocery</Link></li>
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