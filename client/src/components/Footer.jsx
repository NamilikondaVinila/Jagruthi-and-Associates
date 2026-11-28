import { Link } from 'react-router-dom';
import { Landmark, Phone, Mail, MapPin } from 'lucide-react';
import { FIRM, NAV_LINKS, telLink, mapsLink } from '../siteInfo';
import SocialLinks from './SocialLinks';

const Footer = () => (
    <footer className="footer">
        <div className="container footer-grid">
            <div>
                <Link to="/" className="brand">
                    <Landmark size={26} aria-hidden="true" />
                    <span>{FIRM.name}</span>
                </Link>
                <p className="muted footer-about">
                    {FIRM.tagline} offering audit, taxation, registration and compliance services.
                </p>
                <SocialLinks />
            </div>

            <div>
                <h3 className="footer-title">Quick Links</h3>
                <ul className="footer-list">
                    {NAV_LINKS.map((l) => (
                        <li key={l.path}><Link to={l.path}>{l.name}</Link></li>
                    ))}
                </ul>
            </div>

            <div>
                <h3 className="footer-title">Contact</h3>
                <ul className="footer-list">
                    <li className="footer-row">
                        <Phone size={16} aria-hidden="true" />
                        <span>
                            {FIRM.phones.map((p, i) => (
                                <span key={p}>{i > 0 && ', '}<a href={telLink(p)}>{p}</a></span>
                            ))}
                        </span>
                    </li>
                    <li className="footer-row">
                        <Mail size={16} aria-hidden="true" />
                        <a href={`mailto:${FIRM.email}`} className="break">{FIRM.email}</a>
                    </li>
                    <li className="footer-row">
                        <MapPin size={16} aria-hidden="true" />
                        <a href={mapsLink} target="_blank" rel="noopener noreferrer">
                            {FIRM.address.join(' ')}
                        </a>
                    </li>
                </ul>
            </div>

            <div>
                <h3 className="footer-title">Branches</h3>
                <ul className="footer-list">
                    <li>Sircilla (Head Office)</li>
                    {FIRM.branches.map((b) => <li key={b}>{b}, Hyderabad</li>)}
                </ul>
            </div>
        </div>
        <div className="container footer-bottom">
            <p>&copy; {new Date().getFullYear()} {FIRM.name}. All rights reserved.</p>
        </div>
    </footer>
);

export default Footer;
