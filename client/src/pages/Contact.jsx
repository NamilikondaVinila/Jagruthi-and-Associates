import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Building, CheckCircle, MessageCircle } from 'lucide-react';
import axios from 'axios';
import { FIRM, telLink, whatsappLink, mapsLink, mapsEmbed } from '../siteInfo';
import { InstagramIcon, GoogleIcon } from '../components/SocialLinks';

// Empty in development (Vite forwards /api to the server) and when the server hosts the site.
// Set VITE_API_URL in client/.env only if the API lives on a different address.
const API_URL = import.meta.env.VITE_API_URL || '';

const EMPTY = { name: '', email: '', phone: '', message: '', website: '' };

const InfoRow = ({ icon: Icon, label, children }) => (
    <div className="info-row">
        <div className="info-icon"><Icon size={22} /></div>
        <div>
            <p className="info-label">{label}</p>
            <div className="info-value">{children}</div>
        </div>
    </div>
);

const Contact = () => {
    const [formData, setFormData] = useState(EMPTY);
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [errorMsg, setErrorMsg] = useState('');

    const update = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.email.trim() && !formData.phone.trim()) {
            setStatus('error');
            setErrorMsg('Please give an email address or a phone number so we can reply.');
            return;
        }
        setStatus('loading');
        try {
            await axios.post(`${API_URL}/api/contact`, formData);
            setStatus('success');
            setFormData(EMPTY);
            setTimeout(() => setStatus('idle'), 8000);
        } catch (err) {
            setStatus('error');
            setErrorMsg(err.response?.data?.message || 'Something went wrong. Please call or WhatsApp us instead.');
        }
    };

    return (
        <div className="page">
            <div className="container">
                <div className="section-header">
                    <h1 className="page-title">Contact <span className="accent">Us</span></h1>
                    <p>Call, WhatsApp, email or visit us. You can also send a message using the form.</p>
                </div>

                <div className="two-col contact-grid">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h2 className="sub-title">Get In Touch</h2>
                        <div className="info-list">
                            <InfoRow icon={Phone} label="Call Us">
                                {FIRM.phones.map((p, i) => (
                                    <span key={p}>{i > 0 && ', '}<a href={telLink(p)}>{p}</a></span>
                                ))}
                            </InfoRow>
                            <InfoRow icon={MessageCircle} label="WhatsApp">
                                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">Chat with us on WhatsApp</a>
                            </InfoRow>
                            <InfoRow icon={Mail} label="Email Us">
                                <a href={`mailto:${FIRM.email}`} className="break">{FIRM.email}</a>
                            </InfoRow>
                            <InfoRow icon={MapPin} label="Head Office">
                                <a href={mapsLink} target="_blank" rel="noopener noreferrer">
                                    {FIRM.address[0]}<br />{FIRM.address[1]}
                                </a>
                            </InfoRow>
                            <InfoRow icon={Building} label="Our Branches">
                                {FIRM.branches.join(', ')} (Hyderabad)
                            </InfoRow>
                            <InfoRow icon={InstagramIcon} label="Instagram">
                                <a href={FIRM.instagram} target="_blank" rel="noopener noreferrer">{FIRM.instagramHandle}</a>
                            </InfoRow>
                            <InfoRow icon={GoogleIcon} label="Google">
                                <a href={FIRM.googleProfile} target="_blank" rel="noopener noreferrer">View our Google Business Profile</a>
                            </InfoRow>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass form-card"
                    >
                        {status === 'success' ? (
                            <div className="center" style={{ padding: '2rem 0' }} role="status">
                                <CheckCircle size={64} style={{ color: '#10b981', marginBottom: '1.5rem' }} />
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Thank You!</h3>
                                <p className="muted">Your message has been sent. We will get back to you soon.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="field">
                                    <label htmlFor="name">Full Name</label>
                                    <input id="name" type="text" required maxLength={100} autoComplete="name"
                                        value={formData.name} onChange={update('name')} placeholder="Your name" />
                                </div>
                                <div className="field-row">
                                    <div className="field">
                                        <label htmlFor="phone">Phone</label>
                                        <input id="phone" type="tel" maxLength={20} autoComplete="tel" inputMode="tel"
                                            value={formData.phone} onChange={update('phone')} placeholder="10-digit mobile" />
                                    </div>
                                    <div className="field">
                                        <label htmlFor="email">Email</label>
                                        <input id="email" type="email" maxLength={150} autoComplete="email"
                                            value={formData.email} onChange={update('email')} placeholder="email@example.com" />
                                    </div>
                                </div>
                                <div className="field">
                                    <label htmlFor="message">Message</label>
                                    <textarea id="message" rows="5" required maxLength={3000}
                                        value={formData.message} onChange={update('message')}
                                        placeholder="Tell us what you need help with" />
                                </div>
                                {/* Hidden trap field for spam bots. People never see or fill it. */}
                                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
                                    className="hp-field" value={formData.website} onChange={update('website')} />
                                <button type="submit" disabled={status === 'loading'} className="btn btn-primary btn-lg btn-icon btn-block">
                                    {status === 'loading' ? 'Sending...' : 'Send Message'} <Send size={20} />
                                </button>
                                {status === 'error' && <p className="form-error" role="alert">{errorMsg}</p>}
                            </form>
                        )}
                    </motion.div>
                </div>

                <div className="map-wrap glass">
                    <iframe
                        title={`Map showing ${FIRM.name}, Sircilla`}
                        src={mapsEmbed}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                    />
                </div>
            </div>
        </div>
    );
};

export default Contact;
