import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, ShieldCheck, Building2, UserSquare2, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FIRM, SERVICES, telLink } from '../siteInfo';

const highlights = [
    { icon: <BarChart3 />, title: 'Audits', desc: 'Statutory, tax and internal audits for businesses of all sizes.' },
    { icon: <ShieldCheck />, title: 'Tax & TDS', desc: 'Income tax and TDS return filing for individuals, firms and companies.' },
    { icon: <Building2 />, title: 'Registrations', desc: 'GST, MSME (Udyam), company, firm and trademark registrations.' },
    { icon: <UserSquare2 />, title: 'Loans & Certification', desc: 'Loan processing, project reports, net worth certificates and digital signatures.' },
];

// Plain facts about the firm (see the note on ICAI guidelines in the README).
const facts = [
    { value: '15+', label: 'Years in Practice' },
    { value: `${FIRM.branches.length + 1}`, label: 'Offices' },
    { value: `${SERVICES.length}`, label: 'Services' },
];

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.5 },
});

const Home = () => (
    <div className="home-page">
        <section className="hero">
            <div className="container center">
                <motion.p className="eyebrow" {...fadeUp(0)}>{FIRM.tagline}</motion.p>
                <motion.h1 className="hero-title" {...fadeUp(0.05)}>
                    Jagruthi &amp; <span className="accent">Associates</span>
                </motion.h1>
                <motion.p className="hero-text" {...fadeUp(0.1)}>
                    Auditing, taxation, registrations and compliance services for individuals and businesses
                    in Sircilla and Hyderabad.
                </motion.p>
                <motion.div className="hero-actions" {...fadeUp(0.2)}>
                    <Link to="/services" className="btn btn-primary btn-lg btn-icon">
                        View Our Services <ArrowRight size={20} />
                    </Link>
                    <a href={telLink(FIRM.phones[0])} className="btn btn-outline btn-lg btn-icon">
                        <Phone size={18} /> Call {FIRM.phones[0]}
                    </a>
                </motion.div>
            </div>
        </section>

        <section className="stats-strip">
            <div className="container stats">
                {facts.map((f) => (
                    <div key={f.label} className="stat">
                        <p className="stat-value">{f.value}</p>
                        <p className="stat-label">{f.label}</p>
                    </div>
                ))}
            </div>
        </section>

        <section className="section">
            <div className="container">
                <div className="section-header">
                    <h2>What We <span className="accent">Do</span></h2>
                    <p>Practical help with audits, taxes, registrations and day-to-day compliance.</p>
                </div>
                <div className="card-grid">
                    {highlights.map((h) => (
                        <motion.div key={h.title} whileHover={{ y: -6 }} className="card glass">
                            <div className="card-icon">{h.icon}</div>
                            <h3>{h.title}</h3>
                            <p className="muted">{h.desc}</p>
                        </motion.div>
                    ))}
                </div>
                <div className="center" style={{ marginTop: '3rem' }}>
                    <Link to="/services" className="btn btn-outline">See all services</Link>
                </div>
            </div>
        </section>

        <section className="cta">
            <div className="container center">
                <h2>Need help with tax or compliance?</h2>
                <p className="muted">
                    Call, WhatsApp or send us a message and we will get back to you.
                </p>
                <Link to="/contact" className="btn btn-primary btn-lg">Contact Us</Link>
            </div>
        </section>
    </div>
);

export default Home;
