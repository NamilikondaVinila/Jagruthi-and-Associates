import { FIRM } from '../siteInfo';

export const InstagramIcon = ({ size = 20 }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" />
    </svg>
);

export const GoogleIcon = ({ size = 20 }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
        <path d="M21.35 11.1H12v2.98h5.35c-.23 1.5-1.68 4.4-5.35 4.4-3.22 0-5.85-2.67-5.85-5.96S8.78 6.56 12 6.56c1.83 0 3.06.78 3.76 1.45l2.57-2.47C16.68 4 14.55 3 12 3 7.03 3 3 7.03 3 12s4.03 9 9 9c5.2 0 8.64-3.65 8.64-8.8 0-.59-.06-1.04-.29-1.1Z" />
    </svg>
);

// Round icon buttons linking to Instagram and the Google Business Profile.
const SocialLinks = () => (
    <div className="social-links">
        <a href={FIRM.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram">
            <InstagramIcon />
        </a>
        <a href={FIRM.googleProfile} target="_blank" rel="noopener noreferrer"
            aria-label="Google Business Profile" title="Find us on Google">
            <GoogleIcon />
        </a>
    </div>
);

export default SocialLinks;
