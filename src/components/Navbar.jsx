import { useContext } from "react";
import { Link } from "react-router";
import { UserContext } from "../context/UserContext";
import useScroll from "../hooks/useScroll";

export default function Navbar() {

    const {user, logout} = useContext(UserContext);
    const [scrolled, scrollY] = useScroll()

    return (
        <div ref={scrolled} className={`${scrollY > 0 ? 'blue-navBar' : 'my-navBar'} sticky top-0 navbar bg-base-100 shadow-sm `}>
            <div className="navbar-center hidden lg:flex flex-1 justify-center">
                <ul className="menu menu-horizontal gap-4">

                    <li>
                        <Link to="/" className="text-white font-semibold hover:text-red-400 transition" >Homepage</Link>
                    </li>

                    {user && (
                        <li >
                            <Link to="/posts" className="text-white font-semibold hover:text-red-400 transition">Post</Link>
                        </li>
                    )}

                    <li>
                        <Link to="/counter" className="text-white font-semibold hover:text-red-400 transition">Contatore</Link>
                    </li>

                    <li>
                        <Link to="/form" className="text-white font-semibold hover:text-red-400 transition">Form</Link>
                    </li>

                    <li>
                        <Link to="/login" className="text-white font-semibold hover:text-red-400 transition">Login</Link>
                    </li>

                    {(!user && (
                        <li >
                            <Link to="/register" className="text-white font-semibold hover:text-red-400 transition">Registrati</Link>
                        </li>
                    )) || (
                        <>
                            <li>
                                <p >{user.name}</p>
                            </li>

                            <li>
                                <button className="btn btn-error" onClick={logout}>Logout</button>
                            </li>
                        </>
                    )}
                </ul>
            </div>
        </div>
    )
}