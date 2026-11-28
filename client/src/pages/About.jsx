import { motion } from 'framer-motion';
import { Users2, MapPin } from 'lucide-react';
import { FIRM } from '../siteInfo';

const About = () => (
    <div className="page">
        <div className="container">
            <section className="section-tight">
                <div className="section-header">
                    <h1 className="page-title">About <span className="accent">{FIRM.name}</span></h1>
                    <p>{FIRM.tagline} in Sircilla and Hyderabad.</p>
                </div>

                <div className="two-col">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h2 className="sub-title">Who We Are</h2>
                        <p className="muted lead">
                            {FIRM.name} is a firm of Chartered Accountants providing audit, taxation, registration
                            and compliance services to individuals, firms and companies.
                        </p>
                        <p className="muted">
                            We aim to explain financial and regulatory requirements in simple terms and to
                            complete every assignment accurately and on time.
                        </p>
                    </motion.div>

                    <motion.div
                        className="glass card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <div className="card-icon"><MapPin size={32} /></div>
                        <h3>Our Offices</h3>
                        <ul className="office-list">
                            <li><strong>Sircilla</strong> (Head Office)</li>
                            {FIRM.branches.map((b) => <li key={b}><strong>{b}</strong>, Hyderabad</li>)}
                        </ul>
                    </motion.div>
                </div>
            </section>

            <section className="glass panel center">
                <Users2 size={56} className="accent" style={{ marginBottom: '1.5rem' }} />
                <h2 className="sub-title">Our Team</h2>
                <p className="muted narrow">
                    Our work is carried out by qualified Chartered Accountants with experience in Indian
                    taxation, auditing and corporate law.
                </p>
                {/*
                  TODO: add the partners' names, qualifications and ICAI membership numbers,
                  and the firm registration number (FRN), e.g.
                  <p className="muted">CA ______ (M. No. ______), Partner · FRN: ______</p>
                */}
            </section>
        </div>
    </div>
);

export default About;
