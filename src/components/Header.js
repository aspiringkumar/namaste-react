import { LOGO_CDN_URL } from "../utils/constant";
//this is how we can import a named export from another file.

import { useState } from "react";


const Header = () => {
    const [buttonText, setButtonText] = useState("Login");

    return(
        <div className="header">
            <div className="logo-container">
                <img className="logo" src={LOGO_CDN_URL} alt="logo" />
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact</li>
                    <li>Cart</li>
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