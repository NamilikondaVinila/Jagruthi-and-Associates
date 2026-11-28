import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Calculator, Percent, BadgeCheck, Building2, Briefcase, UserSquare2, FileCheck, Store,
    ShieldCheck, FileSignature, Gem, CreditCard, ClipboardCheck, Globe2, Users,
} from 'lucide-react';

const allServices = [
    { icon: Calculator, name: 'Income Tax Returns', desc: 'Return filing for individuals, firms and companies.' },
    { icon: Percent, name: 'TDS Returns', desc: 'Quarterly TDS return filing and reconciliation.' },
    { icon: BadgeCheck, name: 'GST Registrations & Filings', desc: 'GST registration and monthly / annual returns.' },
    { icon: Building2, name: 'Company & Firm Registrations', desc: 'Private limited, LLP, partnership and proprietorship set-up.' },
    { icon: Briefcase, name: 'MCA Filings', desc: 'Annual returns and ROC compliance for companies and LLPs.' },
    { icon: UserSquare2, name: 'Accounting and HR Services', desc: 'Bookkeeping, payroll and HR support.' },
    { icon: FileCheck, name: 'Labour Licence', desc: 'Registration and renewal of labour licences.' },
    { icon: Store, name: 'Trade Licence', desc: 'Obtaining and renewing local trade licences.' },
    { icon: ShieldCheck, name: 'MSME Licence (Udyam)', desc: 'Udyam registration for micro, small and medium enterprises.' },
    { icon: FileSignature, name: 'Trademark Registrations', desc: 'Trademark search, filing and follow-up.' },
    { icon: Gem, name: 'Net Worth Certificate', desc: 'Net worth certificates for visa and financial purposes (US, UK, Canada and others).' },
    { icon: CreditCard, name: 'Loan Processing', desc: 'Loan documentation, CMA data and project reports.' },
    { icon: ClipboardCheck, name: 'Internal Audits', desc: 'Review of internal controls and processes.' },
    { icon: Globe2, name: 'Import Export Code (IEC)', desc: 'IEC registration for import and export businesses.' },
    { icon: Users, name: 'PT, PF & ESI', desc: 'Registration and return filing for PT, PF and ESI.' },
];

const Services = () => (
    <div className="page">
        <div className="container">
            <div className="section-header">
                <h1 className="page-title">Our <span className="accent">Services</span></h1>
                <p>Audit, tax, registration and compliance services for individuals and businesses.</p>
            </div>

            <div className="card-grid card-grid-wide">
                {allServices.map(({ icon: Icon, name, desc }, i) => (
                    <motion.div
                        key={name}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: Math.min(i * 0.04, 0.4) }}
                        className="card glass"
                    >
                        <div className="card-icon"><Icon size={36} /></div>
                        <h3>{name}</h3>
                        <p className="muted">{desc}</p>
                    </motion.div>
                ))}
            </div>

            <div className="center" style={{ marginTop: '4rem' }}>
                <p className="muted" style={{ marginBottom: '1.5rem' }}>Not sure which service you need?</p>
                <Link to="/contact" className="btn btn-primary btn-lg">Ask Us</Link>
            </div>
        </div>
    </div>
);

export default Services;
