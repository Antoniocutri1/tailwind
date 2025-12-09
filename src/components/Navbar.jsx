import { useContext } from "react";
import { Link } from "react-router";
import { UserContext } from "../context/UserContext";
import useScroll from "../hooks/useScroll";

export default function Navbar() {

    const {user, logout} = useContext(UserContext);
    const [scrolled, scrollY] = useScroll()

    return (
        <div ref={scrolled} className={`sticky-top ${scrollY > 0 ? 'blue-navBar' : 'navBar'}`}>
            <ul className="nav_list">
                <li className="nav_item">
                    <Link to="/" className="nav_link">Homepage</Link>
                </li>
                {user && (
                    <li className="nav_item">
                        <Link to="/posts" className="nav_link">Post</Link>
                    </li>
                )}
                <li className="nav_item">
                    <Link to="/counter" className="nav_link">Contatore</Link>
                </li>
                <li className="nav_item">
                    <Link to="/form" className="nav_link">Form</Link>
                </li>
                <li className="nav_item">
                    <Link to="/login" className="nav_link">Login</Link>
                </li>
                {(!user && (
                    <li className="nav_item">
                        <Link to="/register" className="nav_link">Registrati</Link>
                    </li>
                )) || (
                    <>
                        <li className="nav_item">
                            <p className="nav_link">{user.name}</p>
                        </li>

                        <li className="nav_item">
                            <button className="btn btn-danger" onClick={logout}>Logout</button>
                        </li>

                    </>

                )}
                
            </ul>
        </div>
    )
}