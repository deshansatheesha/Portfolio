import './navbar.css'
import { useEffect, useState } from 'react'

const Nav = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const closeOnWideScreen = () => {
            if (window.innerWidth > 768) setMenuOpen(false);
        };

        window.addEventListener('resize', closeOnWideScreen);
        return () => window.removeEventListener('resize', closeOnWideScreen);
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return(
        <nav>
        <h1><a href="/Portfolio">Portfolio</a></h1>
        <button
            className={`hamburger${menuOpen ? ' active' : ''}`}
            id="hamburger"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="navMenu"
            onClick={() => setMenuOpen((open) => !open)}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
        </button>
        <ul className={`nav-menu${menuOpen ? ' active' : ''}`} id="navMenu">
            <li><a href="#home" className="nav-link" onClick={closeMenu}>Home</a></li>
            <li><a href="#about" className="nav-link" onClick={closeMenu}>About</a></li>
            <li><a href="#education" className="nav-link" onClick={closeMenu}>Education</a></li>
            <li><a href="#techstack" className="nav-link" onClick={closeMenu}>Skills</a></li>
            <li><a href="#projects" className="nav-link" onClick={closeMenu}>Projects</a></li>
            <li><a href="#experience" className="nav-link" onClick={closeMenu}>Experience</a></li>
            <li><a href="#contact" className="nav-link" onClick={closeMenu}>Contact</a></li>
        </ul>
    </nav>
    );
}

export default Nav;