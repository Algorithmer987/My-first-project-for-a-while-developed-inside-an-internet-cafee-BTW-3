import { NavLink } from "react-router-dom";
function Header_component() {
    return  <header className="header_component">
            <ul>
                <NavLink to="/">HomePage</NavLink>
                <NavLink to="/about">aboutMe</NavLink>
                <NavLink to="/services">services</NavLink>
                <NavLink to="/features">features</NavLink>
            </ul>
        </header>
}

export default Header_component;