import './footer.css'
import { useEffect, useState } from 'react'

const Footer = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setVisible(window.scrollY > 300);
        updateVisibility();
        window.addEventListener('scroll', updateVisibility, { passive: true });
        return () => window.removeEventListener('scroll', updateVisibility);
    }, []);

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return(
        <>
        <footer>
            <p>&copy 2026 All rights reserved.</p>
            <p>Designed and Developed by <span>Deshan Satheesha</span></p>
        </footer>

        <button
            className={`back-to-top${visible ? ' visible' : ''}`}
            id="backToTop"
            type="button"
            aria-label="Back to top"
            title="Back to top"
            onClick={scrollToTop}>
            <i className="fa-solid fa-arrow-up" aria-hidden="true"></i>
        </button>
        </>
    );
}

export default Footer;