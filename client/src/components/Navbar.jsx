import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Landmark, Menu, X } from 'lucide-react';
import { FIRM, NAV_LINKS } from '../siteInfo';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const close = () => setIsOpen(false);

    // Stop the page behind the open menu from scrolling.
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    return (
        <nav className="navbar glass">
            <div className="container navbar-inner">
                <Link to="/" onClick={close} className="brand" aria-label={`${FIRM.name} home`}>
                    <Landmark size={30} aria-hidden="true" />
                    <span>{FIRM.name}</span>
                </Link>

                <div className="nav-desktop">
                    <ul className="nav-links">
                        {NAV_LINKS.map((link) => (
                            <li key={link.path}>
                                <NavLink to={link.path} end className="nav-link">{link.name}</NavLink>
                            </li>
                        ))}
                    </ul>
                    <Link to="/contact" className="btn btn-primary">Get Consultation</Link>
                </div>

                <button
                    className="nav-toggle"
                    onClick={() => setIsOpen((o) => !o)}
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {isOpen && (
                <div id="mobile-menu" className="nav-mobile">
                    <ul>
                        {NAV_LINKS.map((link) => (
                            <li key={link.path}>
                                <NavLink to={link.path} end onClick={close} className="nav-link">{link.name}</NavLink>
                            </li>
                        ))}
                    </ul>
                    <Link to="/contact" onClick={close} className="btn btn-primary btn-block">Get Consultation</Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
