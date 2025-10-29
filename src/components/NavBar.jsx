import { Link } from "react-router-dom";
import '../css/NavBar.css';

function NavBar(){
    return <nav className="navbar">
        <div className="nav-brand">
            <Link to="/">Movie App</Link>
        </div>
        <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/favourite" className="nav-link">Favourite</Link>
            <Link to="/contact" className="nav-link">Contact Us</Link>
        </div>
    </nav>
}

export default NavBar