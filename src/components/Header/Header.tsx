import { Link } from "react-router-dom";
import "./Header.css"

export default function Header() {
    return(
        <header className="navbar">
            <div className="navbar-logo">
                🩸 BloodMatch
            </div>

            <nav className="navbar-links">
                <Link to="/">Inicio</Link>
                <Link to="/doar">Doar</Link>
                <Link to="/ranking">Ranking</Link>
                <Link to="/perfil">Perfil</Link>
            </nav>
        </header>
    );
}